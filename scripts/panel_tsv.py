#!/usr/bin/env python3
"""Read a DriverGenePanel TSV. The one parser the Python tools share.

There were two, and they disagreed about the file format in ways no reader
of either would have guessed:

  * a repeated '##key=value' line meant the LAST value in validate_panels.py
    and the FIRST one in build_manifest.py;
  * metadata carried in a repeated column was read off every row by the
    validator, which errored if the rows disagreed, and off row 1 alone by
    the manifest builder, which did not -- so a file whose metadata column
    changed halfway down failed validation and still produced a manifest
    entry, built from a value the validator had just rejected.

Neither tool documented a choice; they had each grown one. This module makes
the choice once, in one place: the last '##key=value' wins, and metadata
carried in a column is collected from every row so that a caller can see the
disagreement rather than inherit the first answer by accident.

Deliberately low-level. It splits a file into its comments, its directives,
its header and its rows, keeping the original line number of each, and
interprets nothing: which columns exist, which are required, what a value may
hold and which cancer types are legal all belong to validate_panels.py, and
which metadata reaches the manifest belongs to build_manifest.py. Those are
policy, and policy that differs by caller is exactly what a shared reader
must not decide.

Stdlib only, no package, imported as a sibling module:

    import panel_tsv
    panel = panel_tsv.read(path)
    meta = panel_tsv.directives(panel)
    cols = panel_tsv.column_values(panel, {"panelId", "panelVersion"})
"""
import io


class Panel(object):
    """One panel file, split up but not interpreted.

    comments    [(lineno, text)]        leading '#' lines that are not directives
    directive_lines
                [(lineno, key, value)]  leading '##key=value' lines, in file order
    header      [str] or None           the column header row
    header_line int or None             its 1-based line number
    rows        [(lineno, [str])]       gene rows, blank lines dropped
    blank       bool                    the file holds no non-blank line at all
    """

    __slots__ = ("path", "comments", "directive_lines", "header",
                 "header_line", "rows", "blank")

    def __init__(self, path):
        self.path = path
        self.comments = []
        self.directive_lines = []
        self.header = None
        self.header_line = None
        self.rows = []
        self.blank = True

    @property
    def comment_line_count(self):
        """Every leading '#' line, directives included.

        hmftools' DriverGeneFile.fromLines() reads lines.get(0) as the column
        header and strips nothing, so any value above zero means the file will
        not load -- which is why this is counted rather than ignored.
        """
        return len(self.comments) + len(self.directive_lines)


def read(path, text=None):
    """Parse one panel file. Pass text to parse a string instead of the file.

    Line numbers are 1-based and absolute: they count from the top of the
    file, including blank lines and the '#' block, so an error message points
    at the line an editor will jump to.
    """
    if text is None:
        with io.open(path, encoding="utf-8") as handle:
            text = handle.read()
    lines = text.replace("\r\n", "\n").replace("\r", "\n").split("\n")

    panel = Panel(path)
    for number, line in enumerate(lines, start=1):
        line = line.rstrip("\n")
        if not line.strip():
            continue
        panel.blank = False
        if panel.header is None and line.startswith("#"):
            if line.startswith("##") and "=" in line[2:]:
                key, _, value = line[2:].partition("=")
                panel.directive_lines.append((number, key.strip(), value.strip()))
            else:
                panel.comments.append((number, line))
            continue
        if panel.header is None:
            panel.header = line.split("\t")
            panel.header_line = number
            continue
        panel.rows.append((number, line.split("\t")))
    return panel


def directives(panel):
    """The '##key=value' block as a dict. A repeated key: the last wins.

    Last-wins because that is how a file reads to a person editing it -- the
    line further down is the correction. A file that repeats a key is still
    malformed; duplicate_directives() finds those, and the validator is where
    the complaint belongs.
    """
    out = {}
    for _lineno, key, value in panel.directive_lines:
        out[key] = value
    return out


def duplicate_directives(panel):
    """{key: [lineno, ...]} for every '##key=' given more than once."""
    where = {}
    for lineno, key, _value in panel.directive_lines:
        where.setdefault(key, []).append(lineno)
    return dict((k, v) for k, v in where.items() if len(v) > 1)


def column_index(panel):
    """{column name: position}. Later duplicates of a name win, as split does."""
    if panel.header is None:
        return {}
    return dict((name, i) for i, name in enumerate(panel.header))


def column_values(panel, columns):
    """Distinct non-empty values per column, in the order first seen.

    For metadata carried in a repeated column. One entry means the file is
    consistent and the value is values[0]; more than one means the rows
    disagree, which is the validator's error to raise -- the point of
    returning all of them is that nobody has to take row 1 on trust.
    """
    idx = column_index(panel)
    wanted = [c for c in idx if c in columns]
    found = dict((c, []) for c in wanted)
    for _lineno, values in panel.rows:
        for column in wanted:
            position = idx[column]
            if position >= len(values):
                continue
            value = values[position].strip()
            if value and value not in found[column]:
                found[column].append(value)
    return found

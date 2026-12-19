---
title: "How to get website data into Excel: 4 methods"
description: "Copy-paste, Power Query, Google Sheets or Python: how to choose, the exact steps, refreshing the data and the usual errors."
date: 2026-12-19
updated: 2026-12-19
tags: ["excel", "power-query", "google-sheets", "python", "data-extraction"]
language: en
translationKey: website-data-to-excel
image: ../../../assets/images/blog/website-data-to-excel/cover.png
imageAlt: "Four methods leading to an Excel file: copy-paste, Power Query, Google Sheets and Python with pandas"
draft: true
---

**For a table shown on a public page, try Excel first: Data tab, "From Web", paste the address, pick the table, then "Load".** If Excel sees nothing, the page probably builds its content with JavaScript or asks you to sign in, and you will need another tool.

<!-- REMPLACER : replace this diagram with a screenshot of Power Query and of the resulting file. -->
<figure class="figure-wide">

![Diagram of the four methods that lead to an Excel file: copy-paste, Power Query, Google Sheets, and Python with pandas.](../../../assets/images/blog/website-data-to-excel/diagram.png)

<figcaption>Four paths to the same file, from the simplest to the most automatable.</figcaption>

</figure>

## Which method should you choose?

| Situation | Method |
|---|---|
| Once, a small table | Copy-paste |
| A table to refresh regularly | Excel (Power Query) |
| Shared work online | Google Sheets |
| Several pages, cleaning, automation | Python |
| The site offers an export or an API | Use it: it is the most reliable |

Always look for an "Export" button or a CSV file before looking for something more complicated.

## Method 1: copy-paste

Select the table, copy, then in Excel use paste special as text if the formatting gets in the way. Check dates and numbers: Excel may interpret them differently from the page.

## Method 2: Excel's web connector

1. **Data** tab → **From Web** (or **Get Data** → **From Other Sources** → **From Web**).
2. Paste the page address.
3. In the navigator, choose the detected table.
4. Click **Transform Data** to clean it, or **Load**.

Labels can vary with your version ([Microsoft support](https://support.microsoft.com/en-us/office/import-data-from-the-web)).

**No table offered?** Use **Add Table Using Examples**: you type a few values visible on the page and Power Query looks for the rest ([documentation](https://learn.microsoft.com/power-query/connectors/web/web-by-example)). Check the result: the inference can be wrong.

**To update**, refresh the connection (Data tab). A refresh that succeeds does not guarantee the page structure has not changed: watch the number of rows.

## Method 3: Google Sheets

```text
=IMPORTHTML("https://example.com/page", "table", 1)
```

The second argument is `"table"` or `"list"`, the third is the index, starting at 1 ([Google help](https://support.google.com/docs/answer/3093339)). To target a specific element, [`IMPORTXML`](https://support.google.com/docs/answer/3093342) accepts an XPath query. The argument separator (`,` or `;`) depends on the sheet's locale. Download as `.xlsx` afterwards if needed.

## Method 4: Python

```bash
pip install pandas lxml openpyxl
```

```python
from io import StringIO
from urllib.request import Request, urlopen

import pandas as pd

URL = "https://en.wikipedia.org/wiki/List_of_countries_by_population_(United_Nations)"

request = Request(URL, headers={"User-Agent": "demo-excel/1.0"})
html = urlopen(request, timeout=30).read().decode("utf-8")

tables = pd.read_html(StringIO(html))
print(len(tables), "tables found")

df = tables[0]  # change the index to pick the right one
df.to_excel("data.xlsx", index=False, sheet_name="Data")
```

`pandas.read_html` returns **a list** of all the tables on the page ([documentation](https://pandas.pydata.org/docs/reference/api/pandas.read_html.html)). If numbers use a decimal comma, add `decimal=","` and `thousands=" "`, then check a few values. Careful: [`to_excel`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_excel.html) overwrites an existing file. The script's syntax was checked; it has not been run yet.

## Why does it not work?

| Symptom | Likely cause | What to do |
|---|---|---|
| No table | The page uses JavaScript, or blocks instead of a table | Add by examples; otherwise automate a browser |
| A sign-in page imported | Private content | Look for an official export in your account |
| 403 error | The site refuses robots | Do not force it: ask for access or for the data |
| Only 20 rows | Pagination | Loop over the pages in Python, with pauses |
| Numbers as text | Separators or currency symbols | Set the type and the locale |
| Broken accents | Wrong encoding | Force UTF-8 on import |

## What are Excel's limits?

A worksheet holds at most [1,048,576 rows and 16,384 columns](https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3). Long before that, a heavy file becomes painful: beyond a few hundred thousand rows, think of a database.

## Am I allowed to?

Reading a page does not allow everything. Look at the site's terms, avoid personal data, and do not republish a whole catalogue. See the article on whether web scraping is legal. [TO COMPLETE BY WESLEY: link to the English version once it is published.]

[TO COMPLETE BY WESLEY: run the script on the example page, add a screenshot of the resulting file and one of Power Query.]

## FAQ

### Can you automate without programming?
Yes, for a simple table: Power Query's refresh or `IMPORTHTML` are often enough.

### Is a VBA macro a good solution?
Older examples drive Internet Explorer, which is no longer a reliable base. Prefer Power Query or Python.

### How do you get data across several pages?
If the address changes with the page number, a Python loop does it cleanly. Add a pause between two requests.

### Can I do it with an AI?
Some tools offer it. Always check a sample: an invented or shifted value goes unnoticed easily in a large table.

## Need a clean, regular export?

If you have a recurring export in mind, you can [contact me](../../contact/): I will tell you plainly whether it is feasible within the site's rules.

**Project in preparation:** DataHarvest, a Django tool for collecting, cleaning and exporting data, is not available yet.

## Sources

*All pages below accessed 19 December 2026. Menu labels vary with the Excel version.*

- [Import data from the web](https://support.microsoft.com/en-us/office/import-data-from-the-web), Microsoft Support.
- [Web by example](https://learn.microsoft.com/power-query/connectors/web/web-by-example), Microsoft Learn.
- [Excel specifications and limits](https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3), Microsoft Support.
- [IMPORTHTML](https://support.google.com/docs/answer/3093339) and [IMPORTXML](https://support.google.com/docs/answer/3093342), Google Docs Editors Help.
- [pandas.read_html](https://pandas.pydata.org/docs/reference/api/pandas.read_html.html) and [DataFrame.to_excel](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_excel.html), pandas documentation.

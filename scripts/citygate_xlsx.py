from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
import os

INK = "0C0D0D"; TEAL = "056983"; GOLD = "CA9F36"; LIGHT = "F7F5F0"
HEAD = PatternFill("solid", fgColor=INK)
ACCENT = PatternFill("solid", fgColor=TEAL)
FILLIN = PatternFill("solid", fgColor="FFF9E0")
THIN = Side(style="thin", color="D5D0C4")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
HF = Font(name="Arial", size=10, bold=True, color="FFFFFF")
BF = Font(name="Arial", size=10)
TF = Font(name="Arial", size=14, bold=True, color=INK)
SF = Font(name="Arial", size=10, italic=True, color="5B5B5B")

def title(ws, t, sub, span=8):
    ws["A1"] = t; ws["A1"].font = TF
    ws["A2"] = sub; ws["A2"].font = SF
    ws.row_dimensions[1].height = 22

def header(ws, row, cols, widths):
    for i, (c, w) in enumerate(zip(cols, widths), start=1):
        cell = ws.cell(row=row, column=i, value=c)
        cell.font = HF; cell.fill = HEAD; cell.border = BOX
        cell.alignment = Alignment(vertical="center", wrap_text=True)
        ws.column_dimensions[get_column_letter(i)].width = w
    ws.row_dimensions[row].height = 28

def body(ws, r0, nrows, ncols, fill=None):
    for r in range(r0, r0 + nrows):
        for c in range(1, ncols + 1):
            cell = ws.cell(row=r, column=c)
            cell.font = BF; cell.border = BOX
            cell.alignment = Alignment(vertical="top", wrap_text=True)
            if fill: cell.fill = fill

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out", "citygate")
os.makedirs(os.path.join(OUT_DIR, "02 Social Media"), exist_ok=True)
os.makedirs(os.path.join(OUT_DIR, "07 Analytics and Tracking"), exist_ok=True)

# ============ 1. 90 DAY CONTENT PLANNER (blank) ============
wb = Workbook()
ws = wb.active; ws.title = "Planner"
title(ws, "90 Day Content Planner", "Citygate Financial Planning. Fill in the yellow cells. One row per post.")
cols = ["Date", "Platform", "Bucket", "Post idea (no. or topic)", "Caption written?", "Image ready?", "Scheduled?", "Link used", "Notes"]
widths = [12, 14, 13, 34, 15, 13, 12, 34, 30]
header(ws, 4, cols, widths)
body(ws, 5, 95, len(cols), FILLIN)
# one example row, clearly marked
ex = ["01/09/2026", "LinkedIn", "Educate", "12. What we mean by holistic planning", "Yes", "Yes", "Yes",
      "https://citygatefp.co.uk/?utm_source=linkedin&utm_medium=social&utm_campaign=educate", "EXAMPLE ROW - delete before use"]
for i, v in enumerate(ex, start=1):
    c = ws.cell(row=5, column=i, value=v)
    c.font = Font(name="Arial", size=10, italic=True, color="5B5B5B"); c.border = BOX
    c.alignment = Alignment(vertical="top", wrap_text=True)
dv_p = DataValidation(type="list", formula1='"LinkedIn,Instagram,Facebook"', allow_blank=True)
dv_b = DataValidation(type="list", formula1='"Educate,Prove,Engage,React,Convert"', allow_blank=True)
dv_y = DataValidation(type="list", formula1='"Yes,No"', allow_blank=True)
for dv in (dv_p, dv_b, dv_y): dv.showErrorMessage = False; ws.add_data_validation(dv)
dv_p.add("B6:B99"); dv_b.add("C6:C99")
dv_y.add("E6:E99"); dv_y.add("F6:F99"); dv_y.add("G6:G99")
ws.freeze_panes = "A5"

ws2 = wb.create_sheet("Legend")
title(ws2, "How to use this planner", "")
notes = [
 ("Yellow cells", "These are yours to fill in. Everything in the planner is blank on purpose."),
 ("Row 5", "An example row showing the expected format. Delete it before you start."),
 ("Platform", "Choose from the dropdown. You can also type your own."),
 ("Bucket", "Educate, Prove, Engage, React or Convert. Rotate through them, one of each per week."),
 ("Post idea", "Use the number from file 04, 50 Post Ideas, or write your own topic."),
 ("Link used", "Always add UTM tags. The exact tags to use are in the tracking workbook, file 11."),
 ("Target", "Five posts a week. Roughly 65 posts over 90 days."),
]
ws2["A4"] = "Field"; ws2["B4"] = "What it means"
for c in ("A4", "B4"): ws2[c].font = HF; ws2[c].fill = HEAD; ws2[c].border = BOX
ws2.column_dimensions["A"].width = 18; ws2.column_dimensions["B"].width = 80
for i, (k, v) in enumerate(notes, start=5):
    ws2.cell(row=i, column=1, value=k).font = Font(name="Arial", size=10, bold=True)
    ws2.cell(row=i, column=2, value=v).font = BF
    for col in (1, 2):
        ws2.cell(row=i, column=col).border = BOX
        ws2.cell(row=i, column=col).alignment = Alignment(vertical="top", wrap_text=True)
wb.save(os.path.join(OUT_DIR, "02 Social Media", "03 90 Day Content Planner.xlsx"))

# ============ 2. TRACKING WORKBOOK ============
wb = Workbook()

# --- Connections ---
ws = wb.active; ws.title = "Connections"
title(ws, "Connections and ownership", "Nothing is marked Connected until you have personally seen data arrive.")
header(ws, 4, ["Tool", "What it is for", "Account or ID", "Who owns it", "Status", "Date verified"], [24, 34, 26, 20, 16, 14])
rows = [
 ["Google Analytics", "Website traffic and consultation link clicks", "", "", "Not set up", ""],
 ["Google Search Console", "Which searches bring people to the site", "", "", "Not set up", ""],
 ["Google Business Profile", "Local search and reviews", "", "", "Not set up", ""],
 ["HubSpot", "Bookings, contacts and consent record", "citygatefp.co.uk", "", "In use", ""],
 ["LinkedIn Page", "Primary social channel", "", "", "Not set up", ""],
 ["Instagram", "Secondary social channel", "", "", "Not set up", ""],
 ["Facebook Page", "Third social channel", "", "", "Not set up", ""],
 ["Claude connectors", "Optional. Automates the monthly reporting.", "", "", "Not set up", ""],
]
for r, row in enumerate(rows, start=5):
    for c, v in enumerate(row, start=1):
        cell = ws.cell(row=r, column=c, value=v)
        cell.font = BF; cell.border = BOX; cell.alignment = Alignment(vertical="top", wrap_text=True)
        if c in (3, 4, 5, 6): cell.fill = FILLIN
dv = DataValidation(type="list", formula1='"Not set up,In progress,In use,Verified"', allow_blank=True)
dv.showErrorMessage = False; ws.add_data_validation(dv); dv.add("E5:E20")
ws.freeze_panes = "A5"

# --- Monthly Dashboard ---
ws = wb.create_sheet("Monthly Dashboard")
title(ws, "Monthly dashboard", "Fill in the four yellow columns on the first working day of each month. The rest calculates.")
header(ws, 4, ["Month", "Website visitors", "Consultation link clicks", "Consultations booked", "New clients",
               "Click rate", "Click to consultation", "Consultation to client"], [14, 17, 22, 21, 14, 12, 18, 20])
months = ["Sep 2026","Oct 2026","Nov 2026","Dec 2026","Jan 2027","Feb 2027","Mar 2027","Apr 2027","May 2027","Jun 2027","Jul 2027","Aug 2027"]
for i, m in enumerate(months):
    r = 5 + i
    ws.cell(row=r, column=1, value=m).font = Font(name="Arial", size=10, bold=True)
    for c in range(2, 6):
        cell = ws.cell(row=r, column=c); cell.fill = FILLIN
    ws.cell(row=r, column=6, value=f'=IFERROR(C{r}/B{r},"")').number_format = "0.0%"
    ws.cell(row=r, column=7, value=f'=IFERROR(D{r}/C{r},"")').number_format = "0.0%"
    ws.cell(row=r, column=8, value=f'=IFERROR(E{r}/D{r},"")').number_format = "0.0%"
    for c in range(1, 9):
        cell = ws.cell(row=r, column=c); cell.font = cell.font.copy(name="Arial", size=10); cell.border = BOX
r = 5 + len(months) + 1
ws.cell(row=r, column=1, value="Total").font = Font(name="Arial", size=10, bold=True)
for c in range(2, 6):
    ws.cell(row=r, column=c, value=f"=SUM({get_column_letter(c)}5:{get_column_letter(c)}{4+len(months)})").font = Font(name="Arial", size=10, bold=True)
    ws.cell(row=r, column=c).border = BOX
ws.cell(row=r, column=1).border = BOX
ws.cell(row=r + 2, column=1, value="The only ratio that matters is click to consultation. If visitors rise and that falls, the traffic is the wrong traffic.").font = SF
ws.freeze_panes = "A5"

# --- Channels and UTMs ---
ws = wb.create_sheet("Channels and UTMs")
title(ws, "Channels and UTM tags", "Use these exactly. If two people write tags differently the data becomes useless.")
header(ws, 4, ["Channel", "utm_source", "utm_medium", "utm_campaign", "Full example link"], [18, 16, 14, 18, 62])
utm = [
 ["LinkedIn post", "linkedin", "social", "educate", "https://citygatefp.co.uk/?utm_source=linkedin&utm_medium=social&utm_campaign=educate"],
 ["LinkedIn profile", "linkedin", "profile", "bio", "https://citygatefp.co.uk/?utm_source=linkedin&utm_medium=profile&utm_campaign=bio"],
 ["Instagram post", "instagram", "social", "educate", "https://citygatefp.co.uk/?utm_source=instagram&utm_medium=social&utm_campaign=educate"],
 ["Instagram bio", "instagram", "profile", "bio", "https://citygatefp.co.uk/?utm_source=instagram&utm_medium=profile&utm_campaign=bio"],
 ["Facebook post", "facebook", "social", "educate", "https://citygatefp.co.uk/?utm_source=facebook&utm_medium=social&utm_campaign=educate"],
 ["Client email", "hubspot", "email", "client", "https://citygatefp.co.uk/?utm_source=hubspot&utm_medium=email&utm_campaign=client"],
 ["Introducer email", "hubspot", "email", "introducer", "https://citygatefp.co.uk/?utm_source=hubspot&utm_medium=email&utm_campaign=introducer"],
 ["Email signature", "signature", "email", "signature", "https://citygatefp.co.uk/?utm_source=signature&utm_medium=email&utm_campaign=signature"],
]
for r, row in enumerate(utm, start=5):
    for c, v in enumerate(row, start=1):
        cell = ws.cell(row=r, column=c, value=v); cell.font = BF; cell.border = BOX
        cell.alignment = Alignment(vertical="top", wrap_text=True)
ws.freeze_panes = "A5"

# --- Lead Funnel ---
ws = wb.create_sheet("Lead Funnel")
title(ws, "Lead funnel", "One row per enquiry. This is what tells you which channel actually produces clients.")
header(ws, 4, ["Date", "Name", "Source", "Channel detail", "Consultation booked", "Became client", "Notes"], [12, 24, 18, 26, 18, 15, 34])
body(ws, 5, 60, 7, FILLIN)
exr = ["01/09/2026", "Example, delete this row", "LinkedIn", "Educate post, week 1", "Yes", "No", "Follow up October"]
for i, v in enumerate(exr, start=1):
    c = ws.cell(row=5, column=i, value=v); c.font = Font(name="Arial", size=10, italic=True, color="5B5B5B"); c.border = BOX
dvs = DataValidation(type="list", formula1='"LinkedIn,Instagram,Facebook,Email,Introducer,Existing client referral,Website,Other"', allow_blank=True)
dvy = DataValidation(type="list", formula1='"Yes,No"', allow_blank=True)
for dv in (dvs, dvy): dv.showErrorMessage = False; ws.add_data_validation(dv)
dvs.add("C6:C64"); dvy.add("E6:E64"); dvy.add("F6:F64")
ws.cell(row=67, column=1, value="Enquiries logged").font = Font(name="Arial", size=10, bold=True)
ws.cell(row=67, column=2, value="=COUNTA(B6:B64)").font = Font(name="Arial", size=10, bold=True)
ws.cell(row=68, column=1, value="Consultations booked").font = Font(name="Arial", size=10, bold=True)
ws.cell(row=68, column=2, value='=COUNTIF(E6:E64,"Yes")').font = Font(name="Arial", size=10, bold=True)
ws.cell(row=69, column=1, value="Became clients").font = Font(name="Arial", size=10, bold=True)
ws.cell(row=69, column=2, value='=COUNTIF(F6:F64,"Yes")').font = Font(name="Arial", size=10, bold=True)
ws.freeze_panes = "A5"

# --- Content Performance ---
ws = wb.create_sheet("Content Performance")
title(ws, "Content performance", "Track clicks, not likes. A post with 50 likes and no clicks did nothing.")
header(ws, 4, ["Date", "Platform", "Bucket", "Topic", "Reach", "Engagements", "Link clicks", "Enquiries"], [12, 14, 13, 34, 12, 14, 13, 12])
body(ws, 5, 60, 8, FILLIN)
dv2 = DataValidation(type="list", formula1='"LinkedIn,Instagram,Facebook"', allow_blank=True)
dv3 = DataValidation(type="list", formula1='"Educate,Prove,Engage,React,Convert"', allow_blank=True)
for dv in (dv2, dv3): dv.showErrorMessage = False; ws.add_data_validation(dv)
dv2.add("B5:B64"); dv3.add("C5:C64")
ws.cell(row=67, column=1, value="Total link clicks").font = Font(name="Arial", size=10, bold=True)
ws.cell(row=67, column=2, value="=SUM(G5:G64)").font = Font(name="Arial", size=10, bold=True)
ws.cell(row=68, column=1, value="Total enquiries").font = Font(name="Arial", size=10, bold=True)
ws.cell(row=68, column=2, value="=SUM(H5:H64)").font = Font(name="Arial", size=10, bold=True)
ws.freeze_panes = "A5"

# --- Verification Log ---
ws = wb.create_sheet("Verification Log")
title(ws, "Verification log", "Nothing counts as working until someone has seen it work and written it down here.")
header(ws, 4, ["Date", "What was checked", "How it was verified", "Result", "Checked by"], [12, 32, 40, 16, 18])
body(ws, 5, 30, 5, FILLIN)
exv = ["01/09/2026", "Google Analytics installed", "Loaded the site and appeared in the Realtime report", "Working", "Example row"]
for i, v in enumerate(exv, start=1):
    c = ws.cell(row=5, column=i, value=v); c.font = Font(name="Arial", size=10, italic=True, color="5B5B5B"); c.border = BOX
dvr = DataValidation(type="list", formula1='"Working,Not working,Partial"', allow_blank=True)
dvr.showErrorMessage = False; ws.add_data_validation(dvr); dvr.add("D6:D34")
ws.freeze_panes = "A5"

wb.save(os.path.join(OUT_DIR, "07 Analytics and Tracking", "11 Tracking Workbook.xlsx"))
print("workbooks written")

/**
 * @trigger Custom Menu -> Configure Calendar
 */
function showCalendarSidebar() {
	const html = HtmlService.createHtmlOutputFromFile('Sidebar')
		.setTitle('Select a Calendar')
		.setWidth(300);
	SpreadsheetApp.getUi().showSidebar(html);
}

/**
 * @trigger Sidebar.html
 */
function getCalendars() {
	const currentCalId = getFullConfig().calId;
	return CalendarApp.getAllOwnedCalendars().map(cal => {
		const id = cal.isMyPrimaryCalendar() ? 'primary' : cal.getId();
		return {
			name: cal.isMyPrimaryCalendar() ? `(Primary) ${cal.getName()}` : cal.getName(),
			id: id,
			selected: id === currentCalId
		};
	});
}

function processSelection(calendarId) {
	const ss = SpreadsheetApp.getActiveSpreadsheet();
	const configSheet = ss.getSheetByName(CONFIG_SHEET_NAME);
	configSheet.getRange(CFG_CELL_CAL_ID).setValue(calendarId);
	ss.toast("Calendar selection saved.", "Success");
}

function setRowsFromSelection() {
	const range = SpreadsheetApp.getActiveRange();
	let start = range.getRow();
	const end = range.getLastRow();
	if (start === 1) start = 2;

	const configSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG_SHEET_NAME);
	configSheet.getRange(CFG_CELL_START_ROW).setValue(start);
	configSheet.getRange(CFG_CELL_END_ROW).setValue(end);

	const msg = `Rows ${start} to ${end} saved!`;
	SpreadsheetApp.getActiveSpreadsheet().toast(msg, "Range Updated");
	return msg;
}
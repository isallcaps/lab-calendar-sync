/**
 * Global Constants
 */
const CONFIG_SHEET_NAME = '_Config';
const DATA_SHEET_NAME = 'Events';
const PLANNER_SHEET_NAME = 'Year_Planner';

const STATUS_COL = 7; // Column G
const CONFIG_RANGE = 'B2:B6'; // B2:B4 are Sync, B5:B6 are Planner Reset

const CFG_CELL_CAL_ID = 'B2';
const CFG_CELL_START_ROW = 'B3';
const CFG_CELL_END_ROW = 'B4';

const STATUS_ADDED = 'ADDED';
const STATUS_ERROR = 'ERROR';
const STATUS_INVALID_DATE = 'ERROR: Invalid Date';
const STATUS_CHRONO_ERROR = 'ERROR: End before Start';

/**
 * @helper Internal Logic
 */
function getFullConfig() {
	const ss = SpreadsheetApp.getActiveSpreadsheet();
	const configSheet = ss.getSheetByName(CONFIG_SHEET_NAME);

	const defaults = {
		calId: 'primary',
		startRow: 2,
		endRow: 20,
		manualStart: 10,
		manualEnd: 18
	};

	if (!configSheet) return { ...defaults, statusCol: STATUS_COL };

	const vals = configSheet.getRange(CONFIG_RANGE).getValues();

	return {
		calId: vals[0][0] || defaults.calId,
		startRow: parseInt(vals[1][0]) || defaults.startRow,
		endRow: parseInt(vals[2][0]) || defaults.endRow,
		// These rows (B5, B6) will be empty on the Shared Sheet
		manualStart: vals[3] ? parseInt(vals[3][0]) : defaults.manualStart,
		manualEnd: vals[4] ? parseInt(vals[4][0]) : defaults.manualEnd,
		// Always use the Constant
		statusCol: STATUS_COL
	};
}

function validateConfig() {
	const config = getFullConfig();
	if (!config.calId || isNaN(config.startRow) || isNaN(config.endRow)) {
		SpreadsheetApp.getUi().alert('Please check your _Config settings.');
		return false;
	}
	return true;
}

function sheetColumnToLetter(column) {
	let temp, letter = "";
	while (column > 0) {
		temp = (column - 1) % 26;
		letter = String.fromCharCode(temp + 65) + letter;
		column = (column - temp - 1) / 26;
	}
	return letter;
}
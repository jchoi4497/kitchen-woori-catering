// Kitchen Woori Catering - State Management
// Global application state

const selectedMenuItems = new Set();      // Non-customizable menu items
const customizedCart = [];                // Customized lunchbox selections
let currentCustomizationItem = null;      // Currently open modal item
let editingCartItemId = null;             // ID when editing existing selection
let currentStep = 1;                      // Current form step (1-5)
const totalSteps = 5;

// Notification banner configuration
const BANNER_MESSAGE = 'Catering Availability — November Weekends: Fully Booked | January: Closed | December & February: Now Booking';
const SHOW_BANNER = true;

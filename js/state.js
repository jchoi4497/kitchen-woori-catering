// Kitchen Woori Catering - State Management
// Global application state

const selectedMenuItems = new Set();      // Non-customizable menu items
const customizedCart = [];                // Customized lunchbox selections
let currentCustomizationItem = null;      // Currently open modal item
let editingCartItemId = null;             // ID when editing existing selection
let currentStep = 1;                      // Current form step (1-5)
const totalSteps = 5;

// Notification banner configuration
const BANNER_MESSAGE = 'All weekends in August are currently fully booked for catering. Weekdays are still available! Thank you for your support!';
const SHOW_BANNER = true;

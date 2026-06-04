const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const repoRoot = path.resolve(__dirname, "..");
const docsDir = path.join(repoRoot, "docs", "maintenance-notes");

const areas = [
  {
    name: "Application startup",
    file: "app.js",
    details: [
      "loads dotenv outside production",
      "connects Mongoose before the server starts handling requests",
      "configures EJS and ejs-mate for shared layouts",
      "serves static assets from the public directory",
      "mounts listing, review, and user routers",
    ],
  },
  {
    name: "Session handling",
    file: "app.js",
    details: [
      "stores sessions in MongoDB through connect-mongo",
      "uses the SECRET environment variable for session signing",
      "sets a one-week cookie lifetime",
      "keeps the session cookie httpOnly",
      "disables saveUninitialized for quieter session storage",
    ],
  },
  {
    name: "Authentication",
    file: "app.js",
    details: [
      "initializes Passport before route handlers run",
      "uses passport-local-mongoose helpers for user authentication",
      "serializes users into the session",
      "deserializes users back onto req.user",
      "shares the current user with EJS through res.locals",
    ],
  },
  {
    name: "Listing controller",
    file: "controller/listing.js",
    details: [
      "supports category filtering from req.query.category",
      "supports case-insensitive search across title, location, country, and description",
      "adds Cloudinary card transformations before rendering index cards",
      "flashes a clear message when a listing cannot be found",
      "assigns the authenticated user as the owner during listing creation",
    ],
  },
  {
    name: "Listing images",
    file: "controller/listing.js",
    details: [
      "reads uploaded image paths from multer and Cloudinary storage",
      "persists image URL and filename together",
      "updates the image only when a new upload is present",
      "uses a smaller Cloudinary preview in the edit form",
      "keeps image changes scoped to the listing being edited",
    ],
  },
  {
    name: "Review controller",
    file: "controller/reviews.js",
    details: [
      "looks up the parent listing before creating a review",
      "stores the current user as review author",
      "pushes the saved review onto the listing document",
      "removes deleted review ids from listing.reviews",
      "redirects back to the listing after review mutations",
    ],
  },
  {
    name: "User controller",
    file: "controller/user.js",
    details: [
      "renders dedicated signup and login templates",
      "registers users through passport-local-mongoose",
      "logs in a newly registered user immediately",
      "uses flash messages for login and logout outcomes",
      "falls back to /listings after successful login",
    ],
  },
  {
    name: "Auth middleware",
    file: "middleware.js",
    details: [
      "captures the original URL before redirecting unauthenticated users",
      "moves the saved redirect URL into res.locals",
      "checks listing ownership before protected listing changes",
      "checks review ownership before protected review deletion",
      "uses flash messages for denied actions",
    ],
  },
  {
    name: "Validation middleware",
    file: "middleware.js",
    details: [
      "validates listing payloads with the Joi listing schema",
      "combines Joi validation messages into a readable error string",
      "validates review payloads before controller work begins",
      "throws expressError instances for invalid request bodies",
      "keeps validation near route entry points",
    ],
  },
  {
    name: "Joi schemas",
    file: "Schema.js",
    details: [
      "requires a nested listing object for listing submissions",
      "requires listing title, description, location, country, price, and category",
      "allows image data in the listing body",
      "limits review rating values between 1 and 5",
      "requires review comments for submitted reviews",
    ],
  },
  {
    name: "Listing model",
    file: "models/listing.js",
    details: [
      "stores listing images as URL and filename pairs",
      "keeps a default listing image available",
      "tracks reviews through ObjectId references",
      "tracks the owner through a User reference",
      "cleans up related reviews in post deleteOne middleware",
    ],
  },
  {
    name: "Review model",
    file: "models/review.js",
    details: [
      "stores comments and numeric ratings",
      "defaults createdAt to the current time",
      "links every review back to a User author",
      "supports population from listing show pages",
      "keeps review data compact and focused",
    ],
  },
  {
    name: "User model",
    file: "models/user.js",
    details: [
      "stores email as a required field",
      "uses passport-local-mongoose to add username and password helpers",
      "keeps authentication logic out of route handlers",
      "provides Passport serialization helpers",
      "shares the same User model across controllers and middleware",
    ],
  },
  {
    name: "Listing routes",
    file: "routers/listing.js",
    details: [
      "routes index and create actions through the root listings path",
      "requires login before rendering new listing forms",
      "validates listing bodies before create and update actions",
      "requires ownership before edit, update, and delete actions",
      "uses wrapAsync around async controller handlers",
    ],
  },
  {
    name: "Review routes",
    file: "routers/reviews.js",
    details: [
      "merges parent listing params into the review router",
      "requires login before review creation",
      "validates review bodies before saving them",
      "requires review ownership before deletion",
      "keeps review URLs nested under listings",
    ],
  },
  {
    name: "User routes",
    file: "routers/user.js",
    details: [
      "serves signup with GET /signup",
      "posts signup data to POST /signup",
      "serves login with GET /login",
      "uses Passport local authentication on POST /login",
      "logs users out through GET /logout",
    ],
  },
  {
    name: "Cloudinary config",
    file: "cloudConfig.js",
    details: [
      "reads Cloudinary credentials from environment variables",
      "stores uploads in the Wanderlust_DEV folder",
      "allows common web image formats",
      "exports multer storage for route use",
      "keeps upload provider setup in one module",
    ],
  },
  {
    name: "Async utility",
    file: "utils/wrapAsync.js",
    details: [
      "wraps async route handlers in a promise chain",
      "forwards rejected promises to Express error middleware",
      "keeps route files free of repetitive try/catch blocks",
      "works with controller functions that return promises",
      "supports the app-level error rendering flow",
    ],
  },
  {
    name: "Express error utility",
    file: "utils/expressError.js",
    details: [
      "captures an HTTP status code with each app error",
      "stores the display message on the error instance",
      "supports validation middleware failures",
      "feeds the shared error template",
      "keeps custom errors lightweight",
    ],
  },
  {
    name: "Listing index template",
    file: "views/listings/index.ejs",
    details: [
      "renders the listing grid from allListings",
      "preserves the selected category state",
      "preserves the search query in the UI",
      "links each card to the listing show page",
      "uses transformed image URLs when available",
    ],
  },
  {
    name: "Listing show template",
    file: "views/listings/show.ejs",
    details: [
      "shows the listing owner-sensitive actions",
      "renders populated reviews",
      "shows review authors when available",
      "contains the review form for signed-in users",
      "uses method override forms for destructive actions",
    ],
  },
  {
    name: "Listing forms",
    file: "views/listings/new.ejs",
    details: [
      "posts new listing data as multipart form data",
      "collects required listing text fields",
      "captures price, country, and location values",
      "includes category selection",
      "uses client-side Bootstrap validation classes",
    ],
  },
  {
    name: "Edit listing form",
    file: "views/listings/edit.ejs",
    details: [
      "uses method override to submit PATCH requests",
      "shows the current image preview",
      "allows replacing the listing image",
      "keeps the edited listing id in the form action",
      "reuses field names expected by validation middleware",
    ],
  },
  {
    name: "Auth templates",
    file: "views/user/login.ejs",
    details: [
      "renders username and password fields for Passport local auth",
      "posts login data to /login",
      "uses Bootstrap validation classes",
      "keeps signup and login views separate",
      "pairs with flash messages from controllers",
    ],
  },
  {
    name: "Shared layout",
    file: "views/layouts/boilerplate.ejs",
    details: [
      "loads Bootstrap styling and scripts",
      "includes shared navbar and footer partials",
      "renders flash messages near the top of the page",
      "loads application CSS from public assets",
      "provides the body slot for individual EJS pages",
    ],
  },
  {
    name: "Navbar partial",
    file: "views/includes/navbar.ejs",
    details: [
      "links visitors to the listings index",
      "shows authentication-aware navigation actions",
      "keeps the primary navigation in a reusable include",
      "supports mobile collapse behavior",
      "matches the Bootstrap layout used elsewhere",
    ],
  },
  {
    name: "Flash partial",
    file: "views/includes/flash.ejs",
    details: [
      "renders success messages from req.flash",
      "renders error messages from req.flash",
      "uses dismissible Bootstrap alerts",
      "keeps feedback markup out of every page template",
      "depends on res.locals values set in app.js",
    ],
  },
  {
    name: "Error template",
    file: "views/error.ejs",
    details: [
      "renders the shared error page",
      "uses the status code when available",
      "shows the error message from middleware",
      "handles both app errors and 404 responses",
      "keeps unexpected errors user-visible without a stack trace",
    ],
  },
  {
    name: "Public JavaScript",
    file: "public/js/script.js",
    details: [
      "enables Bootstrap form validation behavior",
      "prevents invalid forms from submitting",
      "adds was-validated after attempted submit",
      "runs after the page loads",
      "keeps browser-side behavior small and focused",
    ],
  },
  {
    name: "Main stylesheet",
    file: "public/css/style.css",
    details: [
      "sets the page to a flex column layout",
      "styles listing cards and card images",
      "styles navbar and footer elements",
      "supports filter controls on the listing index",
      "contains responsive rules for smaller screens",
    ],
  },
  {
    name: "Seed data",
    file: "init/data.js",
    details: [
      "contains sample listing records",
      "includes Cloudinary-style image objects",
      "covers multiple travel categories",
      "provides realistic locations and countries",
      "supports local database seeding",
    ],
  },
  {
    name: "Seeder script",
    file: "init/index.js",
    details: [
      "connects to MongoDB before seeding",
      "clears existing listings before inserting sample data",
      "assigns a known owner id to seeded listings",
      "logs seeding progress to the console",
      "uses the sample data module as its source",
    ],
  },
];

const perspectives = [
  {
    label: "maintenance",
    title: "Maintenance note",
    use: "Use this note when making a small maintenance change near this file.",
  },
  {
    label: "review",
    title: "Review checklist",
    use: "Use this note while reviewing a pull request that touches this area.",
  },
  {
    label: "testing",
    title: "Validation idea",
    use: "Use this note to pick a focused manual or automated validation target.",
  },
  {
    label: "onboarding",
    title: "Onboarding note",
    use: "Use this note to explain this area to a new contributor.",
  },
  {
    label: "troubleshooting",
    title: "Troubleshooting clue",
    use: "Use this note when a related local flow behaves unexpectedly.",
  },
  {
    label: "docs",
    title: "Documentation cue",
    use: "Use this note to keep user-facing docs aligned with implementation.",
  },
  {
    label: "security",
    title: "Security reminder",
    use: "Use this note when checking authentication, authorization, or input handling.",
  },
  {
    label: "ux",
    title: "UX reminder",
    use: "Use this note when checking the user-facing result of a change.",
  },
];

const targetCount = Number(process.argv[2] || 250);
const totalAvailable = areas.length * perspectives.length;

if (!Number.isInteger(targetCount) || targetCount < 1 || targetCount > totalAvailable) {
  throw new Error(`Choose a target count from 1 to ${totalAvailable}.`);
}

function git(args) {
  return execFileSync("git", args, {
    cwd: repoRoot,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function buildNote(index, area, perspective, detail) {
  const title = `${perspective.title}: ${area.name}`;
  return [
    `# ${title}`,
    "",
    `- Source: \`${area.file}\``,
    `- Focus: ${detail}.`,
    `- Context: ${perspective.use}`,
    `- Guardrail: preserve the current WanderLust behavior unless the change is an intentional improvement.`,
    "",
    "Suggested check:",
    `Review \`${area.file}\` and confirm this note still matches the implementation before editing nearby code.`,
    "",
    `Note id: ${String(index).padStart(3, "0")}`,
    "",
  ].join("\n");
}

fs.mkdirSync(docsDir, { recursive: true });

const existingStatus = git(["status", "--short"]);
if (existingStatus) {
  throw new Error(`Working tree must be clean before generating commits:\n${existingStatus}`);
}

let created = 0;

for (const area of areas) {
  for (const perspective of perspectives) {
    if (created >= targetCount) break;

    const detail = area.details[created % area.details.length];
    const index = created + 1;
    const fileName = `${String(index).padStart(3, "0")}-${slugify(area.name)}-${perspective.label}.md`;
    const relativePath = path.join("docs", "maintenance-notes", fileName);
    const absolutePath = path.join(repoRoot, relativePath);

    if (fs.existsSync(absolutePath)) {
      throw new Error(`Refusing to overwrite existing note: ${relativePath}`);
    }

    fs.writeFileSync(absolutePath, buildNote(index, area, perspective, detail));
    git(["diff", "--check", "--", relativePath]);
    git(["add", relativePath]);
    git(["commit", "-m", `docs: add ${area.name.toLowerCase()} ${perspective.label} note`]);
    created += 1;
  }
}

console.log(`Created ${created} documentation commits.`);

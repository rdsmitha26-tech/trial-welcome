const now = new Date();
const hour = now.getHours();
let greeting;

if (hour < 12) {
	greeting = "Good morning";
} else if (hour < 18) {
	greeting = "Good afternoon";
} else {
	greeting = "Good evening";
}

// Accept an optional name from CLI args: `node welcome.js Alice` or `node welcome.js "Alice Bob"`
const nameArg = process.argv.slice(2).join(' ').trim();
const output = nameArg ? `${greeting}, ${nameArg}` : greeting;

console.log(output);

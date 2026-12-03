// The free course's links, kept apart from the course data so public buttons (some of them in
// browser components) can use them without shipping the curriculum to every visitor.

export const FREE_SLUG = "free";
/** The community step every free student passes once, between signing up and the free lessons. */
export const START_PATH = "/start";
/** Where every "Start for free" button goes: create an account (or sign in), then the community step. */
export const FREE_START = `/signup?next=${START_PATH}`;
/** How many free lessons there are, for button copy (the course itself is in free-course.ts). */
export const FREE_COUNT = 3;

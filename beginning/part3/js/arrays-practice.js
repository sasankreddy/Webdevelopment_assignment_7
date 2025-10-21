

console.clear();
console.log("=== Part 3: Practice with Arrays ===");

let favMovies = ["Inception", "Interstellar", "The Dark Knight", "Dune", "Tenet"];
console.log("2nd movie in array:", favMovies[1]);

let movies = new Array(5);
movies[0] = "Inception";
movies[1] = "Interstellar";
movies[2] = "The Dark Knight";
movies[3] = "Dune";
movies[4] = "Tenet";
console.log("First movie in array:", movies[0]);

movies.splice(2, 0, "Oppenheimer");
console.log("Array length after adding new movie:", movies.length);

let movies4 = ["Inception", "Interstellar", "The Dark Knight", "Dune", "Tenet"];
delete movies4[0];
console.log("After deleting first movie:", movies4);

let movies5 = ["Inception", "Interstellar", "The Dark Knight", "Dune", "Tenet", "Memento", "Prestige"];
console.log("Movies using for loop:");
for (let i = 0; i < movies5.length; i++) {
    console.log(movies5[i]);
}

console.log("Movies using for-in loop:");
for (let index in movies5) {
    console.log(movies5[index]);
}

console.log("Movies in sorted order:");
let sortedMovies = movies5.slice().sort();
for (let index in sortedMovies) {
    console.log(sortedMovies[index]);
}
let leastFavMovies = ["Cats", "The Room", "Birdemic"];
console.log("\nMovies I like:\n");
for (let i = 0; i < movies5.length; i++) {
    console.log(movies5[i]);
}
console.log("\nMovies I regret watching:\n");
for (let i = 0; i < leastFavMovies.length; i++) {
    console.log(leastFavMovies[i]);
}
let allMovies = movies5.concat(leastFavMovies).sort().reverse();
console.log("\nAll movies (reverse sorted):");
console.log(allMovies);

let lastMovie = allMovies[allMovies.length - 1];
console.log("\nLast movie in merged array:", lastMovie);

const number = [1, 2, 3, 4, 5];
// const players = [{}, {}, {}]

const players = [
    { name: 'Messi', age: 36, country: 'Argentina' },
    { name: 'Ronaldo', age: 38, country: 'Portugal' },
    { name: 'Neymar', age: 30, country: 'Brazil' },
    { name: 'Mbappe', age: 25, country: 'France' }
]
// console.log(players[1]);
// console.log(players[1].name); // Output: Ronaldo
// console.log(players[2].name, players.age); //output;wrong


for (const player of players) {
    console.log(player.name + ':', player.age)
    // console.log(player.name, player.age)
}
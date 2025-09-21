"use strict";

import LinkedList from "./linkedlist.js";

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
// list.append("hamster");
// list.append("snake");
// list.append("turtle");
// console.log(list.size());
// console.log(list.tail());
// console.log("hello", list.pop());
// console.log(list.size());
// console.log(list.tail());
// console.log("AT", list.at(5));
console.log(list.pop());
console.log(list.toString());

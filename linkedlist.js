import Node from "./node.js";
export default class LinkedList {
  constructor() {
    this.listHead = null;
  }

  prepend(val) {
    const temp = this.listHead;
    if (this.listHead == null) this.listHead = new Node(val);
    this.listHead = new Node(val);
    this.listHead.next = temp;
  }

  append(val) {
    let temp = this.listHead;
    if (this.listHead == null) {
      return this.prepend(val);
    }
    while (temp.next != null) {
      temp = temp.next;
    }
    const newNode = new Node(val);
    temp.next = newNode;
  }

  size() {
    let counter = 0;
    let val = this.listHead;
    while (val != null) {
      val = val.next;
      counter++;
    }
    return counter;
  }

  head() {
    return this.listHead;
  }

  tail() {
    let val = this.listHead;
    while (val.next != null) {
      val = val.next;
    }
    return val;
  }

  at(index) {
    let counter = 0;
    let currNode = this.listHead;
    while (counter !== index) {
      currNode = currNode.next;
      counter++;
    }
    return currNode;
  }

  pop() {
    let currentNode = this.listHead;
    let prev = null;
    while (currentNode.next != null) {
      console.log("yes??");
      prev = currentNode;
      currentNode = currentNode.next;
    }
    if (prev === null) {
      prev = currentNode;
      this.listHead = null;
      return prev;
    }
    prev.next = null;
    return currentNode;
  }

  contains(value) {
    let currentNode = this.listHead;
    while (currentNode != null) {
      if (currentNode.value === value) return true;
      currentNode = currentNode.next;
    }
    return false;
  }

  find(value) {
    let currentNode = this.listHead;
    let counter = 0;
    while (currentNode != null) {
      if (currentNode.value === value) return counter;
      currentNode = currentNode.next;
      counter++;
    }
    return -1;
  }

  toString() {
    let str = "";
    let currentNode = this.listHead;
    while (currentNode != null) {
      str += `( ${currentNode.value} ) -> `;
      currentNode = currentNode.next;
    }
    str += "null";
    return str;
  }
}

import React from 'react'


export type DescribeProps = {
    name: string
    age: number
    title: string
    imageUrl: string
}

export const people = [
  { name: "Zion", age: 30, title: "Teacher" },
  { name: "Joe", age: 40, title: "Reader"},
  { name: "Popsy", age: 60, title: "Writer" },
  { name: "Benny", age: 80, title: "Footballer" },
];


export function Describe({name, age, title}: DescribeProps) {
  return (
    <div>{name} is {age} and works as a {title}</div>
  )
}


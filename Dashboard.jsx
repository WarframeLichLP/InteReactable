import { useState } from "react"

export default function Dashboard() {

    const notes = ['First note, Second note, Third note']

    function handleCount() {
        console.log("Counting")
    }

    return (
        <>
            <h1>Dashboard</h1>
            <textarea name="Write a note"></textarea>
            <button onClick={handleCount}>+</button>
                <h1> {counter }</h1>
            
        
        
        </>
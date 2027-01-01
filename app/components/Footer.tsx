"use client";
import { useEffect, useState } from "react";
import Commit from "./Commit";

export function Clock() {
    const [clock, setClock] = useState("");

    useEffect(() => {
        const interval = setInterval(() => {
            setClock(new Date().toLocaleTimeString())
        }, 1000)

        return () => clearInterval(interval)
    }, [])

    return <span>{clock}</span>
}


export function Day() {
    const [day, setDay] = useState("\u00A0");

    useEffect(() => {
        const update = () => setDay(new Date().toLocaleDateString("en-GB", { weekday: "long" }));
        update(); // set on mount
        const interval = setInterval(update, 60_000); // keeps it right past midnight
        return () => clearInterval(interval);
    }, []);

    return <span>{day}</span>;
}

export function CurrentDate() {
    const [date, setDate] = useState("");

    useEffect(() => {
        const update = () => setDate(new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }));
        update();
        const interval = setInterval(update, 60_000);
        return () => clearInterval(interval);
    }, []);

    return <span>{date}</span>;
}

export function WindowSize() {
    const [size, setSize] = useState({ width: 0, height: 0 });

    useEffect(() => {
        const update = () => setSize({ width: window.innerWidth, height: window.innerHeight });
        update(); // set on mount
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update); // cleanup
    }, []);

    return <span>{size.width} x {size.height}</span>;
}


export default function Footer() {
    return (
        <footer>
            <div>
                <Clock></Clock>
                <div style={{ display: "flex", gap: "var(--space-xs)" }}>
                    <Day></Day>
                    <CurrentDate></CurrentDate>
                    <div id="date"></div>
                </div>
            </div>

            <Commit />

            {/* <img className="cm" src="/img/cm.png" alt=""></img> */}

            <div style={{ textAlign: "right" }}>
                {/* <p style={{fontSize: "10px"}}>window size</p> */}
                <section>window size</section>
                <WindowSize></WindowSize>
            </div>

        </footer>
    )
}
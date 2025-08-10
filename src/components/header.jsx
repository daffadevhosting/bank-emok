import React from 'react';
import { HandCoins, Settings } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
export function Header() {
    return /*#__PURE__*/ React.createElement("header", {
        className: "border-b bg-card"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8"
    }, /*#__PURE__*/ React.createElement(Link, {
        href: "/",
        className: "flex items-center gap-2"
    }, /*#__PURE__*/ React.createElement(HandCoins, {
        className: "h-7 w-7 text-primary"
    }), /*#__PURE__*/ React.createElement("span", {
        className: "text-xl font-bold tracking-tight text-foreground"
    }, "Kredito")), /*#__PURE__*/ React.createElement(Button, {
        variant: "ghost",
        size: "icon",
        asChild: true
    }, /*#__PURE__*/ React.createElement(Link, {
        href: "/settings"
    }, /*#__PURE__*/ React.createElement(Settings, {
        className: "h-5 w-5"
    }), /*#__PURE__*/ React.createElement("span", {
        className: "sr-only"
    }, "Pengaturan")))));
}


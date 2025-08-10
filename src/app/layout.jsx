import React from 'react';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
export var metadata = {
    title: 'Kredito',
    description: 'Aplikasi pencatat hutang modern untuk membantu Anda mengelola keuangan.'
};
export default function RootLayout(param) {
    var children = param.children;
    return /*#__PURE__*/ React.createElement("html", {
        lang: "id-ID",
        suppressHydrationWarning: true
    }, /*#__PURE__*/ React.createElement("head", null, /*#__PURE__*/ React.createElement("link", {
        rel: "preconnect",
        href: "https://fonts.googleapis.com"
    }), /*#__PURE__*/ React.createElement("link", {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous"
    }), /*#__PURE__*/ React.createElement("link", {
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
        rel: "stylesheet"
    }), /*#__PURE__*/ React.createElement("link", {
        rel: "manifest",
        href: "/manifest.json"
    }), /*#__PURE__*/ React.createElement("meta", {
        name: "theme-color",
        content: "#000000"
    })), /*#__PURE__*/ React.createElement("body", {
        className: cn('font-body antialiased min-h-screen bg-background')
    }, children, /*#__PURE__*/ React.createElement(Toaster, null)));
}


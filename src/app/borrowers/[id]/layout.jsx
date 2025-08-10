import React from 'react';
import { Header } from "@/components/header";

export default function BorrowersLayout(param) {
    var children = param.children;
    return /*#__PURE__*/ React.createElement("div", null, /*#__PURE__*/ React.createElement(Header, null), /*#__PURE__*/ React.createElement("main", {
        className: "p-4 sm:p-6 lg:p-8"
    }, children));
}


'use client';
import React from 'react';
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _array_without_holes(arr) {
    if (Array.isArray(arr)) return _array_like_to_array(arr);
}
function _iterable_to_array(iter) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}
function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _non_iterable_spread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}
function _to_consumable_array(arr) {
    return _array_without_holes(arr) || _iterable_to_array(arr) || _unsupported_iterable_to_array(arr) || _non_iterable_spread();
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}
import { useState, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useToast } from '@/hooks/use-toast';
import { Lock } from 'lucide-react';
export default function PinLockScreen(param) {
    var savedPin = param.savedPin, onUnlock = param.onUnlock;
    var _useState = _sliced_to_array(useState([
        '',
        '',
        '',
        ''
    ]), 2), pin = _useState[0], setPin = _useState[1];
    var _useState1 = _sliced_to_array(useState(''), 2), error = _useState1[0], setError = _useState1[1];
    var _useState2 = _sliced_to_array(useState(false), 2), isVerifying = _useState2[0], setIsVerifying = _useState2[1];
    var inputsRef = useRef([]);
    var toast = useToast().toast;
    var handleInputChange = function(index, value) {
        if (!/^[0-9]$/.test(value) && value !== '') return;
        var newPin = _to_consumable_array(pin);
        newPin[index] = value;
        setPin(newPin);
        // Move to next input
        if (value && index < 3) {
            var _inputsRef_current_;
            (_inputsRef_current_ = inputsRef.current[index + 1]) === null || _inputsRef_current_ === void 0 ? void 0 : _inputsRef_current_.focus();
        }
    };
    var handleKeyDown = function(e, index) {
        if (e.key === 'Backspace' && !pin[index] && index > 0) {
            var _inputsRef_current_;
            (_inputsRef_current_ = inputsRef.current[index - 1]) === null || _inputsRef_current_ === void 0 ? void 0 : _inputsRef_current_.focus();
        }
    };
    var handlePaste = function(e) {
        e.preventDefault();
        var pastedData = e.clipboardData.getData('text').replace(/\D/g, '');
        if (pastedData.length === 4) {
            var newPin = pastedData.split('');
            setPin(newPin);
            handleSubmit();
        }
    };
    var handleSubmit = function() {
        setError('');
        setIsVerifying(true);
        var enteredPin = pin.join('');
        setTimeout(function() {
            if (enteredPin === savedPin) {
                toast({
                    variant: 'success',
                    title: 'Akses Diberikan',
                    description: 'PIN benar. Selamat datang kembali!'
                });
                onUnlock();
            } else {
                var _inputsRef_current_;
                toast({
                    variant: 'destructive',
                    title: 'Akses Ditolak',
                    description: 'PIN yang Anda masukkan salah.'
                });
                setError('PIN salah. Silakan coba lagi.');
                setPin([
                    '',
                    '',
                    '',
                    ''
                ]);
                (_inputsRef_current_ = inputsRef.current[0]) === null || _inputsRef_current_ === void 0 ? void 0 : _inputsRef_current_.focus();
            }
            setIsVerifying(false);
        }, 500);
    };
    var isPinComplete = pin.every(function(digit) {
        return digit !== '';
    });
    return /*#__PURE__*/ React.createElement("div", {
        className: "flex flex-col justify-center items-center min-h-screen bg-background"
    }, /*#__PURE__*/ React.createElement(Card, {
        className: "w-full max-w-sm"
    }, /*#__PURE__*/ React.createElement(CardHeader, {
        className: "text-center"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "mx-auto bg-primary/10 p-4 rounded-full w-fit"
    }, /*#__PURE__*/ React.createElement(Lock, {
        className: "h-8 w-8 text-primary"
    })), /*#__PURE__*/ React.createElement(CardTitle, {
        className: "text-2xl mt-4"
    }, "Aplikasi Terkunci"), /*#__PURE__*/ React.createElement(CardDescription, null, "Masukkan PIN 4-digit Anda untuk melanjutkan.")), /*#__PURE__*/ React.createElement(CardContent, null, /*#__PURE__*/ React.createElement("div", {
        className: "flex justify-center gap-2 sm:gap-4 mb-4",
        onPaste: handlePaste
    }, pin.map(function(digit, index) {
        return /*#__PURE__*/ React.createElement(Input, {
            key: index,
            ref: function(el) {
                return inputsRef.current[index] = el;
            },
            type: "password",
            inputMode: "numeric",
            maxLength: 1,
            value: digit,
            onChange: function(e) {
                return handleInputChange(index, e.target.value);
            },
            onKeyDown: function(e) {
                return handleKeyDown(e, index);
            },
            className: "h-14 w-12 text-center text-2xl font-bold",
            disabled: isVerifying
        });
    })), error && /*#__PURE__*/ React.createElement("p", {
        className: "text-destructive text-center text-sm mb-4"
    }, error), /*#__PURE__*/ React.createElement(Button, {
        className: "w-full",
        onClick: handleSubmit,
        disabled: !isPinComplete || isVerifying
    }, isVerifying ? 'Memverifikasi...' : 'Buka Kunci'))));
}


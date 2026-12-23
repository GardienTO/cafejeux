// Généré depuis paturage.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, argumentsOf, call, callSuper, callSuperMethod, callValue, caught, create, extend, get, implement, namesOf, read, remove, set, toText, turn, typeOf, write,
}) => [
  // sprite 16, frame 13
  function (clip) {
    clip.stop();
  },
  // sprite 18, frame 13
  function (clip) {
    clip.stop();
  },
  // sprite 19, frame 13
  function (clip) {
    clip.stop();
  },
  // sprite 24, frame 4
  function (clip) {
    write(clip, "_n", 6);
  },
  // sprite 24, frame 11
  function (clip) {
    let t1;
    t1 = read(clip, "_n");
    write(clip, "_n", +amount(read(clip, "_n")) - 1);
    if (amount(t1) > 0) {
      clip.gotoAndStop("_loop");
      clip.play();
    }
  },
  // sprite 24, frame 16
  function (clip) {
    write(clip, ")7", amount(get(read(clip, "_parent"), "_currentframe")) - 8);
    call(read(clip, "_parent"), "gotoAndStop", read(clip, ")7"));
  },
  // sprite 25, frame 4
  function (clip) {
    write(clip, "_n", 4);
  },
  // sprite 25, frame 11
  function (clip) {
    let t1;
    t1 = read(clip, "_n");
    write(clip, "_n", +amount(read(clip, "_n")) - 1);
    if (amount(t1) > 0) {
      clip.gotoAndStop("_loop");
      clip.play();
    }
  },
  // sprite 25, frame 16
  function (clip) {
    write(clip, ")7", amount(get(read(clip, "_parent"), "_currentframe")) - 8);
    call(read(clip, "_parent"), "gotoAndStop", read(clip, ")7"));
  },
  // sprite 26, frame 4
  function (clip) {
    write(clip, "_n", 6);
  },
  // sprite 26, frame 11
  function (clip) {
    let t1;
    t1 = read(clip, "_n");
    write(clip, "_n", +amount(read(clip, "_n")) - 1);
    if (amount(t1) > 0) {
      clip.gotoAndStop("_loop");
      clip.play();
    }
  },
  // sprite 26, frame 16
  function (clip) {
    write(clip, ")7", amount(get(read(clip, "_parent"), "_currentframe")) - 8);
    call(read(clip, "_parent"), "gotoAndStop", read(clip, ")7"));
  },
  // sprite 32, frame 5
  function (clip) {
    call(read(clip, "_parent"), "_shake");
  },
  // sprite 32, frame 31
  function (clip) {
    call(read(clip, "_parent"), "gotoAndStop", 1);
  },
  // sprite 44, frame 7
  function (clip) {
    clip.stop();
  },
  // main, frame 1
  function (clip) {
    let r1, r2, t1, s0, r0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17, t18, t19, t20, t21, t22, t23, t24, t25, t26, t27;
    write(clip, ")PVyX", function f2() {
      return call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", this, "-g");
    });
    r1 = create(read(clip, "Object"));
    write(clip, "[8X6+", r1);
    r2 = get(read(clip, "_global"), "flash");
    t1 = namesOf(r2);
    s0 = t1;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t2 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t2, "}ZF-m", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "display");
    t3 = namesOf(r2);
    s0 = t3;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r1 = create(read(clip, "Object"));
    write(clip, "9K", r1);
    r2 = get(read(clip, "_global"), "9K");
    t4 = namesOf(r2);
    s0 = t4;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t5 = read(clip, "9K");
    r1 = create(read(clip, "Object"));
    set(t5, "53kZ-(", r1);
    r2 = get(get(read(clip, "_global"), "9K"), "53kZ-(");
    t6 = namesOf(r2);
    s0 = t6;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f3(r2) {
      let r3, t1, s0;
      set(this, "-iB=", r2);
      r3 = get(this, "-iB=");
      set(r3, "+KD", this);
      set(get(this, "-iB="), "obj", this);
      call(get(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7("), "push", this);
      set(this, "((", get(get(this, "-iB="), "_x"));
      set(this, ")(", get(get(this, "-iB="), "_y"));
      t1 = get(get(this, "-iB="), "_x") == 0;
      s0 = t1;
      if (t1) {
        s0 = get(get(this, "-iB="), "_y") == 0;
      }
      if (s0) {
        set(get(this, "-iB="), "_x", -100);
        set(get(this, "-iB="), "_y", -100);
        set(this, "((", 0);
        set(this, ")(", 0);
      }
      set(this, "5DZk5", 100);
    };
    set(get(read(clip, "9K"), "53kZ-("), "-0]rl", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "-0]rl"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, ")153L", function f4(r2) {
      let r3, r4;
      r3 = amount(get(r2, "((")) - amount(get(this, "(("));
      r4 = amount(get(r2, ")(")) - amount(get(this, ")("));
      return call(read(clip, "Math"), "atan2", r4, r3);
    });
    set(r1, "}1A{_", function f5(r2) {
      let r3, r4;
      r3 = amount(get(r2, "((")) - amount(get(this, "(("));
      r4 = amount(get(r2, ")(")) - amount(get(this, ")("));
      return call(read(clip, "Math"), "sqrt", amount(r3) * amount(r3) + amount(r4) * amount(r4));
    });
    set(r1, "9T54", function f6() {
      call(get(this, "-iB="), "removeMovieClip");
      call(get(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7("), "remove", this);
    });
    set(r1, "-iB=", null);
    set(r1, "5DZk5", null);
    set(r1, "3BjX_", function f7(r2) {
      set(this, "5DZk5", r2);
      set(get(this, "-iB="), "_xscale", r2);
      set(get(this, "-iB="), "_yscale", r2);
    });
    set(r1, "2sngh", function f8(r2, r3, r4) {
      let r5, r6;
      if (r4 == null) {
        r4 = 1 / 0;
      }
      r5 = amount(get(r2, "((")) - amount(get(this, "(("));
      r6 = amount(get(r2, ")(")) - amount(get(this, ")("));
      set(this, "((", add(get(this, "(("), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r5) * amount(r3), r4)));
      set(this, ")(", add(get(this, ")("), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r6) * amount(r3), r4)));
    });
    set(r1, "87vE7(", function f9() {
      call(this, "4u=dZ");
    });
    set(r1, "4u=dZ", function f10() {
      set(get(this, "-iB="), "_x", get(this, "(("));
      set(get(this, "-iB="), "_y", get(this, ")("));
    });
    set(r1, "((", null);
    set(r1, ")(", null);
    r0 = function f11() {
    };
    set(get(read(clip, "9K"), "53kZ-("), ";+d+M", r0);
    set(r0, "__name__", ["9K", "53kZ-(", ";+d+M"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, ";_]M{", function f12(v1_J, v2) {
      set(v1_J, "onRollOut", callValue(function f13(v3, v4_6) {
        return function f14() {
          return callValue(v3, v4_6);
        };
      }, callValue(read(clip, "]6=8H("), "gotoAndStop", v1_J), 1));
      set(v1_J, "onRollOver", callValue(function f15(v5, v6_6) {
        return function f16() {
          return callValue(v5, v6_6);
        };
      }, callValue(read(clip, "]6=8H("), "gotoAndStop", v1_J), 2));
      set(v1_J, "onPress", function f17() {
        call(v1_J, "gotoAndStop", 3);
        callValue(v2);
      });
      set(v1_J, "onRelease", callValue(read(clip, "]6=8H("), "onRollOver", v1_J));
      set(v1_J, "onReleaseOutside", callValue(read(clip, "]6=8H("), "onRollOut", v1_J));
      set(v1_J, "onDragOver", callValue(read(clip, "]6=8H("), "onRollOver", v1_J));
      set(v1_J, "onDragOut", callValue(read(clip, "]6=8H("), "onRollOut", v1_J));
      call(v1_J, "stop");
    });
    set(r0, "6-Vs*(", function f18(r2, r3, r4, r5) {
      set(r2, "onPress", r3);
      set(r2, "onRollOver", r4);
      set(r2, "onRollOut", r5);
      set(r2, "onRelease", callValue(read(clip, "]6=8H("), "onRollOver", r2));
      set(r2, "onReleaseOutside", callValue(read(clip, "]6=8H("), "onRollOut", r2));
      set(r2, "onDragOver", callValue(read(clip, "]6=8H("), "onRollOver", r2));
      set(r2, "onDragOut", callValue(read(clip, "]6=8H("), "onRollOut", r2));
      set(r2, "useHandCursor", true);
    });
    set(r0, "=t4lR", function f19(r2) {
      set(r2, "onPress", null);
      set(r2, "onRollOver", null);
      set(r2, "onRollOut", null);
      set(r2, "onRelease", null);
      set(r2, "onReleaseOutside", null);
      set(r2, "onDragOver", null);
      set(r2, "onDragOut", null);
      set(r2, "useHandCursor", false);
    });
    r0 = function f20() {
    };
    write(clip, "4rH6a", r0);
    set(r0, "__name__", ["4rH6a"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, ";Bkn9", function f21(r2) {
      return call(read(clip, "_global"), "escape", r2);
    });
    set(r0, "+M;(j", function f22(r2) {
      return call(read(clip, "_global"), "unescape", r2);
    });
    set(r0, "2*3q", function f23(r2) {
      return call(call(call(call(call(call(r2, "split", "&"), "join", "&amp;"), "split", "<"), "join", "&lt;"), "split", ">"), "join", "&gt;");
    });
    set(r0, "{+M,2", function f24(r2) {
      return call(call(call(call(call(call(r2, "split", "&gt;"), "join", ">"), "split", "&lt;"), "join", "<"), "split", "&amp;"), "join", "&");
    });
    set(r0, "[qvZt", function f25(r2, r3) {
      let t1, s0;
      t1 = !(amount(get(r2, "length")) < amount(get(r3, "length")));
      s0 = t1;
      if (t1) {
        s0 = call(r2, "substr", 0, get(r3, "length")) == r3;
      }
      return s0;
    });
    set(r0, ")-B9J", function f26(r2, r3) {
      let r4, r5, s0;
      r4 = get(r3, "length");
      r5 = get(r2, "length");
      s0 = !(amount(r5) < amount(r4));
      if (!(amount(r5) < amount(r4))) {
        s0 = call(r2, "substr", amount(r5) - amount(r4), r4) == r3;
      }
      return s0;
    });
    set(r0, "9LZa5", function f27(r2, r3) {
      let r4, s0;
      r4 = call(r2, "charCodeAt", r3);
      s0 = !(amount(r4) < 9);
      if (!(amount(r4) < 9)) {
        s0 = !(amount(r4) > 13);
      }
      if (!s0) {
        s0 = r4 == 32;
      }
      return s0;
    });
    set(r0, "]oME1", function f28(r2) {
      let r3, r4, s0;
      r3 = get(r2, "length");
      r4 = 0;
      for (;;) {
        turn();
        s0 = amount(r4) < amount(r3);
        if (amount(r4) < amount(r3)) {
          s0 = call(read(clip, "4rH6a"), "9LZa5", r2, r4);
        }
        if (s0) {
          r4 = +amount(r4) + 1;
        } else if (amount(r4) > 0) {
          return call(r2, "substr", r4, amount(r3) - amount(r4));
        } else {
          return r2;
        }
      }
    });
    set(r0, "{GzF5", function f29(r2) {
      let r3, r4, s0;
      r3 = get(r2, "length");
      r4 = 0;
      for (;;) {
        turn();
        s0 = amount(r4) < amount(r3);
        if (amount(r4) < amount(r3)) {
          s0 = call(read(clip, "4rH6a"), "9LZa5", r2, amount(r3) - amount(r4) - 1);
        }
        if (s0) {
          r4 = +amount(r4) + 1;
        } else if (amount(r4) > 0) {
          return call(r2, "substr", 0, amount(r3) - amount(r4));
        } else {
          return r2;
        }
      }
    });
    set(r0, "=mFB", function f30(r2) {
      let t1, t2;
      t1 = call(read(clip, "4rH6a"), "{GzF5", r2);
      t2 = read(clip, "4rH6a");
      return call(t2, "]oME1", t1);
    });
    set(r0, "7nC=", function f31(r2, r3, r4) {
      let r5, r6;
      r5 = get(r2, "length");
      r6 = get(r3, "length");
      while (amount(r5) < amount(r4)) {
        turn();
        if (amount(r4) - amount(r5) < amount(r6)) {
          r2 = add(r2, call(r3, "substr", 0, amount(r4) - amount(r5)));
          r5 = r4;
        } else {
          r2 = add(r2, r3);
          r5 = add(r5, r6);
        }
      }
      return r2;
    });
    set(r0, " SD5", function f32(r2, r3, r4) {
      let r5, r6, r7;
      r5 = "";
      r6 = get(r2, "length");
      if (amount(r6) < amount(r4)) {
        r7 = get(r3, "length");
        while (amount(r6) < amount(r4)) {
          turn();
          if (amount(r4) - amount(r6) < amount(r7)) {
            r5 = add(r5, call(r3, "substr", 0, amount(r4) - amount(r6)));
            r6 = r4;
          } else {
            r5 = add(r5, r3);
            r6 = add(r6, r7);
          }
        }
        return add(r5, r2);
      } else {
        return r2;
      }
    });
    set(r0, "}wUHz", function f33(r2, r3, r4) {
      return call(call(r2, "split", r3), "join", r4);
    });
    set(r0, "[+5", function f34(r2, r3) {
      let r4, r5;
      r4 = false;
      if (amount(r2) < 0) {
        r4 = true;
        r2 = 0 - amount(r2);
      }
      label1: {
        r5 = call(r2, "toString", 16);
        r5 = call(r5, "toUpperCase");
        if (r3 != null) {
          for (;;) {
            turn();
            if (amount(get(r5, "length")) < amount(r3)) {
              r5 = "0" + toText(r5);
            } else {
              break label1;
            }
          }
        }
      }
      if (r4) {
        r5 = "-" + toText(r5);
      }
      return r5;
    });
    t7 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t7, "_MovieClip", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "_MovieClip");
    t8 = namesOf(r2);
    s0 = t8;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f35() {
    };
    write(clip, "96nT}", r0);
    set(r0, "__name__", ["96nT}"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "5sgUD(", function f36(r2, r3) {
      return call(get(this, "hasOwnProperty"), "call", r2, r3);
    });
    set(r0, "+Da3+", function f37(r2, r3) {
      return get(r2, r3);
    });
    set(r0, ")BnwT", function f38(r2, r3, r4) {
      set(r2, r3, r4);
    });
    set(r0, "8VmMl", function f39(r2, r3, r4) {
      return call(r3, "apply", r2, r4);
    });
    set(r0, "6cXX(", function f40(r2) {
      let r4, t1, s0, r0, r3;
      if (r2 != null) {
        r4 = create(read(clip, "Array"));
        t1 = namesOf(r2);
        s0 = t1;
        while ((r0 = s0.pop()) !== null) {
          turn();
          call(r4, "push", r0);
        }
        r3 = r4;
        r4 = 0;
        while (amount(r4) < amount(get(r3, "length"))) {
          turn();
          if (call(get(r3, "hasOwnProperty"), "call", r2, get(r3, r4))) {
            r4 = +amount(r4) + 1;
          } else {
            call(r3, "splice", r4, 1);
          }
        }
        return r3;
      } else {
        return create(read(clip, "Array"));
      }
    });
    set(r0, ")otIJ", function f41(r2) {
      let s0;
      s0 = typeOf(r2) == "function";
      if (typeOf(r2) == "function") {
        s0 = get(r2, "__name__") == null;
      }
      return s0;
    });
    set(r0, "4-v40", function f42(r2, r3) {
      let s0;
      if (r2 == r3) {
        s0 = 0;
      } else if (amount(r2) > amount(r3)) {
        s0 = 1;
      } else {
        s0 = -1;
      }
      return s0;
    });
    set(r0, ";VOZn", function f43(r2, r3) {
      let t1, s0, t2, t3;
      if (r2 != r3) {
        t1 = !call(read(clip, "96nT}"), ")otIJ", r2);
        s0 = t1;
        if (!t1) {
          s0 = !call(read(clip, "96nT}"), ")otIJ", r3);
        }
        if (s0) {
          return false;
        } else {
          t2 = get(r2, "f") == get(r3, "f");
          s0 = t2;
          if (t2) {
            t3 = get(r2, "o") == get(r3, "o");
            s0 = t3;
            if (t3) {
              s0 = get(r2, "f") != null;
            }
          }
          return s0;
        }
      } else {
        return true;
      }
    });
    set(r0, "+WZ;m", function f44(r2) {
      let r3, s0;
      r3 = typeOf(r2);
      s0 = r3 == "string";
      if (r3 != "string") {
        s0 = r3 == "object";
        if (r3 == "object") {
          s0 = !get(r2, "__enum__");
        }
        if (!s0) {
          s0 = r3 == "function";
          if (r3 == "function") {
            s0 = get(r2, "__name__") != null;
          }
        }
      }
      return s0;
    });
    set(r0, "7t4B (", function f45(r2, r3) {
      if (call(get(this, "hasOwnProperty"), "call", r2, r3) == true) {
        remove(r2, r3);
        return true;
      } else {
        return false;
      }
    });
    set(r0, "+QD*", function f46(r2) {
      let r3, r4, r5, r6;
      r3 = {};
      r4 = 0;
      r5 = call(read(clip, "96nT}"), "6cXX(", r2);
      while (amount(r4) < amount(get(r5, "length"))) {
        turn();
        r6 = get(r5, r4);
        r4 = +amount(r4) + 1;
        set(r3, r6, get(r2, r6));
      }
      return r3;
    });
    set(r0, "+okqK(", function f47(v7) {
      return function f48() {
        return callValue(v7, argumentsOf(arguments, f48));
      };
    });
    r0 = function f49(r2) {
      let s0, s2;
      s0 = this;
      if (amount(r2) < 0) {
        s2 = 0 - amount(r2);
      } else {
        s2 = r2;
      }
      set(s0, "}O,A", add(s2, 131));
    };
    set(read(clip, "9K"), "3xyY", r0);
    set(r0, "__name__", ["9K", "3xyY"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "03+6)", function f50() {
      let r2;
      r2 = create(get(read(clip, "9K"), "3xyY"), 0);
      set(r2, "}O,A", get(this, "}O,A"));
      return r2;
    });
    set(r1, "9n6", function f51() {
      let r0;
      r0 = amount(get(this, "}O,A")) * 16807 % 2147483647;
      set(this, "}O,A", r0);
      return r0 & 1073741823;
    });
    set(r1, "*s};", function f52() {
      let r0;
      r0 = amount(get(this, "}O,A")) * 16807 % 2147483647;
      set(this, "}O,A", r0);
      return (r0 & 1073741823) % 10007 / 10007;
    });
    set(r1, "random", function f53(r2) {
      let r0;
      r0 = amount(get(this, "}O,A")) * 16807 % 2147483647;
      set(this, "}O,A", r0);
      return (r0 & 1073741823) % amount(r2);
    });
    set(r1, "}O,A", null);
    r1 = create(read(clip, "Object"));
    write(clip, " D(1", r1);
    r2 = get(read(clip, "_global"), " D(1");
    t9 = namesOf(r2);
    s0 = t9;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t10 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t10, "3[4k{", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "filters");
    t11 = namesOf(r2);
    s0 = t11;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t12 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t12, "text", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "text");
    t13 = namesOf(r2);
    s0 = t13;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t14 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t14, "0000", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "geom");
    t15 = namesOf(r2);
    s0 = t15;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f54() {
    };
    write(clip, "*r", r0);
    set(r0, "__name__", ["*r"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "}-B2", function f55() {
      set(read(clip, "*r"), "{vD77", (amount(get(read(clip, "*r"), "=OA")) - amount(get(read(clip, "*r"), " s3gD")) * amount(get(read(clip, "*r"), "-Wa["))) * 0.5);
      set(read(clip, "*r"), "+D{t*", (amount(get(read(clip, "*r"), "*OA")) - amount(get(read(clip, "*r"), " s3gD")) * amount(get(read(clip, "*r"), "-Wa["))) * 0.5);
    });
    set(r0, " B00", function f56(r2) {
      return add(get(read(clip, "*r"), "{vD77"), amount(r2) * amount(get(read(clip, "*r"), "-Wa[")));
    });
    set(r0, "(B00", function f57(r2) {
      return add(get(read(clip, "*r"), "+D{t*"), amount(r2) * amount(get(read(clip, "*r"), "-Wa[")));
    });
    r0 = function f58(r3) {
      callSuper(f58, this, r3);
      set(this, "[b", 0);
      set(this, "]b", 0);
      set(this, ",DBRf", 10);
      set(this, "6x9p", 100);
    };
    set(get(read(clip, "9K"), "53kZ-("), ",v0X", r0);
    set(r0, "__name__", ["9K", "53kZ-(", ",v0X"]);
    set(r0, "__super__", get(get(read(clip, "9K"), "53kZ-("), "-0]rl"));
    extend(r0, get(get(read(clip, "9K"), "53kZ-("), "-0]rl"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "6x9p", null);
    set(r1, ",DBRf", null);
    set(r1, "849kV", null);
    set(r1, ")7", null);
    set(r1, "+{eA+", null);
    set(r1, "9T54", function f59() {
      callSuperMethod(f59, this, "9T54");
    });
    set(r1, "4vK_Q", function f60(r2) {
      set(this, "6x9p", r2);
      set(get(this, "-iB="), "_alpha", get(this, "6x9p"));
    });
    set(r1, ";)bt5", null);
    set(r1, "2VhU6", null);
    set(r1, "+7{{r", function f61(r2, r3, r4) {
      let r5, r6;
      if (r4 == null) {
        r4 = 1 / 0;
      }
      r5 = amount(get(r2, "((")) - amount(get(this, "(("));
      r6 = amount(get(r2, ")(")) - amount(get(this, ")("));
      set(this, "[b", add(get(this, "[b"), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r5) * amount(r3), r4)));
      set(this, "]b", add(get(this, "]b"), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r6) * amount(r3), r4)));
    });
    set(r1, "87vE7(", function f62() {
      let r3, t1, t2, r4, r5;
      if (get(this, ";)bt5") == null) {
        if (get(this, "(KpGn") != null) {
          set(this, "]b", add(get(this, "]b"), amount(get(this, "(KpGn")) * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
        }
        if (get(this, "+{eA+") != null) {
          r3 = call(read(clip, "Math"), "pow", get(this, "+{eA+"), get(get(read(clip, "9K"), "{-kxL"), "-V;B"));
          set(this, "[b", amount(get(this, "[b")) * amount(r3));
          set(this, "]b", amount(get(this, "]b")) * amount(r3));
        }
        set(this, "((", add(get(this, "(("), amount(get(this, "[b")) * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
        set(this, ")(", add(get(this, ")("), amount(get(this, "]b")) * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
        if (get(this, "6b") != null) {
          t1 = get(this, "-iB=");
          set(t1, "_rotation", add(get(t1, "_rotation"), amount(get(this, "6b")) * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
        }
        if (get(this, ")7") != null) {
          set(this, "6b", amount(get(this, "6b")) * amount(call(read(clip, "Math"), "pow", get(this, ")7"), get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
        }
        if (get(this, "+DO") != null) {
          t2 = get(this, "-iB=");
          set(t2, "_xscale", amount(get(t2, "_xscale")) * amount(call(read(clip, "Math"), "pow", get(this, "+DO"), get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
          set(get(this, "-iB="), "_yscale", get(get(this, "-iB="), "_xscale"));
        }
        if (get(this, "2VhU6") != null) {
          set(this, "2VhU6", amount(get(this, "2VhU6")) - amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
          if (amount(get(this, "2VhU6")) < amount(get(this, ",DBRf"))) {
            r3 = amount(get(this, "2VhU6")) / amount(get(this, ",DBRf"));
            r4 = get(this, "849kV");
            if (r4 != -1) {
              if (r4 == 0) {
                set(get(this, "-iB="), "_xscale", amount(r3) * amount(get(this, "5DZk5")));
                set(get(this, "-iB="), "_yscale", amount(r3) * amount(get(this, "5DZk5")));
              } else if (r4 == 1) {
                set(get(this, "-iB="), "_visible", amount(call(read(clip, "3Wt"), "9n6", get(this, "2VhU6"))) % 4 > 1);
              } else if (r4 == 2) {
                call(get(this, "-iB="), "play");
              } else if (r4 == 3) {
                set(get(this, "-iB="), "_yscale", amount(r3) * amount(get(this, "5DZk5")));
              } else if (r4 == 4) {
                r5 = (1 - amount(r3)) * 16;
                call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "-A=)", get(this, "-iB="), r5, 0);
                set(get(this, "-iB="), "_alpha", amount(r3) * amount(get(this, "6x9p")));
              } else if (r4 == 5) {
                set(get(this, "-iB="), "_xscale", amount(r3) * amount(get(this, "5DZk5")));
              } else {
                set(get(this, "-iB="), "_alpha", amount(r3) * amount(get(this, "6x9p")));
              }
            }
            if (!(amount(get(this, "2VhU6")) > 0)) {
              call(this, "9T54");
            }
          }
        }
        callSuperMethod(f62, this, "87vE7(");
      } else {
        set(this, ";)bt5", +amount(get(this, ";)bt5")) - 1);
        if (amount(get(this, ";)bt5")) < 0) {
          set(this, ";)bt5", null);
          set(get(this, "-iB="), "_visible", true);
          call(get(this, "-iB="), "play");
        }
        return undefined;
      }
    });
    set(r1, "6b", null);
    set(r1, "+DO", null);
    set(r1, "[b", null);
    set(r1, "]b", null);
    set(r1, "(KpGn", null);
    r0 = function f63(r3) {
      callSuper(f63, this, r3);
      set(this, "*(", 0);
      set(this, "{b", 0);
      set(this, "8k", 1);
      set(this, "]oH", 0);
      set(this, "5y1oD(", 1);
      call(get(get(read(clip, "44{N"), "(K"), " p[2,("), "push", get(this, "-iB="));
    };
    write(clip, "*DzW", r0);
    set(r0, "__name__", ["*DzW"]);
    set(r0, "__super__", get(get(read(clip, "9K"), "53kZ-("), ",v0X"));
    extend(r0, get(get(read(clip, "9K"), "53kZ-("), ",v0X"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "5y1oD(", null);
    set(r1, "2X*g,(", function f64() {
      let r0, t1, t2;
      set(this, "}SYp5", call(get(get(read(clip, "44{N"), "(K"), ")LJ"), "*=_p_", "mcShade", 0));
      r0 = amount(get(this, "]oH")) * 2;
      t1 = get(this, "}SYp5");
      set(get(this, "}SYp5"), "_yscale", r0);
      set(t1, "_xscale", r0);
      t2 = get(this, "}SYp5");
      set(t2, "_yscale", amount(get(t2, "_yscale")) * 0.75);
    });
    set(r1, "9T54", function f65() {
      call(get(get(read(clip, "44{N"), "(K"), " p[2,("), "remove", get(this, "-iB="));
      call(get(this, "}SYp5"), "removeMovieClip");
      callSuperMethod(f65, this, "9T54");
    });
    set(r1, "]oH", null);
    set(r1, "}SYp5", null);
    set(r1, "87vE7(", function f66() {
      let r3, r4, r0, t1;
      set(this, "{b", add(get(this, "{b"), amount(get(this, "8k")) * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      if (get(this, "+{eA+") != null) {
        set(this, "{b", amount(get(this, "{b")) * amount(call(read(clip, "Math"), "pow", get(this, "+{eA+"), get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      }
      set(this, "*(", add(get(this, "*("), amount(get(this, "{b")) * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      r3 = 1;
      if (get(this, "2VhU6") != null) {
        r3 = call(read(clip, "Math"), "min", amount(get(this, "2VhU6")) / amount(get(this, ",DBRf")), 1);
        if (amount(r3) < 1) {
          r0 = amount(get(this, "]oH")) * 2 * amount(r3);
          t1 = get(this, "}SYp5");
          set(get(this, "}SYp5"), "_yscale", r0);
          set(t1, "_xscale", r0);
        }
      }
      r4 = amount(get(this, "]oH")) * amount(r3);
      if (amount(get(this, "*(")) > 0 - amount(r4)) {
        set(this, "*(", 0 - amount(r4));
        set(this, "{b", amount(get(this, "{b")) * (0 - amount(get(this, "5y1oD("))));
      }
      callSuperMethod(f66, this, "87vE7(");
    });
    set(r1, "4u=dZ", function f67() {
      let t1;
      callSuperMethod(f67, this, "4u=dZ");
      set(get(this, "}SYp5"), "_x", get(get(this, "-iB="), "_x"));
      set(get(this, "}SYp5"), "_y", get(get(this, "-iB="), "_y"));
      t1 = get(this, "-iB=");
      set(t1, "_y", add(get(t1, "_y"), get(this, "*(")));
    });
    set(r1, "{b", null);
    set(r1, "*(", null);
    set(r1, "8k", null);
    r0 = function f68(r2, r3) {
      set(this, "9]A", r2);
      set(this, "2KA", r3);
    };
    write(clip, "-UHXC", r0);
    set(r0, "__name__", ["-UHXC"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1ll a", function f69() {
      return amount(get(this, "9]A")) < amount(get(this, "2KA"));
    });
    set(r1, "2KA", null);
    set(r1, "9]A", null);
    set(r1, "7Y-7", function f70() {
      let r0;
      r0 = get(this, "9]A");
      set(this, "9]A", +amount(r0) + 1);
      return r0;
    });
    r0 = function f71(r2, r3, r4) {
      call(get(get(read(clip, "44{N"), "(K"), "(6E_9"), "push", this);
      set(this, "((", r2);
      set(this, ")(", r3);
      set(this, "-iB=", call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcSheep", get(read(clip, "44{N"), "5Yvan")));
      call(get(get(read(clip, "44{N"), "(K"), " p[2,("), "push", get(this, "-iB="));
      set(this, "5,F", r4);
      call(this, "6f_Ry");
      set(this, ");-", 0);
    };
    write(clip, "5*eAL", r0);
    set(r0, "__name__", ["5*eAL"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "}ZK9h", function f72(r2) {
      let s0;
      s0 = r2 == 2;
      if (r2 != 2) {
        s0 = r2 == 3;
      }
      return s0;
    });
    set(r1, ");-", null);
    set(r1, "]DlZb", function f73() {
      let r2;
      if (call(this, "}ZK9h", get(this, ");-"))) {
        r2 = get(get(read(clip, "*r"), "*e["), get(this, ");-"));
        call(this, "(j;o7", add(get(this, "(("), get(r2, 0)), add(get(this, ")("), get(r2, 1)));
        call(get(get(this, "-iB="), "smc"), "gotoAndStop", add(get(this, ");-"), 1));
      }
    });
    set(r1, "}E*w1", function f74() {
      let t1, t2, t3, t4;
      call(get(get(this, "-iB="), "smc"), "gotoAndStop", "spawn");
      t1 = get(get(this, "-iB="), "smc");
      t2 = get(this, ")(");
      t3 = get(this, "((");
      t4 = callValue(read(clip, "]6=8H("), "*nSKP", get(read(clip, "44{N"), "(K"));
      set(t1, "_shake", callValue(function f75(v8, v9_6, v10_7) {
        return function f76() {
          return callValue(v8, v9_6, v10_7);
        };
      }, t4, t3, t2));
    });
    set(r1, " }Qw+", function f77() {
      call(get(get(this, "-iB="), "smc"), "gotoAndStop", add(9, get(this, ");-")));
    });
    set(r1, "6f_Ry", function f78() {
      let r2;
      r2 = call(get(read(clip, "44{N"), "(K"), "8Csj+", get(this, "(("), get(this, ")("));
      set(r2, " Sbp5", this);
      set(get(this, "-iB="), "_x", add(call(read(clip, "*r"), " B00", get(this, "((")), amount(get(read(clip, "*r"), "-Wa[")) * 0.5));
      set(get(this, "-iB="), "_y", add(call(read(clip, "*r"), "(B00", get(this, ")(")), amount(get(read(clip, "*r"), "-Wa[")) * 0.5));
      call(get(this, "-iB="), "gotoAndStop", add(get(this, "5,F"), 1));
      call(get(get(this, "-iB="), "smc"), "stop");
      call(get(get(get(this, "-iB="), "smc"), "smc"), "stop");
    });
    set(r1, "}SC6", function f79(r2) {
      let r3;
      set(this, ");-", r2);
      if (!call(this, "}ZK9h", r2)) {
        r3 = get(get(read(clip, "*r"), "*e["), r2);
        call(this, "(j;o7", add(get(this, "(("), get(r3, 0)), add(get(this, ")("), get(r3, 1)));
      }
      call(get(get(this, "-iB="), "smc"), "gotoAndStop", add(r2, 5));
    });
    set(r1, "5,F", null);
    set(r1, "--m8U", function f80() {
      let r2;
      r2 = call(get(read(clip, "44{N"), "(K"), "8Csj+", get(this, "(("), get(this, ")("));
      set(r2, " Sbp5", null);
    });
    set(r1, "-iB=", null);
    set(r1, "(j;o7", function f81(r2, r3) {
      call(this, "--m8U");
      set(this, "((", r2);
      set(this, ")(", r3);
      call(this, "6f_Ry");
    });
    set(r1, "((", null);
    set(r1, ")(", null);
    r0 = create(read(clip, "Object"));
    write(clip, ")fNkE", r0);
    set(r0, "__ename__", [")fNkE"]);
    set(r0, "__constructs__", ["1fsHM", "}E_]", "1+cdJ(", "-9l7M", "]lMII(", "[lR }", "4}]cH(", "[Xj;M", "=52Bs"]);
    t16 = ["-9l7M", 3];
    set(t16, "__enum__", r0);
    set(t16, "toString", read(clip, ")PVyX"));
    set(r0, "-9l7M", t16);
    set(r0, "4}]cH(", function f82(r2) {
      let t1;
      t1 = ["4}]cH(", 6, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "[Xj;M", function f83(r2) {
      let t1;
      t1 = ["[Xj;M", 7, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    t17 = ["1+cdJ(", 2];
    set(t17, "__enum__", r0);
    set(t17, "toString", read(clip, ")PVyX"));
    set(r0, "1+cdJ(", t17);
    t18 = ["[lR }", 5];
    set(t18, "__enum__", r0);
    set(t18, "toString", read(clip, ")PVyX"));
    set(r0, "[lR }", t18);
    t19 = ["}E_]", 1];
    set(t19, "__enum__", r0);
    set(t19, "toString", read(clip, ")PVyX"));
    set(r0, "}E_]", t19);
    t20 = ["1fsHM", 0];
    set(t20, "__enum__", r0);
    set(t20, "toString", read(clip, ")PVyX"));
    set(r0, "1fsHM", t20);
    t21 = ["]lMII(", 4];
    set(t21, "__enum__", r0);
    set(t21, "toString", read(clip, ")PVyX"));
    set(r0, "]lMII(", t21);
    t22 = ["=52Bs", 8];
    set(t22, "__enum__", r0);
    set(t22, "toString", read(clip, ")PVyX"));
    set(r0, "=52Bs", t22);
    r0 = function f84() {
    };
    write(clip, "]RN]", r0);
    set(r0, "__name__", ["]RN]"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "++,6L(", function f85(r2) {
      if (get(r2, "__enum__") == null) {
        return get(r2, "__class__");
      } else {
        return null;
      }
    });
    set(r0, "}SH}_", function f86(r2) {
      return get(r2, "__enum__");
    });
    set(r0, "[Zeb+(", function f87(r2) {
      return get(r2, "__super__");
    });
    set(r0, "6ocfS", function f88(r2) {
      let r3;
      if (r2 != null) {
        r3 = get(r2, "__name__");
        return call(r3, "join", ".");
      } else {
        return null;
      }
    });
    set(r0, "5T}-0", function f89(r2) {
      let r3;
      r3 = get(r2, "__ename__");
      return call(r3, "join", ".");
    });
    set(r0, "*GzG8", function f90(r2) {
      let r3, s0;
      r3 = read(clip, r2);
      s0 = r3 == null;
      if (r3 != null) {
        s0 = get(r3, "__name__") == null;
      }
      if (s0) {
        return null;
      } else {
        return r3;
      }
    });
    set(r0, "9h6 t", function f91(r2) {
      let r3, s0;
      r3 = read(clip, r2);
      s0 = r3 == null;
      if (r3 != null) {
        s0 = get(r3, "__ename__") == null;
      }
      if (s0) {
        return null;
      } else {
        return r3;
      }
    });
    set(r0, " }ng5(", function f92(r2, r3) {
      let r4;
      if (r2 != read(clip, "Array")) {
        r4 = { "__constructor__": r2, "__proto__": get(r2, "prototype") };
        call(r2, "apply", r4, r3);
        return r4;
      } else {
        return create(read(clip, "Array"));
      }
    });
    set(r0, "9wMk-", function f93(r2) {
      let r3;
      if (r2 != read(clip, "Array")) {
        r3 = create(get(read(clip, "_global"), "Object"));
        set(r3, "__proto__", get(r2, "prototype"));
        return r3;
      } else {
        return create(read(clip, "Array"));
      }
    });
    set(r0, "63{I8(", function f94(r2, r3, r4) {
      let r5, s0;
      r5 = get(r2, r3);
      if (r5 != null) {
        if (call(read(clip, "96nT}"), ")otIJ", r5)) {
          if (r4 != null) {
            return call(r5, "apply", r2, r4);
          } else {
            throw "Constructor " + toText(r3) + " need parameters";
          }
        } else {
          s0 = r4 != null;
          if (r4 != null) {
            s0 = get(r4, "length") != 0;
          }
          if (s0) {
            throw "Constructor " + toText(r3) + " does not need parameters";
          } else {
            return r5;
          }
        }
      } else {
        throw "No such constructor " + toText(r3);
      }
    });
    set(r0, "0UBUS", function f95(r2) {
      let r3, r4, r5, r6;
      r3 = call(read(clip, "96nT}"), "6cXX(", get(r2, "prototype"));
      r2 = get(r2, "__super__");
      while (r2 != null) {
        turn();
        r4 = 0;
        r5 = call(read(clip, "96nT}"), "6cXX(", get(r2, "prototype"));
        while (amount(r4) < amount(get(r5, "length"))) {
          turn();
          r6 = get(r5, r4);
          r4 = +amount(r4) + 1;
          call(r3, "remove", r6);
          call(r3, "push", r6);
        }
        r2 = get(r2, "__super__");
      }
      call(r3, "remove", "__class__");
      return r3;
    });
    set(r0, "1lns}", function f96(r2) {
      let r3;
      r3 = call(read(clip, "96nT}"), "6cXX(", r2);
      call(r3, "remove", "__name__");
      call(r3, "remove", "__interfaces__");
      call(r3, "remove", "__super__");
      return r3;
    });
    set(r0, "9}mjJ(", function f97(r2) {
      return get(r2, "__constructs__");
    });
    set(r0, "]*4Go", function f98(r2) {
      let r3, r4, r5;
      r3 = typeOf(r2);
      if (r3 == "null") {
        return get(read(clip, ")fNkE"), "1fsHM");
      } else if (r3 == "boolean") {
        return get(read(clip, ")fNkE"), "-9l7M");
      } else if (r3 == "string") {
        return call(read(clip, ")fNkE"), "4}]cH(", read(clip, "String"));
      } else if (r3 == "number") {
        if (call(read(clip, "Math"), "ceil", r2) != amount(r2) % 2147483648) {
          return get(read(clip, ")fNkE"), "1+cdJ(");
        } else {
          return get(read(clip, ")fNkE"), "}E_]");
        }
      } else if (r3 == "object") {
        r4 = get(r2, "__enum__");
        if (r4 == null) {
          r5 = get(r2, "__class__");
          if (r5 == null) {
            return get(read(clip, ")fNkE"), "]lMII(");
          } else {
            return call(read(clip, ")fNkE"), "4}]cH(", r5);
          }
        } else {
          return call(read(clip, ")fNkE"), "[Xj;M", r4);
        }
      } else if (r3 == "function") {
        if (get(r2, "__name__") == null) {
          return get(read(clip, ")fNkE"), "[lR }");
        } else {
          return get(read(clip, ")fNkE"), "]lMII(");
        }
      } else if (r3 == "undefined") {
        return get(read(clip, ")fNkE"), "1fsHM");
      } else {
        return get(read(clip, ")fNkE"), "=52Bs");
      }
    });
    set(r0, ";m,6N", function f99(r2, r3) {
      let r4, r5, t1, s0, r0, r6;
      if (r2 != r3) {
        if (get(r2, 0) == get(r3, 0)) {
          r4 = 2;
          r5 = get(r2, "length");
          while (amount(r4) < amount(r5)) {
            turn();
            r0 = r4;
            r4 = +amount(r0) + 1;
            r6 = r0;
            if (!call(read(clip, "]RN]"), ";m,6N", get(r2, r6), get(r3, r6))) {
              return false;
            }
          }
          r4 = get(r2, "__enum__");
          t1 = r4 != get(r3, "__enum__");
          s0 = t1;
          if (!t1) {
            s0 = r4 == null;
          }
          if (s0) {
            return false;
          } else {
            return true;
          }
        } else {
          return false;
        }
      } else {
        return true;
      }
    });
    set(r0, "(NZS)", function f100(r2) {
      return get(r2, 0);
    });
    set(r0, "4-N85(", function f101(r2) {
      return call(r2, "+wgt5", 2);
    });
    set(r0, "3;KGG(", function f102(r2) {
      return get(r2, 1);
    });
    r0 = function f103() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "1v", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "1v"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "*nJ9-", function f104(r2) {
      return get(r2, 1);
    });
    set(r0, "6Y3", function f105(r2, r3, r4) {
      let t1, t2;
      t1 = get(call(read(clip, "]RN]"), "9}mjJ(", r2), r3);
      t2 = read(clip, "]RN]");
      return call(t2, "63{I8(", r2, t1, r4);
    });
    r0 = function f106() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "73m", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "73m"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "2K", function f107(r2, r3, r4) {
      let t1, t2;
      t1 = call(read(clip, "Math"), "max", r2, r3);
      t2 = read(clip, "Math");
      return call(t2, "min", t1, r4);
    });
    set(r0, ")GiA", function f108(r2, r3) {
      let s0;
      s0 = r3 == 0;
      if (r3 != 0) {
        s0 = r3 == null;
        if (r3 != null) {
          s0 = r2 == null;
        }
      }
      if (s0) {
        return null;
      } else {
        while (!(amount(r2) < amount(r3))) {
          turn();
          r2 = amount(r2) - amount(r3);
        }
        while (amount(r2) < 0) {
          turn();
          r2 = add(r2, r3);
        }
        return r2;
      }
    });
    set(r0, "0Yj1", function f109(r2, r3) {
      let s0;
      s0 = r3 == 0;
      if (r3 != 0) {
        s0 = r3 == null;
        if (r3 != null) {
          s0 = r2 == null;
        }
      }
      if (s0) {
        return null;
      } else {
        while (amount(r2) > amount(r3)) {
          turn();
          r2 = amount(r2) - amount(r3) * 2;
        }
        while (amount(r2) < 0 - amount(r3)) {
          turn();
          r2 = add(r2, amount(r3) * 2);
        }
        return r2;
      }
    });
    set(r0, "=7I", function f110(r2, r3) {
      let t1, t2, t3, t4;
      t1 = call(read(clip, "Math"), "random");
      t2 = read(clip, "Math");
      t3 = amount(call(t2, "pow", t1, r3)) * amount(r2);
      t4 = read(clip, "3Wt");
      return call(t4, "9n6", t3);
    });
    r0 = function f111() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "75+O", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "75+O"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "}1A{_", function f112(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "sqrt", amount(r4) * amount(r4) + amount(r5) * amount(r5));
    });
    set(r0, ")153L", function f113(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "atan2", r5, r4);
    });
    set(r0, "=0rPi", function f114(r2, r3) {
      let r4, r5, r6, r7, r8, r9, s0, r0;
      r4 = null;
      r5 = 0;
      r6 = get(r2, "_x");
      r7 = get(r2, "_y");
      while (true) {
        turn();
        r4 = get(r2, "_parent");
        if (get(r4, "_rotation") != 0) {
          r8 = call(read(clip, "Math"), "sqrt", amount(r6) * amount(r6) + amount(r7) * amount(r7));
          r9 = call(read(clip, "Math"), "atan2", r7, r6);
          r9 = add(r9, amount(get(r4, "_rotation")) * 0.0174);
          r6 = amount(call(read(clip, "Math"), "cos", r9)) * amount(r8);
          r7 = amount(call(read(clip, "Math"), "sin", r9)) * amount(r8);
        }
        r6 = amount(r6) * (amount(get(r4, "_xscale")) * 0.01);
        r7 = amount(r7) * (amount(get(r4, "_yscale")) * 0.01);
        r6 = add(r6, get(r4, "_x"));
        r7 = add(r7, get(r4, "_y"));
        s0 = r4 == r3;
        if (r4 != r3) {
          s0 = r4 == get(get(read(clip, "[8X6+"), "1ni"), "_root");
        }
        if (s0) {
          return { "((": r6, ")(": r7 };
        } else {
          r2 = r4;
          r0 = r5;
          r5 = +amount(r0) + 1;
          if (amount(r0) > 20) {
            call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "GET PARENT COORD ERROR", { "fileName": "Lib.hx", "lineNumber": 81, "className": "mt.bumdum.Geom", "methodName": "getParentCoord" });
            break;
          }
        }
      }
      return null;
    });
    r0 = function f115() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "0[Y", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "0[Y"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "{SXC{", function f116(r2) {
      return { "=": r2 >> 16, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "4bfMH(", function f117(r2) {
      return get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, "2ya 0(", function f118(r2) {
      return { "(": r2 >>> 24, "=": r2 >> 16 & 255, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "{mMU7(", function f119(r2) {
      return get(r2, "(") << 24 | get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, ";CYOh", function f120(r2, r3, r4, r5) {
      let r6, r7, r8, r9, r10;
      if (r5 == null) {
        r5 = 0;
      }
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r4);
      r7 = create(get(read(clip, "[8X6+"), "Color"), r2);
      r8 = amount(r3) / 100;
      r9 = { "_": null };
      r10 = call(read(clip, "3Wt"), "9n6", 100 - amount(r3));
      set(r9, "ra", r10);
      set(r9, "ga", r10);
      set(r9, "ba", r10);
      set(r9, "aa", 100);
      set(r9, "rb", call(read(clip, "3Wt"), "9n6", add(amount(r8) * amount(get(r6, "=")), r5)));
      set(r9, "gb", call(read(clip, "3Wt"), "9n6", add(amount(r8) * amount(get(r6, "0")), r5)));
      set(r9, "bb", call(read(clip, "3Wt"), "9n6", add(amount(r8) * amount(get(r6, ")")), r5)));
      set(r9, "ab", 0);
      call(r7, "setTransform", r9);
    });
    set(r0, "(H5 S", function f121(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = -255;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r3);
      r6 = create(get(read(clip, "[8X6+"), "Color"), r2);
      r7 = { "_": null };
      set(r7, "ra", 100);
      set(r7, "ga", 100);
      set(r7, "ba", 100);
      set(r7, "aa", 100);
      set(r7, "rb", call(read(clip, "3Wt"), "9n6", add(get(r5, "="), r4)));
      set(r7, "gb", call(read(clip, "3Wt"), "9n6", add(get(r5, "0"), r4)));
      set(r7, "bb", call(read(clip, "3Wt"), "9n6", add(get(r5, ")"), r4)));
      set(r7, "ab", 0);
      call(r6, "setTransform", r7);
    });
    set(r0, "+Dqv=(", function f122(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r7);
    });
    set(r0, "}*Hki", function f123(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))), "(": call(read(clip, "3Wt"), "9n6", amount(get(r5, "(")) * amount(r4) + amount(get(r6, "(")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r7);
    });
    set(r0, "82z7S", function f124(r2) {
      let r3, r4, r5, r6, r0, r7, r8, r9, t1, t2;
      if (r2 == null) {
        r2 = call(read(clip, "Math"), "random");
      }
      r3 = 3;
      r4 = [0, 0, 0];
      r5 = 1 / amount(r3) * 2;
      r6 = 0;
      while (amount(r6) < amount(r3)) {
        turn();
        r0 = r6;
        r6 = +amount(r0) + 1;
        r7 = r0;
        r8 = add(r5, amount(r7) * 2 * amount(r5));
        r9 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r8) - amount(r2), 0.5);
        t1 = 1.5 - amount(call(read(clip, "Math"), "abs", r9)) * 3;
        t2 = read(clip, "Math");
        set(r4, r7, call(t2, "min", t1, 1));
      }
      return { "=": call(read(clip, "3Wt"), "9n6", amount(get(r4, 0)) * 255), "0": call(read(clip, "3Wt"), "9n6", amount(get(r4, 1)) * 255), ")": call(read(clip, "3Wt"), "9n6", amount(get(r4, 2)) * 255) };
    });
    set(r0, ",JBe0", function f125(r2, r3) {
      let r4, t1, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12;
      r4 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
      t1 = add(get(r4, "="), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r3));
      t2 = get(get(read(clip, "9K"), "53kZ-("), "73m");
      t3 = call(t2, "2K", 0, t1, 255);
      t4 = read(clip, "3Wt");
      set(r4, "=", call(t4, "9n6", t3));
      t5 = add(get(r4, "0"), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r3));
      t6 = get(get(read(clip, "9K"), "53kZ-("), "73m");
      t7 = call(t6, "2K", 0, t5, 255);
      t8 = read(clip, "3Wt");
      set(r4, "0", call(t8, "9n6", t7));
      t9 = add(get(r4, ")"), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r3));
      t10 = get(get(read(clip, "9K"), "53kZ-("), "73m");
      t11 = call(t10, "2K", 0, t9, 255);
      t12 = read(clip, "3Wt");
      set(r4, ")", call(t12, "9n6", t11));
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r4);
    });
    set(r0, "[YZ3L", function f126(r2) {
      return "#" + toText(call(read(clip, "4rH6a"), "[+5", r2));
    });
    r0 = function f127() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "(Xt", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "(Xt"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(B+[0", function f128(r2, r3, r4) {
      return call(call(r2, "split", r3), "join", r4);
    });
    r0 = function f129() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "+43N", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "+43N"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "1U;0", function f130(r2, r3, r4, r5, r6) {
      let r7, r8;
      if (r3 == null) {
        r3 = 2;
      }
      if (r4 == null) {
        r4 = 10;
      }
      if (r5 == null) {
        r5 = 0;
      }
      if (r6 == null) {
        r6 = false;
      }
      r7 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "GlowFilter"));
      set(r7, "blurX", r3);
      set(r7, "blurY", r3);
      set(r7, "strength", r4);
      set(r7, "color", r5);
      set(r7, "inner", r6);
      r8 = get(r2, "filters");
      call(r8, "push", r7);
      set(r2, "filters", r8);
    });
    set(r0, "-A=)", function f131(r2, r3, r4) {
      let r5, r6;
      if (r3 == null) {
        r3 = 0;
      }
      if (r4 == null) {
        r4 = 0;
      }
      r5 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "BlurFilter"));
      set(r5, "blurX", r3);
      set(r5, "blurY", r4);
      r6 = get(r2, "filters");
      call(r6, "push", r5);
      set(r2, "filters", r6);
    });
    set(r0, "=4H0", function f132(r2, r3, r4, r5, r6) {
      let r7, r8, r9, r10, r0, r11;
      if (r3 == null) {
        r3 = 1;
      }
      if (r4 == null) {
        r4 = 0;
      }
      if (r5 == null) {
        r5 = { "=": 0, "0": 0, ")": 0 };
      }
      r7 = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
      if (r6 == null) {
        r8 = 0.25;
        r9 = 0.15;
        r10 = 0.6;
        r6 = [r8, r9, r10, 0, add(get(r5, "="), r4), r8, r9, r10, 0, add(get(r5, "0"), r4), r8, r9, r10, 0, add(get(r5, ")"), r4), 0, 0, 0, 1, 0];
      }
      r8 = [];
      r9 = 0;
      r10 = get(r7, "length");
      while (amount(r9) < amount(r10)) {
        turn();
        r0 = r9;
        r9 = +amount(r0) + 1;
        r11 = r0;
        set(r8, r11, amount(get(r7, r11)) * (1 - amount(r3)) + amount(get(r6, r11)) * amount(r3));
      }
      r9 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "ColorMatrixFilter"));
      set(r9, "matrix", r8);
      r10 = get(r2, "filters");
      call(r10, "push", r9);
      set(r2, "filters", r10);
    });
    r0 = function f133(r2, r3, r4, r5) {
      set(this, "+Y", r2);
      set(this, ",Y", r3);
      set(this, "*5", r4);
      set(this, "+5", r5);
    };
    set(get(read(clip, "9K"), "53kZ-("), "*]Z2M", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "*]Z2M"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*5", null);
    set(r1, "+5", null);
    set(r1, "*QP3L", function f134(r2) {
      return { "((": amount(get(this, "+Y")) * (1 - amount(r2)) + amount(get(this, "*5")) * amount(r2), ")(": amount(get(this, ",Y")) * (1 - amount(r2)) + amount(get(this, "+5")) * amount(r2) };
    });
    set(r1, "+Y", null);
    set(r1, ",Y", null);
    r0 = function f135(r3, r4, r5, r6, r7, r8) {
      let t1, t2;
      if (r4 == null) {
        r4 = 100;
      }
      if (r5 == null) {
        r5 = 100;
      }
      if (r6 == null) {
        r6 = true;
      }
      if (r7 == null) {
        r7 = 0;
      }
      if (r8 == null) {
        r8 = 1;
      }
      set(this, ",R", r8);
      t1 = call(read(clip, "3Wt"), "9n6", amount(r5) * amount(get(this, ",R")));
      t2 = call(read(clip, "3Wt"), "9n6", amount(r4) * amount(get(this, ",R")));
      callSuper(f135, this, t2, t1, r6, r7);
      set(this, "-iB=", r3);
      call(get(this, "-iB="), "attachBitmap", this, 0);
      set(get(this, "-iB="), "_xscale", 100 / amount(get(this, ",R")));
      set(get(this, "-iB="), "_yscale", 100 / amount(get(this, ",R")));
    };
    set(get(read(clip, "9K"), "53kZ-("), "}*X", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "}*X"]);
    set(r0, "__super__", get(get(read(clip, "[8X6+"), "}ZF-m"), "BitmapData"));
    extend(r0, get(get(read(clip, "[8X6+"), "}ZF-m"), "BitmapData"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "+Hp()", null);
    set(r1, "7DDwp", function f136(r2, r3, r4, r5) {
      let r6, r7;
      if (r3 == null) {
        r3 = 0;
      }
      if (r4 == null) {
        r4 = 0;
      }
      r6 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"));
      call(r6, "scale", amount(get(r2, "_xscale")) / 100 * amount(get(this, ",R")), amount(get(r2, "_yscale")) / 100 * amount(get(this, ",R")));
      call(r6, "rotate", amount(get(r2, "_rotation")) * 0.0174);
      call(r6, "translate", add(amount(get(r2, "_x")) * amount(get(this, ",R")), r3), add(amount(get(r2, "_y")) * amount(get(this, ",R")), r4));
      if (r5 == null) {
        r5 = create(get(get(read(clip, "[8X6+"), "0000"), "ColorTransform"), 1, 1, 1, 1, 0, 0, 0, -255 + amount(get(r2, "_alpha")) * 2.55);
      }
      r7 = get(r2, "blendMode");
      call(this, "draw", r2, r6, r5, r7, null, false);
    });
    set(r1, "{)H0", function f137(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10, r11, t1, t2, r0, r12;
      call(this, "-{rzg");
      r4 = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
      r5 = 0.4;
      r6 = 0.5;
      r7 = 0.1;
      if (r3 == null) {
        r3 = 30;
      }
      r8 = [r5, r6, r7, 0, r3, r5, r6, r7, 0, r3, r5, r6, r7, 0, r3, 0, 0, 0, 1, 0];
      r9 = [];
      r10 = 0;
      r11 = get(r4, "length");
      while (amount(r10) < amount(r11)) {
        turn();
        r0 = r10;
        r10 = +amount(r0) + 1;
        r12 = r0;
        call(r9, "push", amount(get(r4, r12)) * (1 - amount(r2)) + amount(get(r8, r12)) * amount(r2));
      }
      r10 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "ColorMatrixFilter"));
      set(r10, "matrix", r9);
      t1 = create(get(get(read(clip, "[8X6+"), "0000"), "Point"), 0, 0);
      t2 = get(this, "rectangle");
      call(this, "applyFilter", this, t2, t1, r10);
    });
    set(r1, "-{rzg", function f138() {
      if (get(this, "+Hp()") == null) {
        set(this, "+Hp()", call(this, "clone"));
      }
    });
    set(r1, "9T54", function f139() {
      call(this, "dispose");
      if (get(this, "+Hp()") != null) {
        call(get(this, "+Hp()"), "dispose");
      }
      call(get(this, "-iB="), "removeMovieClip");
    });
    set(r1, ",R", null);
    set(r1, "3+YQ}", function f140() {
      let t1, t2;
      t1 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"));
      t2 = get(this, "+Hp()");
      call(this, "draw", t2, t1);
    });
    set(r1, "-iB=", null);
    set(r1, "(j;o7", function f141(r2, r3) {
      set(get(this, "-iB="), "_x", r2);
      set(get(this, "-iB="), "_y", r3);
    });
    r0 = function f142(r3, r4, r5, r6) {
      let r7;
      callSuper(f142, this, r3, r4, r5, true, 0, r6);
      call(get(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), " ]55"), "push", this);
      set(this, "3[4k{", []);
      set(this, ",DBRf", 10);
      if (get(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), "(,JNq")) {
        r7 = 2;
        call(this, "fillRect", get(this, "rectangle"), -65536);
        call(this, "fillRect", create(get(get(read(clip, "[8X6+"), "0000"), "Rectangle"), r7, r7, amount(r4) - 2 * amount(r7), amount(r5) - 2 * amount(r7)), 0);
      }
    };
    set(get(read(clip, "9K"), "53kZ-("), "-wDX[", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "-wDX["]);
    set(r0, "__super__", get(get(read(clip, "9K"), "53kZ-("), "}*X"));
    extend(r0, get(get(read(clip, "9K"), "53kZ-("), "}*X"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, ";EWdZ", function f143() {
      let r2, r3, r4;
      r2 = 0;
      r3 = get(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), " ]55");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        call(r4, "87vE7(");
      }
    });
    set(r1, "50", null);
    set(r1, ",DBRf", null);
    set(r1, "3[4k{", null);
    set(r1, "9T54", function f144() {
      call(get(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), " ]55"), "remove", this);
      call(this, "dispose");
    });
    set(r1, "2VhU6", null);
    set(r1, "87vE7(", function f145() {
      let r2, r3, r4, t1, t2;
      if (get(this, "50") != null) {
        call(this, "colorTransform", get(this, "rectangle"), get(this, "50"));
      }
      r2 = 0;
      r3 = get(this, "3[4k{");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        t1 = create(get(get(read(clip, "[8X6+"), "0000"), "Point"), 0, 0);
        t2 = get(this, "rectangle");
        call(this, "applyFilter", this, t2, t1, r4);
      }
      if (get(this, "2VhU6") != null) {
        set(this, "2VhU6", amount(get(this, "2VhU6")) - amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
        if (amount(get(this, "2VhU6")) < amount(get(this, ",DBRf"))) {
          r2 = amount(get(this, "2VhU6")) / amount(get(this, ",DBRf"));
          set(get(this, "-iB="), "_alpha", amount(r2) * 100);
          if (!(amount(get(this, "2VhU6")) > 0)) {
            call(this, "9T54");
          }
        }
      }
      if (get(get(this, "-iB="), "_visible") == null) {
        call(this, "9T54");
      }
    });
    r0 = create(read(clip, "Object"));
    write(clip, "[Zk", r0);
    set(r0, "__ename__", ["[Zk"]);
    set(r0, "__constructs__", ["-5;Q", "4g[IL", "-Y=U"]);
    set(r0, "-5;Q", function f146(r2) {
      let t1;
      t1 = ["-5;Q", 0, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "-Y=U", function f147(r2, r3, r4) {
      let t1;
      t1 = ["-Y=U", 2, r2, r3, r4];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "4g[IL", function f148(r2, r3) {
      let t1;
      t1 = ["4g[IL", 1, r2, r3];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    r0 = create(read(clip, "Object"));
    write(clip, ")qF[", r0);
    set(r0, "__ename__", [")qF["]);
    set(r0, "__constructs__", ["756X", ",=ya", "7hE4p", ";31a", ";IL3{"]);
    t23 = [";IL3{", 4];
    set(t23, "__enum__", r0);
    set(t23, "toString", read(clip, ")PVyX"));
    set(r0, ";IL3{", t23);
    t24 = ["756X", 0];
    set(t24, "__enum__", r0);
    set(t24, "toString", read(clip, ")PVyX"));
    set(r0, "756X", t24);
    t25 = ["7hE4p", 2];
    set(t25, "__enum__", r0);
    set(t25, "toString", read(clip, ")PVyX"));
    set(r0, "7hE4p", t25);
    t26 = [";31a", 3];
    set(t26, "__enum__", r0);
    set(t26, "toString", read(clip, ")PVyX"));
    set(r0, ";31a", t26);
    t27 = [",=ya", 1];
    set(t27, "__enum__", r0);
    set(t27, "toString", read(clip, ")PVyX"));
    set(r0, ",=ya", t27);
    r0 = function f149(r2) {
      call(read(clip, "*r"), "}-B2");
      call(get(read(clip, " D(1"), "]{i"), "(H5 S", 16777215);
      set(read(clip, "44{N"), "(K", this);
      set(this, "-iB=", r2);
      set(this, "32", create(get(read(clip, "9K"), "+7U K"), r2));
      set(this, ";+", call(get(this, "32"), "*=_p_", "mcBg", get(read(clip, "44{N"), "4MvcB")));
      set(this, " p[2,(", []);
      call(read(clip, "}-VbH"), "5nwDR", false);
    };
    write(clip, "44{N", r0);
    set(r0, "__name__", ["44{N"]);
    set(r0, "__interfaces__", [read(clip, "7Pm20(")]);
    implement(r0, read(clip, "7Pm20("));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(K", null);
    set(r1, ";+", null);
    set(r1, "2h+", null);
    set(r1, "7h0]D", function f150(r2) {
      call(this, "[IUrE", r2);
      call(this, "2a[b;(");
      if (get(r2, " Sbp5") == get(this, " Sbp5")) {
        set(this, " Sbp5", null);
        call(this, "{+Sn=");
      } else {
        call(this, "56(qz", r2);
      }
    });
    set(r1, "}2D*", null);
    set(r1, "79-", function f151(r2, r3) {
      let r4;
      r4 = call(this, "8Csj+", r2, r3);
      set(r4, "{+01", 0);
      call(r4, "gotoAndStop", amount(add(1, get(read(clip, "*r"), "1eij4("))) - amount(get(r4, "{+01")));
    });
    set(r1, "32", null);
    set(r1, "5R0", function f152(r2) {
      let t1, t2, r3;
      if (amount(get(r2, "{+01")) > 0) {
        set(r2, "{+01", +amount(get(r2, "{+01")) - 1);
        call(r2, "gotoAndStop", amount(add(1, get(read(clip, "*r"), "1eij4("))) - amount(get(r2, "{+01")));
        if (get(this, "5,F") == get(get(r2, " Sbp5"), "5,F")) {
          set(this, "*Y57u", +amount(get(this, "*Y57u")) + 1);
        } else {
          set(this, "(V8AO", +amount(get(this, "(V8AO")) + 1);
        }
        call(this, ",U30w");
        call(get(r2, " Sbp5"), " }Qw+");
        t1 = call(get(this, "32"), "*=_p_", "fxScore", get(read(clip, "44{N"), "5;OW;"));
        t2 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
        r3 = create(t2, t1);
        set(r3, "((", get(get(get(r2, " Sbp5"), "-iB="), "_x"));
        set(r3, ")(", amount(get(get(get(r2, " Sbp5"), "-iB="), "_y")) - amount(get(read(clip, "*r"), "-Wa[")) * 0.5);
        set(r3, "]b", 0 - 0.25);
        set(r3, "2VhU6", 40);
        set(get(r3, "-iB="), "_value", "+" + toText(1));
      }
    });
    set(r1, " p[2,(", null);
    set(r1, "7qt}R", null);
    set(r1, "8hQ*C", null);
    set(r1, "30hL-(", null);
    set(r1, "8)yt", null);
    set(r1, "8Oqc2(", null);
    set(r1, "*nSKP", function f153(r2, r3) {
      let r4, r5, r6, r7, r8, r0, r9, t1, t2, r10, r11, r12, r13, r14, r15;
      r4 = call(read(clip, "*r"), " B00", add(r2, 0.5));
      r5 = call(read(clip, "*r"), "(B00", add(r3, 0.5));
      set(get(this, "-iB="), "_y", 70);
      r6 = 32;
      r7 = 3;
      r8 = 0;
      while (amount(r8) < amount(r6)) {
        turn();
        r0 = r8;
        r8 = +amount(r0) + 1;
        r9 = r0;
        r10 = amount(r9) / amount(r6) * 6.28;
        r11 = 0.5 + amount(call(read(clip, "Math"), "random")) * 2;
        r12 = amount(call(read(clip, "Math"), "cos", r10)) * amount(r11);
        r13 = amount(call(read(clip, "Math"), "sin", r10)) * amount(r11);
        r14 = 0 - (4 + amount(call(read(clip, "Math"), "random")) * 10);
        r15 = create(read(clip, "*DzW"), call(get(this, "32"), "*=_p_", "partDirt", get(read(clip, "44{N"), "5Yvan")));
        set(r15, "((", add(r4, amount(r12) * amount(r7)));
        set(r15, ")(", add(r5, amount(r13) * amount(r7)));
        set(r15, "*(", amount(r14) * amount(r7));
        set(r15, "[b", amount(r12) - amount(call(read(clip, "Math"), "random")) * 4);
        set(r15, "]b", r13);
        set(r15, "{b", r14);
        set(r15, "8k", 0.5 + amount(call(read(clip, "Math"), "random")) * 0.5);
        set(r15, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 60);
        set(r15, "5y1oD(", 0.6);
        set(r15, "]oH", 4);
        call(r15, "2X*g,(");
        call(r15, "4u=dZ");
        set(r15, "849kV", 0);
        set(r15, "+{eA+", 0.95);
        call(r15, "3BjX_", 50 + amount(call(read(clip, "Math"), "random")) * 100);
      }
      r8 = 0;
      while (amount(r8) < 6) {
        turn();
        r0 = r8;
        r8 = +amount(r0) + 1;
        r9 = r0;
        t1 = call(get(this, "32"), "*=_p_", "mcDust", get(read(clip, "44{N"), "5;OW;"));
        t2 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
        r10 = create(t2, t1);
        set(r10, "((", add(r4, (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 20));
        set(r10, ")(", r5);
        set(r10, "(KpGn", 0 - (0.05 + amount(call(read(clip, "Math"), "random")) * 0.3));
        set(r10, "6b", (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 18);
        set(get(r10, "-iB="), "_rotation", amount(call(read(clip, "Math"), "random")) * 360);
        set(r10, ")7", 0.95);
        set(r10, "+{eA+", 0.92);
        set(r10, "[b", (0 - amount(call(read(clip, "Math"), "random"))) * 14);
        call(r10, "4u=dZ");
        set(r10, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 20);
      }
      call(this, "79-", r2, r3);
    });
    set(r1, "8Csj+", function f154(r2, r3) {
      let s0, t1;
      s0 = amount(r2) < 0;
      if (!(amount(r2) < 0)) {
        t1 = !(amount(r2) < amount(get(read(clip, "*r"), " s3gD")));
        s0 = t1;
        if (!t1) {
          s0 = amount(r3) < 0;
          if (!(amount(r3) < 0)) {
            s0 = !(amount(r3) < amount(get(read(clip, "*r"), " s3gD")));
          }
        }
      }
      if (s0) {
        return null;
      } else {
        return get(get(this, ";poRH("), add(amount(r2) * amount(get(read(clip, "*r"), " s3gD")), r3));
      }
    });
    set(r1, " jjm+", null);
    set(r1, "*hl,N", null);
    set(r1, " 2pnG(", function f155(r2) {
      call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", r2, 0, 30);
    });
    set(r1, "[IUrE", function f156(r2) {
      call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(get(r2, " Sbp5"), "-iB="), 0, 0);
      set(get(get(r2, " Sbp5"), "-iB="), "filters", []);
    });
    set(r1, "67Y26", function f157(r2) {
      call(get(this, " jjm+"), "removeMovieClip");
      call(get(this, "*hl,N"), "removeMovieClip");
    });
    set(r1, "2SqPh", function f158(r2) {
      let r3, r4, r5, r6, r0, r7, r8, r9, r10;
      set(this, ";poRH(", []);
      r3 = create(get(read(clip, "9K"), "3xyY"), r2);
      r4 = 0;
      r5 = get(read(clip, "*r"), " s3gD");
      while (amount(r4) < amount(r5)) {
        turn();
        r0 = r4;
        r4 = +amount(r0) + 1;
        r6 = r0;
        r7 = 0;
        r8 = get(read(clip, "*r"), " s3gD");
        while (amount(r7) < amount(r8)) {
          turn();
          r0 = r7;
          r7 = +amount(r0) + 1;
          r9 = r0;
          r10 = call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcSquare", get(read(clip, "44{N"), "-0}Vm"));
          r0 = amount(get(r3, "}O,A")) * 16807 % 2147483647;
          set(r3, "}O,A", r0);
          set(r10, "{+01", 1 + (r0 & 1073741823) % amount(get(read(clip, "*r"), "1eij4(")));
          set(r10, "32", create(get(read(clip, "9K"), "+7U K"), r10));
          set(r10, "_x", call(read(clip, "*r"), " B00", r6));
          set(r10, "_y", call(read(clip, "*r"), "(B00", r9));
          set(r10, "((", r6);
          set(r10, ")(", r9);
          call(r10, "gotoAndStop", amount(add(get(read(clip, "*r"), "1eij4("), 1)) - amount(get(r10, "{+01")));
          set(get(this, ";poRH("), add(amount(r6) * amount(get(read(clip, "*r"), " s3gD")), r9), r10);
        }
      }
      set(this, "((]Ce", 0);
      r4 = 0;
      r5 = get(this, ";poRH(");
      while (amount(r4) < amount(get(r5, "length"))) {
        turn();
        r6 = get(r5, r4);
        r4 = +amount(r4) + 1;
        set(this, "((]Ce", add(get(this, "((]Ce"), get(r6, "{+01")));
      }
      r4 = call(get(this, "32"), "18wU*", get(read(clip, "44{N"), "5NraA"));
      set(r4, "blendMode", "layer");
      set(r4, "_alpha", 20);
      set(this, ")LJ", create(get(read(clip, "9K"), "+7U K"), r4));
    });
    set(r1, "+={Rd", function f159() {
      call(read(clip, "}-VbH"), "4[K{k", get(this, "8Oqc2("));
      set(this, "=kIA", get(read(clip, ")qF["), ";IL3{"));
      set(this, "}2D*", 0);
    });
    set(r1, "{+Sn=", function f160() {
      let r2, r3, r4, t1, s0, t2, t3, t4, t5, t6, t7, t8, t9;
      r2 = 0;
      r3 = get(this, ";poRH(");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        t1 = !(amount(get(this, "}SC6")) > 0);
        s0 = t1;
        if (t1) {
          s0 = get(r4, " Sbp5") == null;
        }
        if (s0) {
          t6 = callValue(function f167(v17, v18_6) {
            return function f168() {
              return callValue(v17, v18_6);
            };
          }, callValue(read(clip, "]6=8H("), "67Y26", this), r4);
          t7 = callValue(function f169(v19, v20_6) {
            return function f170() {
              return callValue(v19, v20_6);
            };
          }, callValue(read(clip, "]6=8H("), ")Pq[W", this), r4);
          t8 = callValue(function f171(v21, v22_6) {
            return function f172() {
              return callValue(v21, v22_6);
            };
          }, callValue(read(clip, "]6=8H("), "=XN{c", this), r4);
          t9 = get(get(read(clip, "9K"), "53kZ-("), ";+d+M");
          call(t9, "6-Vs*(", r4, t8, t7, t6);
        }
        if (get(get(r4, " Sbp5"), "5,F") == get(this, "5,F")) {
          t2 = callValue(function f161(v11, v12_6) {
            return function f162() {
              return callValue(v11, v12_6);
            };
          }, callValue(read(clip, "]6=8H("), "[IUrE", this), r4);
          t3 = callValue(function f163(v13, v14_6) {
            return function f164() {
              return callValue(v13, v14_6);
            };
          }, callValue(read(clip, "]6=8H("), "1_mGe", this), r4);
          t4 = callValue(function f165(v15, v16_6) {
            return function f166() {
              return callValue(v15, v16_6);
            };
          }, callValue(read(clip, "]6=8H("), "7h0]D", this), r4);
          t5 = get(get(read(clip, "9K"), "53kZ-("), ";+d+M");
          call(t5, "6-Vs*(", r4, t4, t3, t2);
        }
      }
    });
    set(r1, "9,s0b", function f173(r2, r3) {
      call(read(clip, "}-VbH"), "5nwDR", true);
      call(r2, "}SC6", r3);
      set(this, "}2D*", 0);
      set(this, "=kIA", get(read(clip, ")qF["), ";31a"));
    });
    set(r1, "(dm3b", function f174(r2) {
      let r3, r4, r5, t1, s0, t2, t3, t4, r6;
      label1: {
        if (r2) {
          r3 = 0;
          r4 = get(this, "(6E_9");
          for (;;) {
            turn();
            if (amount(r3) < amount(get(r4, "length"))) {
              r5 = get(r4, r3);
              r3 = +amount(r3) + 1;
              if (get(r5, "5,F") == get(this, "2h+")) {
                r6 = call(this, "8Csj+", get(r5, "(("), get(r5, ")("));
                call(this, "5R0", r6);
              }
            } else {
              break label1;
            }
          }
        }
      }
      r3 = 0;
      r4 = 0;
      r5 = get(this, ";poRH(");
      while (amount(r4) < amount(get(r5, "length"))) {
        turn();
        r6 = get(r5, r4);
        r4 = +amount(r4) + 1;
        r3 = add(r3, get(r6, "{+01"));
      }
      if (r3 != 0) {
        t1 = get(this, "}SC6") == null;
        s0 = t1;
        if (t1) {
          s0 = call(read(clip, "}-VbH"), "4mok0");
        }
        if (s0) {
          set(this, "}SC6", 0);
          set(this, "=,W0", 3);
          t4 = !get(this, "8)yt");
          s0 = t4;
          if (t4) {
            s0 = get(this, "7qt}R");
          }
          if (s0) {
            set(this, "=,W0", add(get(this, "=,W0"), 2));
          }
        }
        call(this, ",U30w");
        t2 = call(read(clip, "}-VbH"), "+4Z+[");
        s0 = t2;
        if (t2) {
          t3 = !call(read(clip, "}-VbH"), "9UeAW");
          s0 = t3;
          if (t3) {
            s0 = call(read(clip, "}-VbH"), "4mok0");
          }
        }
        if (s0) {
          set(this, "30hL-(", false);
          set(this, "=kIA", get(read(clip, ")qF["), "756X"));
          call(this, "{+Sn=");
          if (get(this, " Sbp5") != null) {
            call(this, "56(qz", call(this, "8Csj+", get(get(this, " Sbp5"), "(("), get(get(this, " Sbp5"), ")(")));
            return;
          }
        } else {
          set(this, "=kIA", get(read(clip, ")qF["), ",=ya"));
        }
      } else {
        call(this, "+={Rd");
        return undefined;
      }
    });
    set(r1, ";6aj0(", function f175() {
      let t1, t2;
      t1 = call(read(clip, "3Wt"), "random", 10000);
      t2 = read(clip, "[Zk");
      return call(t2, "-5;Q", t1);
    });
    set(r1, "0D 6", function f176() {
      let r2, r3;
      r2 = get(this, "=kIA");
      r3 = get(r2, 1);
      if (r3 === 0) {
        call(this, "27uBn");
      } else if (r3 === 3) {
        call(this, "([z;n");
      } else if (r3 === 2) {
        call(this, "5N}Ip");
      } else if (r3 === 4) {
        call(this, ")(7)H");
      }
      call(this, "3tTGL");
      call(this, " t{Qp");
      call(this, "4GaS-");
    });
    set(r1, "((]Ce", null);
    set(r1, "}SC6", null);
    set(r1, "=,W0", null);
    set(r1, "5yzQb", function f177(r2, r3) {
      let r4;
      r4 = call(read(clip, "[Zk"), "-Y=U", get(r2, "(("), get(r2, ")("), r3);
      call(this, "2a[b;(");
      set(this, "}SC6", +amount(get(this, "}SC6")) + 1);
      set(this, "7qt}R", false);
      if (amount(get(this, "}SC6")) < amount(get(this, "=,W0"))) {
        call(read(clip, "}-VbH"), ",XIj,", r4);
      } else {
        call(read(clip, "}-VbH"), ";ptpb", r4);
      }
    });
    set(r1, "*Y57u", null);
    set(r1, "=Oe(_", function f178(r2) {
      let r3;
      r3 = call(get(r2, "32"), "*=_p_", "mcSheep", 0);
      set(r3, "_x", amount(get(read(clip, "*r"), "-Wa[")) * 0.5);
      set(r3, "_y", amount(get(read(clip, "*r"), "-Wa[")) * 0.5);
      set(r3, "_alpha", 50);
      call(r3, "gotoAndStop", add(get(this, "5,F"), 1));
      call(get(r3, "smc"), "stop");
      return r3;
    });
    set(r1, "+oD9l", function f179(r2, r3) {
      let r4, r5, r6, r7, s0, s2;
      r4 = r3;
      r5 = get(r4, 1);
      if (r5 === 0) {
        r5 = get(r4, 2);
        set(this, "8)yt", r2);
        if (get(this, "8)yt")) {
          call(read(clip, "}-VbH"), "0UN5I", get(get(read(clip, "*r"), "1B)SZ"), 0), get(get(read(clip, "*r"), "1B)SZ"), 1));
        } else {
          call(read(clip, "}-VbH"), "0UN5I", get(get(read(clip, "*r"), "1B)SZ"), 1), get(get(read(clip, "*r"), "1B)SZ"), 0));
        }
        set(this, "(6E_9", []);
        s0 = this;
        if (get(this, "8)yt")) {
          s2 = 0;
        } else {
          s2 = 1;
        }
        set(s0, "5,F", s2);
        set(this, "7qt}R", !get(this, "8)yt"));
        set(this, "2h+", 0);
        set(this, "*Y57u", 0);
        set(this, "(V8AO", 0);
        call(this, ",U30w");
        call(this, "2SqPh", r5);
        set(this, "30hL-(", true);
        call(this, "(dm3b");
      } else if (r5 === 1) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        if (r2) {
          s0 = get(this, "5,F");
        } else {
          s0 = 1 - amount(get(this, "5,F"));
        }
        call(this, "(xA[v", r5, r6, s0);
      } else if (r5 === 2) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        r7 = get(r4, 4);
        set(this, " Sbp5", get(call(this, "8Csj+", r5, r6), " Sbp5"));
        call(this, "9,s0b", get(this, " Sbp5"), r7);
      }
    });
    set(r1, "+Du}V", function f180() {
      call(this, "(dm3b");
    });
    set(r1, "4fHu{", function f181() {
      if (get(this, "8)yt") != null) {
        set(this, "2h+", 1 - amount(get(this, "2h+")));
        call(this, "(dm3b", true);
      } else {
        return undefined;
      }
    });
    set(r1, "8Z[e,(", function f182(r2) {
    });
    set(r1, "(V8AO", null);
    set(r1, "5,F", null);
    set(r1, "2a[b;(", function f183() {
      let r2, r3, r4;
      r2 = 0;
      r3 = get(this, ";poRH(");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", r4, 0, 0);
        call(get(get(read(clip, "9K"), "53kZ-("), ";+d+M"), "=t4lR", r4);
      }
    });
    set(r1, "-iB=", null);
    set(r1, ")LJ", null);
    set(r1, "92SkI", null);
    set(r1, "56(qz", function f184(r2) {
      let r3, r4, r5, r6, t1, t2, t3, t4, r0, r7, r8, t5, t6, t7, t8;
      set(this, " Sbp5", get(r2, " Sbp5"));
      r3 = 0;
      while (amount(r3) < 4) {
        turn();
        r0 = r3;
        r3 = +amount(r0) + 1;
        r4 = r0;
        r5 = get(get(read(clip, "*r"), "*e["), r4);
        r6 = add(get(r2, "(("), get(r5, 0));
        r7 = add(get(r2, ")("), get(r5, 1));
        r8 = call(this, "8Csj+", r6, r7);
        if (get(r8, " Sbp5") == null) {
          call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", r8, 0, 20);
          t5 = callValue(function f191(v29, v30_6) {
            return function f192() {
              return callValue(v29, v30_6);
            };
          }, callValue(read(clip, "]6=8H("), " 2pnG(", this), r8);
          t6 = callValue(function f193(v31, v32_6) {
            return function f194() {
              return callValue(v31, v32_6);
            };
          }, callValue(read(clip, "]6=8H("), "{CNp6", this), r8);
          t7 = callValue(function f195(v33, v34_6, v35_7) {
            return function f196() {
              return callValue(v33, v34_6, v35_7);
            };
          }, callValue(read(clip, "]6=8H("), "5yzQb", this), r2, r4);
          t8 = get(get(read(clip, "9K"), "53kZ-("), ";+d+M");
          call(t8, "6-Vs*(", r8, t7, t6, t5);
        }
      }
      r3 = 0;
      r4 = get(this, "(6E_9");
      while (amount(r3) < amount(get(r4, "length"))) {
        turn();
        r5 = get(r4, r3);
        r3 = +amount(r3) + 1;
        r6 = call(this, "8Csj+", get(r5, "(("), get(r5, ")("));
        if (get(get(r6, " Sbp5"), "5,F") == get(this, "5,F")) {
          t1 = callValue(function f185(v23, v24_6) {
            return function f186() {
              return callValue(v23, v24_6);
            };
          }, callValue(read(clip, "]6=8H("), "[IUrE", this), r6);
          t2 = callValue(function f187(v25, v26_6) {
            return function f188() {
              return callValue(v25, v26_6);
            };
          }, callValue(read(clip, "]6=8H("), "1_mGe", this), r6);
          t3 = callValue(function f189(v27, v28_6) {
            return function f190() {
              return callValue(v27, v28_6);
            };
          }, callValue(read(clip, "]6=8H("), "7h0]D", this), r6);
          t4 = get(get(read(clip, "9K"), "53kZ-("), ";+d+M");
          call(t4, "6-Vs*(", r6, t3, t2, t1);
        }
      }
    });
    set(r1, "4fYp5", null);
    set(r1, " Sbp5", null);
    set(r1, "(6E_9", null);
    set(r1, "{CNp6", function f197(r2) {
      call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", r2, 0, 60);
    });
    set(r1, "1_mGe", function f198(r2) {
      call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(get(r2, " Sbp5"), "-iB="), 0, 20);
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(get(r2, " Sbp5"), "-iB="), 10, 1, 16777215);
    });
    set(r1, ")Pq[W", function f199(r2) {
      let r3, r4, r5, s0, r6, r7;
      set(this, " jjm+", call(this, "=Oe(_", r2));
      if (get(this, "8hQ*C")) {
        r3 = amount(get(r2, "_xmouse")) - amount(get(read(clip, "*r"), "-Wa[")) * 0.5;
        r4 = amount(get(r2, "_ymouse")) - amount(get(read(clip, "*r"), "-Wa[")) * 0.5;
        r5 = null;
        if (amount(call(read(clip, "Math"), "abs", r3)) > amount(call(read(clip, "Math"), "abs", r4))) {
          if (amount(r3) > 0) {
            s0 = 0;
          } else {
            s0 = 2;
          }
          r5 = s0;
        } else {
          if (amount(r4) > 0) {
            s0 = 1;
          } else {
            s0 = 3;
          }
          r5 = s0;
        }
        r6 = get(get(read(clip, "*r"), "*e["), r5);
        r7 = call(this, "8Csj+", add(get(r2, "(("), get(r6, 0)), add(get(r2, ")("), get(r6, 1)));
        set(this, "92SkI", null);
        if (get(r7, " Sbp5") == null) {
          set(this, "*hl,N", call(this, "=Oe(_", r7));
          set(this, "92SkI", r7);
          return;
        }
      }
    });
    set(r1, "(xA[v", function f200(r2, r3, r4) {
      let r5;
      r5 = create(read(clip, "5*eAL"), r2, r3, r4);
      if (call(read(clip, "}-VbH"), "9UeAW")) {
        call(this, "79-", r2, r3);
      } else {
        call(r5, "}E*w1");
        call(read(clip, "}-VbH"), "5nwDR", true);
        set(this, "=kIA", get(read(clip, ")qF["), "7hE4p"));
        set(this, "}2D*", 0);
      }
    });
    set(r1, ";poRH(", null);
    set(r1, "=kIA", null);
    set(r1, "=XN{c", function f201(r2) {
      let t1, t2, t3, t4;
      if (get(this, "8hQ*C")) {
        if (get(this, "92SkI") != null) {
          set(this, "8hQ*C", false);
          t3 = call(read(clip, "[Zk"), "4g[IL", get(get(this, "92SkI"), "(("), get(get(this, "92SkI"), ")("));
          t4 = read(clip, "}-VbH");
          call(t4, ",XIj,", t3);
          set(this, "92SkI", null);
          call(get(this, "*hl,N"), "removeMovieClip");
        } else {
          call(get(this, " jjm+"), "removeMovieClip");
          return undefined;
        }
      }
      t1 = call(read(clip, "[Zk"), "4g[IL", get(r2, "(("), get(r2, ")("));
      t2 = read(clip, "}-VbH");
      call(t2, ";ptpb", t1);
      call(get(this, " jjm+"), "removeMovieClip");
      call(this, "2a[b;(");
    });
    set(r1, "4GaS-", function f202() {
      let r2, r3, r4, r5;
      r2 = function f203(r2, r3) {
        if (amount(get(r2, "_y")) < amount(get(r3, "_y"))) {
          return -1;
        } else {
          return 1;
        }
      };
      call(get(this, " p[2,("), "sort", r2);
      r3 = call(get(this, " p[2,("), "copy");
      r4 = 0;
      while (amount(r4) < amount(get(r3, "length"))) {
        turn();
        r5 = get(r3, r4);
        r4 = +amount(r4) + 1;
        call(get(this, "32"), "08M8", r5);
      }
    });
    set(r1, ")(7)H", function f204() {
      set(this, "}2D*", add(get(this, "}2D*"), 0.02 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      if (!(amount(get(this, "}2D*")) < 1)) {
        call(read(clip, "}-VbH"), "7T4cF(");
      }
    });
    set(r1, ",U30w", function f205() {
      let r2, t1, s0, r3, r4;
      r2 = "";
      r2 = toText(r2) + ("<div class=\"score0\">" + toText(get(this, "*Y57u")) + "</div>");
      r2 = toText(r2) + ("<div class=\"score1\">" + toText(get(this, "(V8AO")) + "</div>");
      t1 = call(read(clip, "}-VbH"), "4mok0");
      s0 = t1;
      if (t1) {
        s0 = call(read(clip, "}-VbH"), "+4Z+[");
      }
      if (s0) {
        if (get(this, "30hL-(")) {
          if (get(this, "8hQ*C")) {
            r2 = toText(r2) + "<p>Placez vos deux premiers moutons</p>";
          } else {
            r2 = toText(r2) + "<p>Placez votre premier mouton</p>";
          }
        } else if (get(this, "}SC6") == 0) {
          r2 = toText(r2) + "<p>Placez un nouveau mouton.</p>";
          r2 = toText(r2) + "<p>Déplacez un mouton.</p>";
        } else {
          r3 = amount(get(this, "=,W0")) - amount(get(this, "}SC6"));
          r4 = "";
          if (amount(r3) > 1) {
            r4 = "s";
          }
          r2 = toText(r2) + ("<p>Déplacez un mouton<br/>il vous reste " + toText(r3) + " mouvement" + toText(r4) + "</p>");
        }
      }
      set(this, "8Oqc2(", null);
      if (get(this, "*Y57u") != get(this, "(V8AO")) {
        set(this, "8Oqc2(", amount(get(this, "*Y57u")) > amount(get(this, "(V8AO")));
      }
      call(read(clip, "}-VbH"), "+*[ W", r2);
    });
    set(r1, "([z;n", function f206() {
      let t1, s0;
      set(this, "}2D*", call(read(clip, "Math"), "min", add(get(this, "}2D*"), 0.08 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))), 1));
      if (get(this, "}2D*") == 1) {
        call(get(this, " Sbp5"), "]DlZb");
        call(this, "5R0", call(this, "8Csj+", get(get(this, " Sbp5"), "(("), get(get(this, " Sbp5"), ")(")));
        t1 = amount(get(this, "}SC6")) < amount(get(this, "=,W0"));
        s0 = t1;
        if (t1) {
          s0 = call(read(clip, "}-VbH"), "4mok0");
        }
        if (!s0) {
          set(this, " Sbp5", null);
          set(this, "}SC6", null);
          set(this, "=kIA", get(read(clip, ")qF["), ",=ya"));
        }
        call(this, "(dm3b");
        call(read(clip, "}-VbH"), "5nwDR", false);
      }
    });
    set(r1, "27uBn", function f207() {
    });
    set(r1, " t{Qp", function f208() {
      if (get(get(this, "-iB="), "_y") != 0) {
        set(get(this, "-iB="), "_y", (0 - amount(get(get(this, "-iB="), "_y"))) * 0.5);
        if (amount(call(read(clip, "Math"), "abs", get(get(this, "-iB="), "_y"))) < 1) {
          set(get(this, "-iB="), "_y", 0);
        }
      } else {
        return undefined;
      }
    });
    set(r1, "5N}Ip", function f209() {
      set(this, "}2D*", call(read(clip, "Math"), "min", add(get(this, "}2D*"), 0.1 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))), 1));
      if (get(this, "}2D*") == 1) {
        set(this, "=kIA", get(read(clip, ")qF["), ",=ya"));
        call(read(clip, "}-VbH"), "5nwDR", false);
      }
    });
    set(r1, "3tTGL", function f210() {
      let r2, r3, r4;
      r2 = call(get(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7("), "copy");
      r3 = 0;
      while (amount(r3) < amount(get(r2, "length"))) {
        turn();
        r4 = get(r2, r3);
        r3 = +amount(r3) + 1;
        call(r4, "87vE7(");
      }
    });
    r0 = get(read(clip, "[8X6+"), "7]AJ");
    call(r0, "__init", clip);
    set(read(clip, "[8X6+"), "MovieClip", get(read(clip, "_global"), "MovieClip"));
    set(read(clip, "[8X6+"), "TextField", get(read(clip, "_global"), "TextField"));
    set(get(read(clip, "[8X6+"), "text"), "StyleSheet", get(get(read(clip, "_global"), "TextField"), "StyleSheet"));
    write(clip, "__eval", function f211(r2) {
      return read(clip, r2);
    });
    set(read(clip, "[8X6+"), "Color", get(read(clip, "_global"), "Color"));
    set(read(clip, "[8X6+"), "TextFormat", get(read(clip, "_global"), "TextFormat"));
    set(read(clip, "[8X6+"), "Stage", get(read(clip, "_global"), "Stage"));
    set(read(clip, "[8X6+"), "TextSnapshot", get(read(clip, "_global"), "TextSnapshot"));
    try {
      set(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7(", create(read(clip, "Array")));
      set(read(clip, "*r"), "=OA", 300);
      set(read(clip, "*r"), "*OA", 300);
      set(read(clip, "*r"), "*e[", [[1, 0], [0, 1], [-1, 0], [0, -1]]);
      set(read(clip, "*r"), "+D{t*", 0);
      set(read(clip, "*r"), "{vD77", 0);
      set(read(clip, "*r"), "-Wa[", 50);
      set(read(clip, "*r"), "1B)SZ", [52224, 8913066]);
      set(read(clip, "*r"), " s3gD", 5);
      set(read(clip, "*r"), "1eij4(", 2);
      set(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), "(,JNq", false);
      set(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), " ]55", create(read(clip, "Array")));
      set(read(clip, "44{N"), "4MvcB", 0);
      set(read(clip, "44{N"), "-0}Vm", 2);
      set(read(clip, "44{N"), "5NraA", 3);
      set(read(clip, "44{N"), "5Yvan", 4);
      set(read(clip, "44{N"), "5;OW;", 5);
    } catch (error) {
      r0 = caught(error);
      call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
    }
  },
];

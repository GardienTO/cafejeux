// Généré depuis trifus.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, argumentsOf, call, callSuper, callSuperMethod, callValue, caught, create, extend, get, implement, namesOf, read, remove, removeSprite, set, toText, turn, typeOf, write,
}) => [
  // sprite 3, frame 8
  function (clip) {
    removeSprite(clip, "");
  },
  // main, frame 1
  function (clip) {
    let r1, r2, t1, s0, r0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17, t18, t19, t20, t21, t22, t23, t24, t25, t26;
    write(clip, ")PVyX", function f2() {
      return call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", this, "-g");
    });
    r1 = create(read(clip, "Object"));
    write(clip, "9K", r1);
    r2 = get(read(clip, "_global"), "9K");
    t1 = namesOf(r2);
    s0 = t1;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t2 = read(clip, "9K");
    r1 = create(read(clip, "Object"));
    set(t2, "53kZ-(", r1);
    r2 = get(get(read(clip, "_global"), "9K"), "53kZ-(");
    t3 = namesOf(r2);
    s0 = t3;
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
    r0 = function f11(r3) {
      callSuper(f11, this, r3);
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
    set(r1, "9T54", function f12() {
      callSuperMethod(f12, this, "9T54");
    });
    set(r1, "4vK_Q", function f13(r2) {
      set(this, "6x9p", r2);
      set(get(this, "-iB="), "_alpha", get(this, "6x9p"));
    });
    set(r1, ";)bt5", null);
    set(r1, "2VhU6", null);
    set(r1, "+7{{r", function f14(r2, r3, r4) {
      let r5, r6;
      if (r4 == null) {
        r4 = 1 / 0;
      }
      r5 = amount(get(r2, "((")) - amount(get(this, "(("));
      r6 = amount(get(r2, ")(")) - amount(get(this, ")("));
      set(this, "[b", add(get(this, "[b"), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r5) * amount(r3), r4)));
      set(this, "]b", add(get(this, "]b"), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r6) * amount(r3), r4)));
    });
    set(r1, "87vE7(", function f15() {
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
        callSuperMethod(f15, this, "87vE7(");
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
    r0 = function f16() {
      let r3;
      r3 = call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcLine", get(read(clip, "44{N"), "5;OW;"));
      callSuper(f16, this, r3);
    };
    write(clip, "6U2T", r0);
    set(r0, "__name__", ["6U2T"]);
    set(r0, "__super__", get(get(read(clip, "9K"), "53kZ-("), ",v0X"));
    extend(r0, get(get(read(clip, "9K"), "53kZ-("), ",v0X"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "87vE7(", function f17() {
      callSuperMethod(f17, this, "87vE7(");
      set(get(this, "-iB="), "_rotation", amount(call(read(clip, "Math"), "atan2", get(this, "]b"), get(this, "[b"))) / 0.0174);
      set(get(this, "-iB="), "_xscale", amount(call(read(clip, "Math"), "sqrt", amount(get(this, "[b")) * amount(get(this, "[b")) + amount(get(this, "]b")) * amount(get(this, "]b")))) * 1.5);
    });
    r1 = create(read(clip, "Object"));
    write(clip, "[8X6+", r1);
    r2 = get(read(clip, "_global"), "flash");
    t4 = namesOf(r2);
    s0 = t4;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t5 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t5, "}ZF-m", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "display");
    t6 = namesOf(r2);
    s0 = t6;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f18() {
    };
    set(get(read(clip, "9K"), "53kZ-("), ";+d+M", r0);
    set(r0, "__name__", ["9K", "53kZ-(", ";+d+M"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, ";_]M{", function f19(v1_J, v2, v3_98) {
      set(v1_J, "onRollOut", callValue(function f20(v4_88, v5_6) {
        return function f21() {
          return callValue(v4_88, v5_6);
        };
      }, callValue(read(clip, "]6=8H("), "gotoAndStop", v1_J), 1));
      set(v1_J, "onRollOver", callValue(function f22(v6_88, v7_6) {
        return function f23() {
          return callValue(v6_88, v7_6);
        };
      }, callValue(read(clip, "]6=8H("), "gotoAndStop", v1_J), 2));
      set(v1_J, "onPress", function f24() {
        call(v1_J, "gotoAndStop", 3);
        callValue(v2);
      });
      set(v1_J, "onRelease", function f25() {
        call(v1_J, "gotoAndStop", 1);
        callValue(v3_98);
      });
      set(v1_J, "onReleaseOutside", callValue(read(clip, "]6=8H("), "onRollOut", v1_J));
      set(v1_J, "onDragOver", callValue(read(clip, "]6=8H("), "onRollOver", v1_J));
      set(v1_J, "onDragOut", callValue(read(clip, "]6=8H("), "onRollOut", v1_J));
      call(v1_J, "stop");
    });
    set(r0, "6-Vs*(", function f26(r2, r3, r4, r5, r6) {
      set(r2, "onPress", r3);
      set(r2, "onRollOver", r4);
      set(r2, "onRollOut", r5);
      set(r2, "onRelease", r6);
      set(r2, "onReleaseOutside", callValue(read(clip, "]6=8H("), "onRollOut", r2));
      set(r2, "onDragOver", callValue(read(clip, "]6=8H("), "onRollOver", r2));
      set(r2, "onDragOut", callValue(read(clip, "]6=8H("), "onRollOut", r2));
      if (r6 == null) {
        set(r2, "onRelease", callValue(read(clip, "]6=8H("), "onRollOver", r2));
      }
      set(r2, "useHandCursor", true);
    });
    set(r0, "=t4lR", function f27(r2) {
      set(r2, "onPress", null);
      set(r2, "onRollOver", null);
      set(r2, "onRelease", null);
      set(r2, "onReleaseOutside", null);
      set(r2, "onDragOver", null);
      set(r2, "onDragOut", null);
      set(r2, "useHandCursor", false);
    });
    set(r0, ";zxf7(", function f28(r2, r3, r4) {
      let r5, r6, r7, r8, s0, r9;
      if (r4 == null) {
        r4 = r3;
      }
      r5 = call(read(clip, "Math"), "cos", r2);
      r6 = call(read(clip, "Math"), "sin", r2);
      r7 = amount(r5) / amount(r3);
      r8 = amount(r6) / amount(r4);
      if (amount(call(read(clip, "Math"), "abs", r7)) > amount(call(read(clip, "Math"), "abs", r8))) {
        if (amount(r5) > 0) {
          s0 = 1;
        } else {
          s0 = -1;
        }
        r9 = s0;
        return { "((": amount(r3) * amount(r9), ")(": amount(call(read(clip, "Math"), "tan", r2)) * amount(r3) * amount(r9) };
      } else {
        if (amount(r6) > 0) {
          s0 = 1;
        } else {
          s0 = -1;
        }
        r9 = s0;
        return { "((": amount(r4) / amount(call(read(clip, "Math"), "tan", r2)) * amount(r9), ")(": amount(r4) * amount(r9) };
      }
    });
    r0 = function f29() {
    };
    write(clip, "4rH6a", r0);
    set(r0, "__name__", ["4rH6a"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, ";Bkn9", function f30(r2) {
      return call(read(clip, "_global"), "escape", r2);
    });
    set(r0, "+M;(j", function f31(r2) {
      return call(read(clip, "_global"), "unescape", r2);
    });
    set(r0, "2*3q", function f32(r2) {
      return call(call(call(call(call(call(r2, "split", "&"), "join", "&amp;"), "split", "<"), "join", "&lt;"), "split", ">"), "join", "&gt;");
    });
    set(r0, "{+M,2", function f33(r2) {
      return call(call(call(call(call(call(r2, "split", "&gt;"), "join", ">"), "split", "&lt;"), "join", "<"), "split", "&amp;"), "join", "&");
    });
    set(r0, "[qvZt", function f34(r2, r3) {
      let t1, s0;
      t1 = !(amount(get(r2, "length")) < amount(get(r3, "length")));
      s0 = t1;
      if (t1) {
        s0 = call(r2, "substr", 0, get(r3, "length")) == r3;
      }
      return s0;
    });
    set(r0, ")-B9J", function f35(r2, r3) {
      let r4, r5, s0;
      r4 = get(r3, "length");
      r5 = get(r2, "length");
      s0 = !(amount(r5) < amount(r4));
      if (!(amount(r5) < amount(r4))) {
        s0 = call(r2, "substr", amount(r5) - amount(r4), r4) == r3;
      }
      return s0;
    });
    set(r0, "9LZa5", function f36(r2, r3) {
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
    set(r0, "]oME1", function f37(r2) {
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
    set(r0, "{GzF5", function f38(r2) {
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
    set(r0, "=mFB", function f39(r2) {
      let t1, t2;
      t1 = call(read(clip, "4rH6a"), "{GzF5", r2);
      t2 = read(clip, "4rH6a");
      return call(t2, "]oME1", t1);
    });
    set(r0, "7nC=", function f40(r2, r3, r4) {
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
    set(r0, " SD5", function f41(r2, r3, r4) {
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
    set(r0, "}wUHz", function f42(r2, r3, r4) {
      return call(call(r2, "split", r3), "join", r4);
    });
    set(r0, "[+5", function f43(r2, r3) {
      let r4, r5;
      r4 = "";
      r5 = "0123456789ABCDEF";
      for (;;) {
        turn();
        r4 = add(call(r5, "charAt", r2 & 15), r4);
        r2 = r2 >>> 4;
        if (!(amount(r2) > 0)) {
          break;
        }
      }
      label3: {
        if (r3 != null) {
          for (;;) {
            turn();
            if (amount(get(r4, "length")) < amount(r3)) {
              r4 = "0" + toText(r4);
            } else {
              break label3;
            }
          }
        }
      }
      return r4;
    });
    set(r0, " NS0", function f44(r2, r3) {
      return call(r2, "cca", r3);
    });
    set(r0, "[QvC-", function f45(r2) {
      return !(amount(r2) > 0);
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
    r0 = function f46() {
    };
    write(clip, "96nT}", r0);
    set(r0, "__name__", ["96nT}"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "5sgUD(", function f47(r2, r3) {
      return call(get(this, "hasOwnProperty"), "call", r2, r3);
    });
    set(r0, "+Da3+", function f48(r2, r3) {
      return get(r2, r3);
    });
    set(r0, ")BnwT", function f49(r2, r3, r4) {
      set(r2, r3, r4);
    });
    set(r0, "8VmMl", function f50(r2, r3, r4) {
      return call(r3, "apply", r2, r4);
    });
    set(r0, "6cXX(", function f51(r2) {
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
    set(r0, ")otIJ", function f52(r2) {
      let s0;
      s0 = typeOf(r2) == "function";
      if (typeOf(r2) == "function") {
        s0 = get(r2, "__name__") == null;
      }
      return s0;
    });
    set(r0, "4-v40", function f53(r2, r3) {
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
    set(r0, ";VOZn", function f54(r2, r3) {
      let s0, t1;
      s0 = r2 == r3;
      if (r2 != r3) {
        t1 = get(r2, "f") == get(r3, "f");
        s0 = t1;
        if (t1) {
          s0 = get(r2, "o") == get(r3, "o");
        }
        if (s0) {
          s0 = get(r2, "f") != null;
        }
      }
      return s0;
    });
    set(r0, "+WZ;m", function f55(r2) {
      let r3, s0;
      r3 = typeOf(r2);
      s0 = r3 == "string";
      if (r3 != "string") {
        s0 = r3 == "object";
        if (r3 == "object") {
          s0 = !get(r2, "__enum__");
        }
      }
      if (!s0) {
        s0 = r3 == "function";
        if (r3 == "function") {
          s0 = get(r2, "__name__") != null;
        }
      }
      return s0;
    });
    set(r0, "7t4B (", function f56(r2, r3) {
      if (call(get(this, "hasOwnProperty"), "call", r2, r3) == true) {
        remove(r2, r3);
        return true;
      } else {
        return false;
      }
    });
    set(r0, "+QD*", function f57(r2) {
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
    set(r0, "+okqK(", function f58(v8) {
      return function f59() {
        return callValue(v8, argumentsOf(arguments, f59));
      };
    });
    r0 = function f60(r2) {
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
    set(r1, "6n1SM", function f61(r2) {
      set(this, "}O,A", amount(add(get(this, "}O,A"), r2)) % 2147483647 & 1073741823);
      if (get(this, "}O,A") == 0) {
        set(this, "}O,A", add(r2, 1));
      }
    });
    set(r1, "03+6)", function f62() {
      let r2;
      r2 = create(get(read(clip, "9K"), "3xyY"), 0);
      set(r2, "}O,A", get(this, "}O,A"));
      return r2;
    });
    set(r1, "2+46a", function f63() {
      return amount(call(read(clip, "3Wt"), "9n6", get(this, "}O,A"))) - 131;
    });
    set(r1, "9(c6b", function f64(r2, r3) {
      let r4, r0, r5, r6;
      if (r3 == null) {
        r3 = 5;
      }
      r4 = 0;
      while (amount(r4) < amount(r3)) {
        turn();
        r0 = r4;
        r4 = +amount(r0) + 1;
        r5 = r0;
        r2 = r2 ^ r2 << 7 & 727393536;
        r2 = r2 ^ r2 << 15 & 462094336;
        r2 = r2 ^ r2 >>> 16;
        r2 = r2 & 1073741823;
        r6 = 5381;
        r6 = add(add(r6 << 5, r6), r2 & 255);
        r6 = add(add(r6 << 5, r6), r2 >> 8 & 255);
        r6 = add(add(r6 << 5, r6), r2 >> 16 & 255);
        r6 = add(add(r6 << 5, r6), r2 >> 24);
        r2 = r6 & 1073741823;
      }
      set(this, "}O,A", (r2 & 536870911) + 131);
    });
    set(r1, "9n6", function f65() {
      let r0;
      r0 = amount(get(this, "}O,A")) * 16807 % 2147483647;
      set(this, "}O,A", r0);
      return r0 & 1073741823;
    });
    set(r1, "*s};", function f66() {
      let r0;
      r0 = amount(get(this, "}O,A")) * 16807 % 2147483647;
      set(this, "}O,A", r0);
      return (r0 & 1073741823) % 10007 / 10007;
    });
    set(r1, "random", function f67(r2) {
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
    r0 = function f68() {
    };
    write(clip, "*r", r0);
    set(r0, "__name__", ["*r"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, " B00", function f69(r2) {
      return add(get(read(clip, "*r"), "{vD77"), amount(r2) * amount(add(get(read(clip, "*r"), "-2=Q)("), get(read(clip, "*r"), "+PACN"))));
    });
    set(r0, "(B00", function f70(r2) {
      return add(get(read(clip, "*r"), "+D{t*"), amount(r2) * amount(add(get(read(clip, "*r"), "3NYC0("), get(read(clip, "*r"), "]A1Yt"))));
    });
    r0 = function f71(r2, r3) {
      set(this, "9]A", r2);
      set(this, "2KA", r3);
    };
    write(clip, "-UHXC", r0);
    set(r0, "__name__", ["-UHXC"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1ll a", function f72() {
      return amount(get(this, "9]A")) < amount(get(this, "2KA"));
    });
    set(r1, "2KA", null);
    set(r1, "9]A", null);
    set(r1, "7Y-7", function f73() {
      let r0;
      r0 = get(this, "9]A");
      set(this, "9]A", +amount(r0) + 1);
      return r0;
    });
    r0 = create(read(clip, "Object"));
    write(clip, ")fNkE", r0);
    set(r0, "__ename__", [")fNkE"]);
    set(r0, "__constructs__", ["1fsHM", "}E_]", "1+cdJ(", "-9l7M", "]lMII(", "[lR }", "4}]cH(", "[Xj;M", "=52Bs"]);
    t16 = ["-9l7M", 3];
    set(t16, "__enum__", r0);
    set(t16, "toString", read(clip, ")PVyX"));
    set(r0, "-9l7M", t16);
    set(r0, "4}]cH(", function f74(r2) {
      let t1;
      t1 = ["4}]cH(", 6, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "[Xj;M", function f75(r2) {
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
    r0 = function f76() {
    };
    write(clip, "]RN]", r0);
    set(r0, "__name__", ["]RN]"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "++,6L(", function f77(r2) {
      if (get(r2, "__enum__") == null) {
        return get(r2, "__class__");
      } else {
        return null;
      }
    });
    set(r0, "}SH}_", function f78(r2) {
      return get(r2, "__enum__");
    });
    set(r0, "[Zeb+(", function f79(r2) {
      return get(r2, "__super__");
    });
    set(r0, "6ocfS", function f80(r2) {
      let r3;
      if (r2 != null) {
        r3 = get(r2, "__name__");
        return call(r3, "join", ".");
      } else {
        return null;
      }
    });
    set(r0, "5T}-0", function f81(r2) {
      let r3;
      r3 = get(r2, "__ename__");
      return call(r3, "join", ".");
    });
    set(r0, "*GzG8", function f82(r2) {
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
    set(r0, "9h6 t", function f83(r2) {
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
    set(r0, " }ng5(", function f84(r2, r3) {
      let r4;
      if (r2 != read(clip, "Array")) {
        r4 = { "__constructor__": r2, "__proto__": get(r2, "prototype") };
        call(r2, "apply", r4, r3);
        return r4;
      } else {
        return create(read(clip, "Array"));
      }
    });
    set(r0, "9wMk-", function f85(r2) {
      let r3;
      if (r2 != read(clip, "Array")) {
        r3 = create(get(read(clip, "_global"), "Object"));
        set(r3, "__proto__", get(r2, "prototype"));
        return r3;
      } else {
        return create(read(clip, "Array"));
      }
    });
    set(r0, "63{I8(", function f86(r2, r3, r4) {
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
    set(r0, "9fOzy", function f87(r2, r3, r4) {
      let r5;
      r5 = get(get(r2, "__constructs__"), r3);
      if (r5 != null) {
        return call(read(clip, "]RN]"), "63{I8(", r2, r5, r4);
      } else {
        throw toText(r3) + " is not a valid enum constructor index";
      }
    });
    set(r0, "0UBUS", function f88(r2) {
      let r3, r4, r5, r6;
      r3 = call(read(clip, "96nT}"), "6cXX(", get(r2, "prototype"));
      call(r3, "remove", "__class__");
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
    set(r0, "1lns}", function f89(r2) {
      let r3;
      r3 = call(read(clip, "96nT}"), "6cXX(", r2);
      call(r3, "remove", "__name__");
      call(r3, "remove", "__interfaces__");
      call(r3, "remove", "__super__");
      return r3;
    });
    set(r0, "9}mjJ(", function f90(r2) {
      let r3;
      r3 = get(r2, "__constructs__");
      return call(r3, "copy");
    });
    set(r0, "]*4Go", function f91(r2) {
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
    set(r0, ";m,6N", function f92(r2, r3) {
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
    set(r0, "(NZS)", function f93(r2) {
      return get(r2, 0);
    });
    set(r0, "4-N85(", function f94(r2) {
      return call(r2, "+wgt5", 2);
    });
    set(r0, "3;KGG(", function f95(r2) {
      return get(r2, 1);
    });
    r0 = function f96() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "1v", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "1v"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "*nJ9-", function f97(r2) {
      return get(r2, 1);
    });
    r0 = function f98() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "73m", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "73m"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "2K", function f99(r2, r3, r4) {
      let t1, t2;
      t1 = call(read(clip, "Math"), "max", r2, r3);
      t2 = read(clip, "Math");
      return call(t2, "min", t1, r4);
    });
    set(r0, ")GiA", function f100(r2, r3) {
      let s0;
      s0 = r3 == 0;
      if (r3 != 0) {
        s0 = r3 == null;
      }
      if (!s0) {
        s0 = r2 == null;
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
    set(r0, "0Yj1", function f101(r2, r3) {
      let s0;
      s0 = r3 == 0;
      if (r3 != 0) {
        s0 = r3 == null;
      }
      if (!s0) {
        s0 = r2 == null;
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
    set(r0, "=7I", function f102(r2, r3) {
      let t1, t2, t3, t4;
      t1 = call(read(clip, "Math"), "random");
      t2 = read(clip, "Math");
      t3 = amount(call(t2, "pow", t1, r3)) * amount(r2);
      t4 = read(clip, "3Wt");
      return call(t4, "9n6", t3);
    });
    r0 = function f103() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "75+O", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "75+O"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "}1A{_", function f104(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "sqrt", amount(r4) * amount(r4) + amount(r5) * amount(r5));
    });
    set(r0, ")153L", function f105(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "atan2", r5, r4);
    });
    set(r0, "=0rPi", function f106(r2, r3) {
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
            call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "GET PARENT COORD ERROR", { "fileName": "Lib.hx", "lineNumber": 82, "className": "mt.bumdum.Geom", "methodName": "getParentCoord" });
            break;
          }
        }
      }
      return null;
    });
    r0 = function f107() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "0[Y", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "0[Y"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "{SXC{", function f108(r2) {
      return { "=": r2 >> 16, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "4bfMH(", function f109(r2) {
      return get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, "2ya 0(", function f110(r2) {
      return { "(": r2 >>> 24, "=": r2 >> 16 & 255, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "{mMU7(", function f111(r2) {
      return get(r2, "(") << 24 | get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, ";CYOh", function f112(r2, r3, r4, r5) {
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
    set(r0, "(H5 S", function f113(r2, r3, r4) {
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
    set(r0, "+Dqv=(", function f114(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r7);
    });
    set(r0, "}*Hki", function f115(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))), "(": call(read(clip, "3Wt"), "9n6", amount(get(r5, "(")) * amount(r4) + amount(get(r6, "(")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r7);
    });
    set(r0, "82z7S", function f116(r2) {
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
    set(r0, ",JBe0", function f117(r2, r3) {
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
    set(r0, "[YZ3L", function f118(r2) {
      return "#" + toText(call(read(clip, "4rH6a"), "[+5", r2));
    });
    set(r0, "+0Un*(", function f119(r2, r3, r4, r5) {
      let r6;
      if (r5 == null) {
        r5 = false;
      }
      if (r5) {
        r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", add((r2 << 16) + (r3 << 8), r4));
        set(r6, "(", 255);
        return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r6);
      } else {
        return add((r2 << 16) + (r3 << 8), r4);
      }
    });
    set(r0, "(DLf0(", function f120(r2) {
      let r3;
      r3 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r2);
      set(r3, "(", 255);
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r3);
    });
    set(r0, "-v2lh", function f121(r2, r3) {
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "+Dqv=(", r2, 16777215, amount(r3) / 100);
    });
    set(r0, "*HC0}", function f122(r2, r3) {
      let r4;
      r4 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
      set(r4, "=", amount(get(r4, "=")) - amount(call(read(clip, "Math"), "floor", amount(get(r4, "=")) * amount(r3) / 100)));
      set(r4, "0", amount(get(r4, "0")) - amount(call(read(clip, "Math"), "floor", amount(get(r4, "0")) * amount(r3) / 100)));
      set(r4, ")", amount(get(r4, ")")) - amount(call(read(clip, "Math"), "floor", amount(get(r4, ")")) * amount(r3) / 100)));
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r4);
    });
    set(r0, "=3Jqd", function f123(r2, r3, r4, r5) {
      let r6, r7, r8, s0, r9, r10;
      r6 = 0;
      r7 = 0;
      r8 = 0;
      s0 = amount(add(r2, r5)) > 100;
      if (!(amount(add(r2, r5)) > 100)) {
        s0 = amount(add(r3, r5)) > 100;
      }
      if (!s0) {
        s0 = amount(add(r4, r5)) > 100;
      }
      if (s0) {
        r6 = -99;
        r7 = -99;
        r8 = -99;
        if (amount(r2) > amount(r3)) {
          s0 = r2;
        } else {
          s0 = r3;
        }
        r9 = s0;
        if (amount(r9) > amount(r4)) {
          s0 = r9;
        } else {
          s0 = r4;
        }
        r9 = s0;
        if (r9 == r2) {
          r6 = 0;
        }
        if (r9 == r3) {
          r7 = 0;
        }
        if (r9 == r5) {
          r8 = 0;
        }
        r10 = 100 - amount(r9);
        s0 = amount(r6) > 0;
        if (!(amount(r6) > 0)) {
          s0 = amount(r6) < 0;
        }
        if (s0) {
          r6 = call(read(clip, "Math"), "round", (1 - amount(add(r2, r10)) / 100) * 255);
        }
        s0 = amount(r7) > 0;
        if (!(amount(r7) > 0)) {
          s0 = amount(r7) < 0;
        }
        if (s0) {
          r7 = call(read(clip, "Math"), "round", (1 - amount(add(r3, r10)) / 100) * 255);
        }
        s0 = amount(r8) > 0;
        if (!(amount(r8) > 0)) {
          s0 = amount(r8) < 0;
        }
        if (s0) {
          r8 = call(read(clip, "Math"), "round", (1 - amount(add(r4, r10)) / 100) * 255);
        }
        return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", { "=": r6, "0": r7, ")": r8 });
      } else {
        r6 = call(read(clip, "Math"), "round", (1 - amount(add(r2, r5)) / 100) * 255);
        r7 = call(read(clip, "Math"), "round", (1 - amount(add(r3, r5)) / 100) * 255);
        r8 = call(read(clip, "Math"), "round", (1 - amount(add(r4, r5)) / 100) * 255);
        return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", { "=": r6, "0": r7, ")": r8 });
      }
    });
    r0 = function f124() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "(Xt", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "(Xt"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(B+[0", function f125(r2, r3, r4) {
      return call(call(r2, "split", r3), "join", r4);
    });
    r0 = function f126() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "+43N", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "+43N"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "1U;0", function f127(r2, r3, r4, r5, r6) {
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
    set(r0, "-A=)", function f128(r2, r3, r4) {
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
    set(r0, "=4H0", function f129(r2, r3, r4, r5, r6) {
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
    r0 = function f130(r2, r3, r4, r5) {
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
    set(r1, "*QP3L", function f131(r2) {
      return { "((": amount(get(this, "+Y")) * (1 - amount(r2)) + amount(get(this, "*5")) * amount(r2), ")(": amount(get(this, ",Y")) * (1 - amount(r2)) + amount(get(this, "+5")) * amount(r2) };
    });
    set(r1, "+Y", null);
    set(r1, ",Y", null);
    r0 = function f132(r3, r4, r5, r6, r7, r8) {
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
      callSuper(f132, this, t2, t1, r6, r7);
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
    set(r1, "7DDwp", function f133(r2, r3, r4, r5) {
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
    set(r1, "{)H0", function f134(r2, r3) {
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
    set(r1, "-{rzg", function f135() {
      if (get(this, "+Hp()") == null) {
        set(this, "+Hp()", call(this, "clone"));
      }
    });
    set(r1, "9T54", function f136() {
      call(this, "dispose");
      if (get(this, "+Hp()") != null) {
        call(get(this, "+Hp()"), "dispose");
      }
      call(get(this, "-iB="), "removeMovieClip");
    });
    set(r1, ",R", null);
    set(r1, "3+YQ}", function f137() {
      let t1, t2;
      t1 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"));
      t2 = get(this, "+Hp()");
      call(this, "draw", t2, t1);
    });
    set(r1, "-iB=", null);
    set(r1, "(j;o7", function f138(r2, r3) {
      set(get(this, "-iB="), "_x", r2);
      set(get(this, "-iB="), "_y", r3);
    });
    r0 = function f139(r3, r4, r5, r6) {
      let r7;
      callSuper(f139, this, r3, r4, r5, true, 0, r6);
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
    set(r0, ";EWdZ", function f140() {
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
    set(r1, "9T54", function f141() {
      call(get(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), " ]55"), "remove", this);
      call(this, "dispose");
    });
    set(r1, "2VhU6", null);
    set(r1, "87vE7(", function f142() {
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
    set(r0, "__constructs__", ["-5;Q", "=i{J"]);
    set(r0, "=i{J", function f143(r2, r3, r4, r5) {
      let t1;
      t1 = ["=i{J", 1, r2, r3, r4, r5];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "-5;Q", function f144(r2, r3) {
      let t1;
      t1 = ["-5;Q", 0, r2, r3];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    r0 = create(read(clip, "Object"));
    write(clip, ")qF[", r0);
    set(r0, "__ename__", [")qF["]);
    set(r0, "__constructs__", ["756X", ",=ya", ";31a", ";IL3{"]);
    t23 = [";IL3{", 3];
    set(t23, "__enum__", r0);
    set(t23, "toString", read(clip, ")PVyX"));
    set(r0, ";IL3{", t23);
    t24 = ["756X", 0];
    set(t24, "__enum__", r0);
    set(t24, "toString", read(clip, ")PVyX"));
    set(r0, "756X", t24);
    t25 = [";31a", 2];
    set(t25, "__enum__", r0);
    set(t25, "toString", read(clip, ")PVyX"));
    set(r0, ";31a", t25);
    t26 = [",=ya", 1];
    set(t26, "__enum__", r0);
    set(t26, "toString", read(clip, ")PVyX"));
    set(r0, ",=ya", t26);
    r0 = function f145(r2) {
      call(get(read(clip, " D(1"), "]{i"), "(H5 S", 16777215);
      set(read(clip, "44{N"), "(K", this);
      set(this, "-iB=", r2);
      set(this, "32", create(get(read(clip, "9K"), "+7U K"), r2));
      set(this, ";+", call(get(this, "32"), "*=_p_", "mcBg", get(read(clip, "44{N"), "4MvcB")));
      call(read(clip, "}-VbH"), "5nwDR", false);
    };
    write(clip, "44{N", r0);
    set(r0, "__name__", ["44{N"]);
    set(r0, "__interfaces__", [read(clip, "7Pm20(")]);
    implement(r0, read(clip, "7Pm20("));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(K", null);
    set(r1, "0ujk=(", function f146() {
      set(this, " 6e=i", +amount(get(this, " 6e=i")) + 1);
      set(this, "=kIA", get(read(clip, ")qF["), ",=ya"));
      call(get(this, "0*G{7("), "-_uu0");
      set(this, "0*G{7(", null);
      call(this, ",U30w");
    });
    set(r1, ";+", null);
    set(r1, "]]M)", null);
    set(r1, "2h+", null);
    set(r1, "}2D*", null);
    set(r1, "32", null);
    set(r1, "8)yt", null);
    set(r1, "8Oqc2(", null);
    set(r1, "-n63L", function f147(r2, r3) {
      return get(get(this, "]]M)"), add(amount(r2) * amount(get(read(clip, "*r"), "70fd")), r3));
    });
    set(r1, "{C0z_", function f148(r2, r3) {
      let r4, r5, r6, t1, s0;
      r4 = 0;
      r5 = get(this, "=} 1");
      while (amount(r4) < amount(get(r5, "length"))) {
        turn();
        r6 = get(r5, r4);
        r4 = +amount(r4) + 1;
        t1 = get(r6, "6MQB") == r2;
        s0 = t1;
        if (t1) {
          s0 = get(r6, "+h9w3") == r3;
        }
        if (s0) {
          return r6;
        }
      }
      call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "CARD NOT FOUND!!!", { "fileName": "Game.hx", "lineNumber": 359, "className": "Game", "methodName": "getCard" });
      return null;
    });
    set(r1, ";AH0", null);
    set(r1, "=} 1", null);
    set(r1, "60gp7(", null);
    set(r1, "2SqPh", function f149() {
      let r2, r3, r0, r4, r5, r6, r7, r8;
      set(this, ";AH0", []);
      set(this, "]]M)", []);
      r2 = 0;
      r3 = get(read(clip, "*r"), "+9fc");
      while (amount(r2) < amount(r3)) {
        turn();
        r0 = r2;
        r2 = +amount(r0) + 1;
        r4 = r0;
        set(get(this, ";AH0"), r4, []);
        r5 = 0;
        r6 = get(read(clip, "*r"), "70fd");
        while (amount(r5) < amount(r6)) {
          turn();
          r0 = r5;
          r5 = +amount(r0) + 1;
          r7 = r0;
          r8 = call(get(this, "32"), "*=_p_", "mcBut", get(read(clip, "44{N"), "4MvcB"));
          set(r8, "_x", call(read(clip, "*r"), " B00", r4));
          set(r8, "_y", call(read(clip, "*r"), "(B00", r7));
          call(get(this, "]]M)"), "push", r8);
          set(r8, "_visible", false);
          if (call(read(clip, "}-VbH"), "+4Z+[")) {
            set(get(r8, "smc"), "onPress", callValue(function f150(v9, v10_6, v11_7) {
              return function f151() {
                return callValue(v9, v10_6, v11_7);
              };
            }, callValue(read(clip, "]6=8H("), ";S[{T", this), r4, r7));
          }
        }
      }
      r2 = call(get(this, "32"), "*=_p_", "mcBoard", get(read(clip, "44{N"), "4MvcB"));
      set(r2, "_y", get(read(clip, "*r"), "*OA"));
      call(r2, "gotoAndStop", add(get(this, "5,F"), 1));
    });
    set(r1, "+={Rd", function f152() {
      call(read(clip, "}-VbH"), "4[K{k", get(this, "8Oqc2("));
      set(this, "=kIA", get(read(clip, ")qF["), ";IL3{"));
      set(this, "}2D*", 0);
    });
    set(r1, "{+Sn=", function f153() {
      let r2, r3, r4;
      r2 = 0;
      r3 = get(this, "=} 1");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        call(r4, "]L,PR");
      }
    });
    set(r1, "(dm3b", function f154() {
      let t1, s0;
      if (get(this, " 6e=i") != amount(get(read(clip, "*r"), "+rehW")) * 2) {
        t1 = call(read(clip, "}-VbH"), "+4Z+[");
        s0 = t1;
        if (t1) {
          s0 = !call(read(clip, "}-VbH"), "9UeAW");
        }
        if (s0) {
          s0 = call(read(clip, "}-VbH"), "4mok0");
        }
        if (s0) {
          set(this, "=kIA", get(read(clip, ")qF["), "756X"));
          call(this, "{+Sn=");
          call(this, ",U30w", 0);
        } else {
          set(this, "=kIA", get(read(clip, ")qF["), ",=ya"));
        }
      } else {
        call(this, "+={Rd");
        return undefined;
      }
    });
    set(r1, ";6aj0(", function f155() {
      let r2, r3, r4, r5, t1, t2, r0, r6, r7, r8, r9;
      r2 = [];
      r3 = [];
      r4 = 0;
      while (amount(r4) < 3) {
        turn();
        r0 = r4;
        r4 = +amount(r0) + 1;
        r5 = r0;
        call(r2, "push", []);
      }
      r4 = 0;
      r5 = get(read(clip, "*r"), "+rehW");
      while (amount(r4) < amount(r5)) {
        turn();
        r0 = r4;
        r4 = +amount(r0) + 1;
        r6 = r0;
        call(r3, "insert", call(read(clip, "3Wt"), "random", add(get(r3, "length"), 1)), amount(r6) % 3);
      }
      r4 = 0;
      r5 = get(read(clip, "*r"), "+rehW");
      while (amount(r4) < amount(r5)) {
        turn();
        r0 = r4;
        r4 = +amount(r0) + 1;
        r6 = r0;
        r7 = get(r3, r6);
        r8 = 0;
        while (amount(r8) < amount(get(r2, "length"))) {
          turn();
          r9 = get(r2, r8);
          r8 = +amount(r8) + 1;
          r7 = amount(add(r7, 1)) % 3;
          call(r9, "push", r7);
        }
      }
      t1 = call(read(clip, "3Wt"), "random", 100000);
      t2 = read(clip, "[Zk");
      return call(t2, "-5;Q", r2, t1);
    });
    set(r1, "5lRyE(", function f156() {
      let r2, r3, r4, r5, r6, r7;
      set(this, "60gp7(", 0);
      r2 = 15;
      r3 = (amount(get(read(clip, "*r"), "=OA")) - (amount(get(get(this, "=} 1"), "length")) * amount(get(read(clip, "*r"), "-2=Q)(")) + 2 * amount(r2))) / (amount(get(get(this, "=} 1"), "length")) - 1);
      r3 = call(read(clip, "Math"), "min", r3, 16);
      r2 = (amount(get(read(clip, "*r"), "=OA")) - (amount(get(get(this, "=} 1"), "length")) * amount(get(read(clip, "*r"), "-2=Q)(")) + (amount(get(get(this, "=} 1"), "length")) - 1) * amount(r3))) * 0.5;
      r4 = 0;
      r5 = 0;
      r6 = get(this, "=} 1");
      while (amount(r5) < amount(get(r6, "length"))) {
        turn();
        r7 = get(r6, r5);
        r5 = +amount(r5) + 1;
        call(r7, "(_70(", add(r2, amount(add(get(read(clip, "*r"), "-2=Q)("), r3)) * amount(r4)));
        r4 = +amount(r4) + 1;
      }
    });
    set(r1, "0D 6", function f157() {
      let r2, r3;
      r2 = get(this, "=kIA");
      r3 = get(r2, 1);
      if (r3 === 0) {
        call(this, "27uBn");
      } else if (r3 === 2) {
        call(this, "55pHn");
      } else if (r3 === 3) {
        call(this, ")(7)H");
      }
      call(this, "3tTGL");
      call(this, "[ij;9");
    });
    set(r1, "+oD9l", function f158(r2, r3) {
      let r4, r5, r6, r7, r8, r9, s0, s2, r10, r11, r12, r13, r14, r15, r0, r16;
      r4 = r3;
      r5 = get(r4, 1);
      if (r5 === 0) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        set(this, "8)yt", r2);
        if (get(this, "8)yt")) {
          call(read(clip, "}-VbH"), "0UN5I", get(get(read(clip, "*r"), "1B)SZ"), 0), get(get(read(clip, "*r"), "1B)SZ"), 1));
        } else {
          call(read(clip, "}-VbH"), "0UN5I", get(get(read(clip, "*r"), "1B)SZ"), 1), get(get(read(clip, "*r"), "1B)SZ"), 0));
        }
        s0 = this;
        if (get(this, "8)yt")) {
          s2 = 0;
        } else {
          s2 = 1;
        }
        set(s0, "5,F", s2);
        set(this, "2h+", 1);
        set(this, " 6e=i", 0);
        call(this, "2SqPh");
        r7 = create(get(read(clip, "9K"), "3xyY"), r6);
        r8 = [];
        r9 = 0;
        r10 = get(read(clip, "*r"), "+9fc");
        while (amount(r9) < amount(r10)) {
          turn();
          r0 = r9;
          r9 = +amount(r0) + 1;
          r11 = r0;
          r12 = 0;
          r13 = get(read(clip, "*r"), "70fd");
          while (amount(r12) < amount(r13)) {
            turn();
            r0 = r12;
            r12 = +amount(r0) + 1;
            r14 = r0;
            call(r8, "push", { "((": r11, ")(": r14 });
          }
        }
        r9 = 0;
        r10 = 0;
        r11 = get(r5, 0);
        while (amount(r10) < amount(get(r11, "length"))) {
          turn();
          r12 = get(r11, r10);
          r10 = +amount(r10) + 1;
          r0 = amount(get(r7, "}O,A")) * 16807 % 2147483647;
          set(r7, "}O,A", r0);
          r13 = (r0 & 1073741823) % amount(get(r8, "length"));
          r14 = get(r8, r13);
          call(r8, "splice", r13, 1);
          if (r9 == 5) {
            s0 = 1;
          } else {
            s0 = 2;
          }
          r15 = s0;
          r16 = create(read(clip, "=i{J"), r12, r15, r9);
          call(r16, "6f_Ry", get(r14, "(("), get(r14, ")("));
          r9 = +amount(r9) + 1;
        }
        set(this, "=} 1", []);
        r10 = 0;
        r11 = 0;
        r12 = get(r5, add(get(this, "5,F"), 1));
        while (amount(r11) < amount(get(r12, "length"))) {
          turn();
          r13 = get(r12, r11);
          r11 = +amount(r11) + 1;
          r14 = create(read(clip, "=i{J"), r13, get(this, "5,F"), r10);
          r15 = 4;
          set(get(r14, "-iB="), "_x", r15);
          set(get(r14, "-iB="), "_y", get(read(clip, "*r"), "2+OdA("));
          r10 = +amount(r10) + 1;
          call(get(this, "=} 1"), "push", r14);
          if (!call(read(clip, "}-VbH"), "+4Z+[")) {
            call(r14, "1]51");
          }
        }
        call(this, "5lRyE(");
        call(this, ",U30w");
        call(this, "(dm3b");
      } else if (r5 === 1) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        r7 = get(r4, 4);
        r8 = get(r4, 5);
        set(this, "=kIA", get(read(clip, ")qF["), ";31a"));
        r9 = null;
        if (r2) {
          r9 = call(this, "{C0z_", r5, r6);
          call(get(this, "=} 1"), "remove", r9);
          call(this, "5lRyE(");
          if (!call(read(clip, "}-VbH"), "+4Z+[")) {
            call(r9, "[aS=p");
          }
        } else {
          r9 = create(read(clip, "=i{J"), r5, 1 - amount(get(this, "5,F")), r6);
          set(get(r9, "-iB="), "_x", amount(get(read(clip, "*r"), "=OA")) * 0.5 - amount(get(read(clip, "*r"), "-2=Q)(")) * 0.5);
          set(get(r9, "-iB="), "_y", 0 - amount(get(read(clip, "*r"), "3NYC0(")));
        }
        call(this, " kenX", r9, r7, r8);
      }
    });
    set(r1, "+Du}V", function f159() {
      call(this, "(dm3b");
    });
    set(r1, "4fHu{", function f160() {
      call(this, "(dm3b");
    });
    set(r1, "8Z[e,(", function f161(r2) {
    });
    set(r1, "5,F", null);
    set(r1, " kenX", function f162(r2, r3, r4) {
      set(this, "0*G{7(", r2);
      if (call(read(clip, "}-VbH"), "9UeAW")) {
        call(r2, "6f_Ry", r3, r4);
        call(this, "0ujk=(");
        return undefined;
      } else {
        call(read(clip, "}-VbH"), "5nwDR", true);
        set(this, "=kIA", get(read(clip, ")qF["), ";31a"));
        set(this, "}2D*", 0);
        call(r2, "12D0", r3, r4);
        call(r2, "6f_Ry", r3, r4);
      }
    });
    set(r1, " 6e=i", null);
    set(r1, "03pQ8", function f163(r2, r3) {
      call(get(get(this, "]]M)"), add(amount(r2) * amount(get(read(clip, "*r"), "70fd")), r3)), "removeMovieClip");
    });
    set(r1, "[v,g5", function f164() {
      let r2, r3, r4;
      r2 = 0;
      r3 = get(this, "=} 1");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        call(r4, "6vB=");
      }
      set(this, "0*G{7(", null);
      call(get(get(read(clip, "9K"), "53kZ-("), ";+d+M"), "=t4lR", get(this, ";+"));
      r2 = 0;
      r3 = get(this, "]]M)");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        set(r4, "_visible", false);
      }
    });
    set(r1, "-iB=", null);
    set(r1, "9{l7U", function f165(r2) {
      let r3, r4, r5;
      call(r2, "6vB=");
      set(this, "0*G{7(", r2);
      call(this, ",U30w", 1);
      r3 = 0;
      r4 = get(this, "]]M)");
      while (amount(r3) < amount(get(r4, "length"))) {
        turn();
        r5 = get(r4, r3);
        r3 = +amount(r3) + 1;
        set(r5, "_visible", true);
      }
    });
    set(r1, ";S[{T", function f166(r2, r3) {
      let r4, r5, t1, t2, r6;
      r4 = 0;
      r5 = get(this, "=} 1");
      while (amount(r4) < amount(get(r5, "length"))) {
        turn();
        r6 = get(r5, r4);
        r4 = +amount(r4) + 1;
        call(r6, "*P+m9(");
      }
      r4 = 0;
      r5 = get(this, "]]M)");
      while (amount(r4) < amount(get(r5, "length"))) {
        turn();
        r6 = get(r5, r4);
        r4 = +amount(r4) + 1;
        set(r6, "_visible", false);
      }
      t1 = call(read(clip, "[Zk"), "=i{J", get(get(this, "0*G{7("), "6MQB"), get(get(this, "0*G{7("), "+h9w3"), r2, r3);
      t2 = read(clip, "}-VbH");
      call(t2, ";ptpb", t1);
      call(this, "[v,g5");
    });
    set(r1, "0*G{7(", null);
    set(r1, "=kIA", null);
    set(r1, ")(7)H", function f167() {
      set(this, "}2D*", add(get(this, "}2D*"), 0.02 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      if (!(amount(get(this, "}2D*")) < 1)) {
        call(read(clip, "}-VbH"), "7T4cF(");
      }
    });
    set(r1, "[ij;9", function f168() {
      let r2, r3, r4, r5;
      set(this, "60gp7(", call(read(clip, "Math"), "min", add(get(this, "60gp7("), amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")) * 0.1), 1));
      r2 = 0.5 - amount(call(read(clip, "Math"), "cos", amount(get(this, "60gp7(")) * 3.14)) * 0.5;
      r3 = 0;
      r4 = get(this, "=} 1");
      while (amount(r3) < amount(get(r4, "length"))) {
        turn();
        r5 = get(r4, r3);
        r3 = +amount(r3) + 1;
        call(r5, "4u=dZ", r2);
      }
    });
    set(r1, ",U30w", function f169(r2) {
      let r3, r4, r5, r6, r7, r8, r9, s0, r0, r10, r11, r12, r13, r14;
      r3 = "";
      r4 = 0;
      r5 = 0;
      r6 = 0;
      r7 = 0;
      r8 = 0;
      r9 = get(read(clip, "*r"), "+9fc");
      while (amount(r8) < amount(r9)) {
        turn();
        r0 = r8;
        r8 = +amount(r0) + 1;
        r10 = r0;
        r11 = 0;
        r12 = get(read(clip, "*r"), "70fd");
        while (amount(r11) < amount(r12)) {
          turn();
          r0 = r11;
          r11 = +amount(r0) + 1;
          r13 = r0;
          r14 = get(get(get(this, ";AH0"), r10), r13);
          if (get(r14, "*J}8)") == get(this, "5,F")) {
            r4 = +amount(r4) + 1;
            r6 = add(r6, add(get(r14, "+h9w3"), 1));
          }
          if (get(r14, "*J}8)") == 1 - amount(get(this, "5,F"))) {
            r5 = +amount(r5) + 1;
            r7 = add(r7, add(get(r14, "+h9w3"), 1));
          }
        }
      }
      s0 = r4 != null;
      if (r4 != null) {
        s0 = r5 != null;
      }
      if (s0) {
        r3 = toText(r3) + ("<div class=\"score0\">" + toText(r4) + " (" + toText(r6) + ")</div>");
        r3 = toText(r3) + ("<div class=\"score1\">" + toText(r5) + " (" + toText(r7) + ")</div>");
      }
      if (get(this, "=kIA") == get(read(clip, ")qF["), "756X")) {
        r8 = r2;
        if (r8 == 0) {
          r3 = toText(r3) + "<p>Choisissez une carte élément.</p>";
        } else if (r8 == 1) {
          r3 = toText(r3) + "<p>Placez la carte sur le plateau.</p>";
        }
      }
      set(this, "8Oqc2(", null);
      r4 = add(r4, amount(r6) * 0.01);
      r5 = add(r5, amount(r7) * 0.01);
      if (r4 != r5) {
        set(this, "8Oqc2(", amount(r4) > amount(r5));
      }
      call(read(clip, "}-VbH"), "+*[ W", r3);
    });
    set(r1, "27uBn", function f170() {
      if (get(this, "0*G{7(") != null) {
        call(get(this, "0*G{7("), "21SSP");
      }
    });
    set(r1, "3tTGL", function f171() {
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
    set(r1, "55pHn", function f172() {
      set(this, "}2D*", call(read(clip, "Math"), "min", add(get(this, "}2D*"), 0.1 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))), 1));
      call(get(this, "0*G{7("), "4u=dZ", get(this, "}2D*"));
      if (get(this, "}2D*") == 1) {
        call(this, "0ujk=(");
        call(read(clip, "}-VbH"), "5nwDR", false);
      }
    });
    r0 = function f173(r2, r3, r4) {
      set(this, "-iB=", call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcCard", get(read(clip, "44{N"), "=RMp1")));
      set(this, "6MQB", r2);
      set(this, "+h9w3", r4);
      set(this, "*J}8)", r3);
      set(get(this, "-iB="), "_power", add(r4, 1));
      call(this, "[aS=p");
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(this, "-iB="), 2, 1, 0);
    };
    write(clip, "=i{J", r0);
    set(r0, "__name__", ["=i{J"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "]L,PR", function f174() {
      let t1, t2, t3, t4, t5;
      t1 = callValue(read(clip, "]6=8H("), "6vB=", this);
      t2 = callValue(read(clip, "]6=8H("), "3i*B5", this);
      t3 = callValue(read(clip, "]6=8H("), "==Uf7", this);
      t4 = get(this, "-iB=");
      t5 = get(get(read(clip, "9K"), "53kZ-("), ";+d+M");
      call(t5, "6-Vs*(", t4, t3, t2, t1);
    });
    set(r1, "[aS=p", function f175() {
      call(get(this, "-iB="), "gotoAndStop", add(get(this, "*J}8)"), 1));
      call(get(get(this, "-iB="), "smc"), "gotoAndStop", add(get(this, "6MQB"), 1));
    });
    set(r1, "*J}8)", null);
    set(r1, "=Yp(A(", function f176(r2) {
      call(this, "4ERhG");
      set(this, "*J}8)", r2);
      call(get(this, "-iB="), "gotoAndStop", add(get(this, "*J}8)"), 1));
    });
    set(r1, "-_uu0", function f177() {
      let r2, r3, r4, r5, r6, r7, s0, t1;
      r2 = 0;
      r3 = get(read(clip, "*r"), "*e[");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        r5 = add(get(this, "5R"), get(r4, 0));
        r6 = add(get(this, "6R"), get(r4, 1));
        r7 = get(get(get(get(read(clip, "44{N"), "(K"), ";AH0"), r5), r6);
        s0 = r7 != null;
        if (r7 != null) {
          s0 = get(r7, "*J}8)") != get(this, "*J}8)");
        }
        if (s0) {
          if (get(this, "6MQB") == amount(add(get(r7, "6MQB"), 1)) % 3) {
            call(r7, "=Yp(A(", get(this, "*J}8)"));
          }
          t1 = get(this, "6MQB") == get(r7, "6MQB");
          s0 = t1;
          if (t1) {
            s0 = amount(get(this, "+h9w3")) > amount(get(r7, "+h9w3"));
          }
          if (s0) {
            call(r7, "=Yp(A(", get(this, "*J}8)"));
          }
        }
      }
    });
    set(r1, "4ERhG", function f178() {
      let r2;
      r2 = call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "fxFlash", get(read(clip, "44{N"), "5;OW;"));
      set(r2, "_x", get(get(this, "-iB="), "_x"));
      set(r2, "_y", get(get(this, "-iB="), "_y"));
      set(r2, "blendMode", "add");
    });
    set(r1, "}E*w1", function f179() {
      let r2, r3, r4, r5, r6, r0, r7, r8, r9, r10, r11, r12;
      call(this, "4ERhG");
      r2 = 32;
      r3 = 5;
      r4 = add(get(get(this, "-iB="), "_x"), amount(get(read(clip, "*r"), "-2=Q)(")) * 0.5);
      r5 = add(get(get(this, "-iB="), "_y"), amount(get(read(clip, "*r"), "3NYC0(")) * 0.5);
      r6 = 0;
      while (amount(r6) < amount(r2)) {
        turn();
        r0 = r6;
        r6 = +amount(r0) + 1;
        r7 = r0;
        r8 = create(read(clip, "6U2T"));
        set(r8, "((", add(get(get(this, "-iB="), "_x"), amount(call(read(clip, "Math"), "random")) * amount(get(read(clip, "*r"), "-2=Q)("))));
        set(r8, ")(", add(get(get(this, "-iB="), "_y"), amount(call(read(clip, "Math"), "random")) * amount(get(read(clip, "*r"), "3NYC0("))));
        r9 = amount(get(r8, "((")) - amount(r4);
        r10 = amount(get(r8, ")(")) - amount(r5);
        r11 = call(read(clip, "Math"), "atan2", r10, r9);
        r12 = call(read(clip, "Math"), "sqrt", amount(r9) * amount(r9) + amount(r10) * amount(r10));
        set(r8, "[b", amount(call(read(clip, "Math"), "cos", r11)) * amount(r12));
        set(r8, "]b", amount(call(read(clip, "Math"), "sin", r11)) * amount(r12));
        set(r8, "+{eA+", 0.8);
        set(r8, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 20);
        call(r8, "4u=dZ");
      }
    });
    set(r1, "21SSP", function f180() {
      let t1, t2, r2, t3, t4;
      t1 = call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcSpark", get(read(clip, "44{N"), "5;OW;"));
      t2 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
      r2 = create(t2, t1);
      set(r2, "((", add(get(get(this, "-iB="), "_x"), amount(call(read(clip, "Math"), "random")) * amount(get(read(clip, "*r"), "-2=Q)("))));
      set(r2, ")(", add(get(get(this, "-iB="), "_y"), amount(call(read(clip, "Math"), "random")) * amount(get(read(clip, "*r"), "3NYC0("))));
      set(r2, "(KpGn", 0 - (0.1 + amount(call(read(clip, "Math"), "random")) * 0.1));
      set(r2, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 12);
      set(r2, "849kV", 0);
      set(get(r2, "-iB="), "blendMode", "add");
      t3 = add(call(read(clip, "3Wt"), "random", get(get(r2, "-iB="), "_totalframes")), 1);
      t4 = get(r2, "-iB=");
      call(t4, "gotoAndPlay", t3);
      set(r2, "+{eA+", 0.97);
      set(r2, "]b", 0 - amount(call(read(clip, "Math"), "random")));
      set(get(r2, "-iB="), "_rotation", amount(call(read(clip, "Math"), "random")) * 360);
      set(r2, "6b", (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 15);
      return r2;
    });
    set(r1, "12D0", function f181(r2, r3) {
      let t1, t2, t3, t4, t5;
      t1 = call(read(clip, "*r"), "(B00", r3);
      t2 = call(read(clip, "*r"), " B00", r2);
      t3 = get(get(this, "-iB="), "_y");
      t4 = get(get(this, "-iB="), "_x");
      t5 = get(get(read(clip, "9K"), "53kZ-("), "*]Z2M");
      set(this, "7*Xf6", create(t5, t4, t3, t2, t1));
      set(this, "}SYp5", call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcCardShade", get(read(clip, "44{N"), "=RMp1")));
      set(get(this, "}SYp5"), "_x", get(get(this, "-iB="), "_x"));
      set(get(this, "}SYp5"), "_y", get(get(this, "-iB="), "_y"));
      call(get(get(read(clip, "44{N"), "(K"), "32"), "08M8", get(this, "-iB="));
    });
    set(r1, "(_70(", function f182(r2) {
      set(this, "7*Xf6", create(get(get(read(clip, "9K"), "53kZ-("), "*]Z2M"), get(get(this, "-iB="), "_x"), get(read(clip, "*r"), "2+OdA("), r2, get(read(clip, "*r"), "2+OdA(")));
    });
    set(r1, "1]51", function f183() {
      call(get(this, "-iB="), "gotoAndStop", 4);
    });
    set(r1, "6f_Ry", function f184(r2, r3) {
      set(this, "5R", r2);
      set(this, "6R", r3);
      set(get(get(get(read(clip, "44{N"), "(K"), ";AH0"), get(this, "5R")), get(this, "6R"), this);
      call(get(read(clip, "44{N"), "(K"), "03pQ8", get(this, "5R"), get(this, "6R"));
      if (get(this, "}SYp5") == null) {
        set(get(this, "-iB="), "_x", call(read(clip, "*r"), " B00", get(this, "5R")));
        set(get(this, "-iB="), "_y", call(read(clip, "*r"), "(B00", get(this, "6R")));
      }
    });
    set(r1, "+h9w3", null);
    set(r1, "5R", null);
    set(r1, "6R", null);
    set(r1, "-iB=", null);
    set(r1, "6vB=", function f185() {
      let r2, r3, r4;
      set(get(this, "-iB="), "filters", []);
      r2 = 0;
      r3 = get(get(read(clip, "44{N"), "(K"), "=} 1");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        call(get(get(read(clip, "44{N"), "(K"), "32"), "08M8", get(r4, "-iB="));
      }
    });
    set(r1, "3i*B5", function f186() {
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(this, "-iB="), 4, 4, 16777215);
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(this, "-iB="), 10, 1, 16777215);
      call(get(get(read(clip, "44{N"), "(K"), "32"), "08M8", get(this, "-iB="));
    });
    set(r1, "==Uf7", function f187() {
      call(get(read(clip, "44{N"), "(K"), "9{l7U", this);
    });
    set(r1, "}SYp5", null);
    set(r1, "7*Xf6", null);
    set(r1, "6MQB", null);
    set(r1, "*P+m9(", function f188() {
      call(get(get(read(clip, "9K"), "53kZ-("), ";+d+M"), "=t4lR", get(this, "-iB="));
    });
    set(r1, "4u=dZ", function f189(r2) {
      let r3, r4, t1, r5, r0, r6;
      r3 = get(get(this, "-iB="), "_x");
      r4 = get(get(this, "}SYp5"), "_y");
      set(get(this, "-iB="), "_x", amount(get(get(this, "7*Xf6"), "+Y")) * (1 - amount(r2)) + amount(get(get(this, "7*Xf6"), "*5")) * amount(r2));
      set(get(this, "-iB="), "_y", amount(get(get(this, "7*Xf6"), ",Y")) * (1 - amount(r2)) + amount(get(get(this, "7*Xf6"), "+5")) * amount(r2));
      if (get(this, "}SYp5") != null) {
        set(get(this, "}SYp5"), "_x", get(get(this, "-iB="), "_x"));
        set(get(this, "}SYp5"), "_y", get(get(this, "-iB="), "_y"));
        t1 = get(this, "-iB=");
        set(t1, "_y", amount(get(t1, "_y")) - amount(call(read(clip, "Math"), "sin", amount(r2) * 3.14)) * 50);
        r5 = 0;
        while (amount(r5) < 3) {
          turn();
          r0 = r5;
          r5 = +amount(r0) + 1;
          r6 = r0;
          call(this, "21SSP");
        }
        if (r2 == 1) {
          call(get(this, "}SYp5"), "removeMovieClip");
          set(this, "}SYp5", null);
          call(this, "}E*w1");
        }
        set(this, "[b", amount(get(get(this, "-iB="), "_x")) - amount(r3));
        set(this, "]b", amount(get(get(this, "}SYp5"), "_y")) - amount(r4));
      }
    });
    set(r1, "[b", null);
    set(r1, "]b", null);
    r0 = get(read(clip, "[8X6+"), "7]AJ");
    call(r0, "__init", clip);
    set(read(clip, "[8X6+"), "MovieClip", get(read(clip, "_global"), "MovieClip"));
    set(read(clip, "[8X6+"), "TextField", get(read(clip, "_global"), "TextField"));
    set(get(read(clip, "[8X6+"), "text"), "StyleSheet", get(get(read(clip, "_global"), "TextField"), "StyleSheet"));
    write(clip, "__eval", function f190(r2) {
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
      set(read(clip, "*r"), "-2=Q)(", 37);
      set(read(clip, "*r"), "3NYC0(", 46);
      set(read(clip, "*r"), "+PACN", 10);
      set(read(clip, "*r"), "]A1Yt", 8);
      set(read(clip, "*r"), "+D{t*", 13);
      set(read(clip, "*r"), "{vD77", 13);
      set(read(clip, "*r"), "2+OdA(", 242);
      set(read(clip, "*r"), "1B)SZ", [52224, 8913066]);
      set(read(clip, "*r"), "+9fc", 6);
      set(read(clip, "*r"), "70fd", 4);
      set(read(clip, "*r"), "+rehW", 8);
      set(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), "(,JNq", false);
      set(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), " ]55", create(read(clip, "Array")));
      set(read(clip, "44{N"), "4MvcB", 0);
      set(read(clip, "44{N"), "=RMp1", 2);
      set(read(clip, "44{N"), "5;OW;", 3);
    } catch (error) {
      r0 = caught(error);
      call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
    }
  },
];

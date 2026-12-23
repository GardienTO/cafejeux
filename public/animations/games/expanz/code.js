// Généré depuis expanz.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, argumentsOf, call, callSuper, callSuperMethod, callValue, caught, create, extend, get, implement, namesOf, read, remove, removeSprite, set, toText, turn, typeOf, write,
}) => [
  // sprite 25, frame 11
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 42, frame 31
  function (clip) {
    clip.stop();
  },
  // main, frame 1
  function (clip) {
    let r1, r2, t1, s0, r0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17, t18, t19, t20, t21, t22;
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
    write(clip, "4rH6a", r0);
    set(r0, "__name__", ["4rH6a"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, ";Bkn9", function f12(r2) {
      return call(read(clip, "_global"), "escape", r2);
    });
    set(r0, "+M;(j", function f13(r2) {
      return call(read(clip, "_global"), "unescape", r2);
    });
    set(r0, "2*3q", function f14(r2) {
      return call(call(call(call(call(call(r2, "split", "&"), "join", "&amp;"), "split", "<"), "join", "&lt;"), "split", ">"), "join", "&gt;");
    });
    set(r0, "{+M,2", function f15(r2) {
      return call(call(call(call(call(call(r2, "split", "&gt;"), "join", ">"), "split", "&lt;"), "join", "<"), "split", "&amp;"), "join", "&");
    });
    set(r0, "[qvZt", function f16(r2, r3) {
      let t1, s0;
      t1 = !(amount(get(r2, "length")) < amount(get(r3, "length")));
      s0 = t1;
      if (t1) {
        s0 = call(r2, "substr", 0, get(r3, "length")) == r3;
      }
      return s0;
    });
    set(r0, ")-B9J", function f17(r2, r3) {
      let r4, r5, s0;
      r4 = get(r3, "length");
      r5 = get(r2, "length");
      s0 = !(amount(r5) < amount(r4));
      if (!(amount(r5) < amount(r4))) {
        s0 = call(r2, "substr", amount(r5) - amount(r4), r4) == r3;
      }
      return s0;
    });
    set(r0, "9LZa5", function f18(r2, r3) {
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
    set(r0, "]oME1", function f19(r2) {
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
    set(r0, "{GzF5", function f20(r2) {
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
    set(r0, "=mFB", function f21(r2) {
      let t1, t2;
      t1 = call(read(clip, "4rH6a"), "{GzF5", r2);
      t2 = read(clip, "4rH6a");
      return call(t2, "]oME1", t1);
    });
    set(r0, "7nC=", function f22(r2, r3, r4) {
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
    set(r0, " SD5", function f23(r2, r3, r4) {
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
    set(r0, "}wUHz", function f24(r2, r3, r4) {
      return call(call(r2, "split", r3), "join", r4);
    });
    set(r0, "[+5", function f25(r2, r3) {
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
    set(r0, " NS0", function f26(r2, r3) {
      return call(r2, "cca", r3);
    });
    set(r0, "[QvC-", function f27(r2) {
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
    r0 = function f28() {
    };
    write(clip, "96nT}", r0);
    set(r0, "__name__", ["96nT}"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "5sgUD(", function f29(r2, r3) {
      return call(get(this, "hasOwnProperty"), "call", r2, r3);
    });
    set(r0, "+Da3+", function f30(r2, r3) {
      return get(r2, r3);
    });
    set(r0, ")BnwT", function f31(r2, r3, r4) {
      set(r2, r3, r4);
    });
    set(r0, "8VmMl", function f32(r2, r3, r4) {
      return call(r3, "apply", r2, r4);
    });
    set(r0, "6cXX(", function f33(r2) {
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
    set(r0, ")otIJ", function f34(r2) {
      let s0;
      s0 = typeOf(r2) == "function";
      if (typeOf(r2) == "function") {
        s0 = get(r2, "__name__") == null;
      }
      return s0;
    });
    set(r0, "4-v40", function f35(r2, r3) {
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
    set(r0, ";VOZn", function f36(r2, r3) {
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
    set(r0, "+WZ;m", function f37(r2) {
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
    set(r0, "7t4B (", function f38(r2, r3) {
      if (call(get(this, "hasOwnProperty"), "call", r2, r3) == true) {
        remove(r2, r3);
        return true;
      } else {
        return false;
      }
    });
    set(r0, "+QD*", function f39(r2) {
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
    set(r0, "+okqK(", function f40(v1) {
      return function f41() {
        return callValue(v1, argumentsOf(arguments, f41));
      };
    });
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
    r0 = function f42() {
      set(this, ")", "");
    };
    write(clip, "[vXe-", r0);
    set(r0, "__name__", ["[vXe-"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*](", function f43(r2) {
      set(this, ")", add(get(this, ")"), r2));
    });
    set(r1, "5b)fM", function f44(r2) {
      set(this, ")", add(get(this, ")"), call(read(clip, "String"), "fromCharCode", r2)));
    });
    set(r1, "]}gvR", function f45(r2, r3, r4) {
      set(this, ")", add(get(this, ")"), call(r2, "substr", r3, r4)));
    });
    set(r1, ")", null);
    set(r1, "toString", function f46() {
      return get(this, ")");
    });
    r0 = create(read(clip, "Object"));
    write(clip, "[Zk", r0);
    set(r0, "__ename__", ["[Zk"]);
    set(r0, "__constructs__", ["-5;Q", "4ooDJ", "+iq95"]);
    set(r0, "+iq95", function f47(r2) {
      let t1;
      t1 = ["+iq95", 2, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "-5;Q", function f48(r2, r3) {
      let t1;
      t1 = ["-5;Q", 0, r2, r3];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "4ooDJ", function f49(r2, r3) {
      let t1;
      t1 = ["4ooDJ", 1, r2, r3];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    r0 = function f50() {
    };
    write(clip, "=(,aA", r0);
    set(r0, "__name__", ["=(,aA"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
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
    r0 = function f51(r3) {
      callSuper(f51, this, r3);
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
    set(r1, "9T54", function f52() {
      callSuperMethod(f52, this, "9T54");
    });
    set(r1, "4vK_Q", function f53(r2) {
      set(this, "6x9p", r2);
      set(get(this, "-iB="), "_alpha", get(this, "6x9p"));
    });
    set(r1, ";)bt5", null);
    set(r1, "2VhU6", null);
    set(r1, "+7{{r", function f54(r2, r3, r4) {
      let r5, r6;
      if (r4 == null) {
        r4 = 1 / 0;
      }
      r5 = amount(get(r2, "((")) - amount(get(this, "(("));
      r6 = amount(get(r2, ")(")) - amount(get(this, ")("));
      set(this, "[b", add(get(this, "[b"), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r5) * amount(r3), r4)));
      set(this, "]b", add(get(this, "]b"), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r6) * amount(r3), r4)));
    });
    set(r1, "87vE7(", function f55() {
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
        callSuperMethod(f55, this, "87vE7(");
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
    r0 = function f56(r2, r3, r4, r5) {
      set(this, "+-(0", r2);
      set(this, "((", r3);
      set(this, ")(", r4);
      set(this, "*J}8)", r5);
    };
    write(clip, "+V+K", r0);
    set(r0, "__name__", ["+V+K"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "5P+(", null);
    set(r1, "6P+(", null);
    set(r1, "-,=)", function f57(r2) {
      let r3, r4, r5, r6, r7, r8, r0, r9, r10, r11, r12, r13, r14, t1, t2, r15, t3, t4;
      if (get(this, "*J}8)") != null) {
        set(this, "*J}8)", null);
        set(this, "{9,B", r2);
        r3 = call(get(this, "+-(0"), "9dEy_", get(this, "{9,B"));
        call(r3, "*](", this);
        if (call(read(clip, "}-VbH"), "9UeAW")) {
          return undefined;
        } else {
          r4 = get(r3, "]a=ui");
          r5 = amount(add(get(this, "(("), 0.5)) * amount(get(read(clip, "=(,aA"), "4bqds"));
          r6 = amount(add(get(this, ")("), 0.5)) * amount(get(read(clip, "=(,aA"), "4bqds"));
          r7 = amount(call(read(clip, "Math"), "random")) * 6.28;
          r8 = 0;
          while (amount(r8) < amount(r4)) {
            turn();
            r0 = r8;
            r8 = +amount(r0) + 1;
            r9 = r0;
            r10 = add(amount(r9) / amount(r4) * 6.28 + amount(call(read(clip, "Math"), "random")) * 0.2, r7);
            r11 = call(read(clip, "Math"), "cos", r10);
            r12 = call(read(clip, "Math"), "sin", r10);
            r13 = 0.5 + amount(call(read(clip, "Math"), "random")) * 2;
            r14 = 8;
            t1 = call(get(get(this, "+-(0"), "32"), "*=_p_", "partLight", get(read(clip, "44{N"), "5;OW;"));
            t2 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
            r15 = create(t2, t1);
            set(r15, "((", add(r5, amount(r11) * amount(r14)));
            set(r15, ")(", add(r6, amount(r12) * amount(r14)));
            set(r15, "[b", amount(r11) * amount(r13));
            set(r15, "]b", amount(r12) * amount(r13));
            set(r15, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 10);
            call(r15, "3BjX_", 100 + amount(call(read(clip, "Math"), "random")) * 100);
            set(r15, "849kV", 0);
            set(r15, "+{eA+", 0.92);
            set(r15, ";)bt5", 6);
            t3 = add(call(read(clip, "3Wt"), "random", 2), 1);
            t4 = get(r15, "-iB=");
            call(t4, "gotoAndPlay", t3);
          }
          r8 = call(get(get(this, "+-(0"), "32"), "*=_p_", "mcTwinkle", get(read(clip, "44{N"), "5;OW;"));
          set(r8, "_x", r5);
          set(r8, "_y", r6);
        }
      } else {
        return undefined;
      }
    });
    set(r1, "7QUc)(", null);
    set(r1, "8F_O1", function f58() {
      set(this, "98L", get(get(get(get(this, "+-(0"), ";AH0"), amount(get(this, ")(")) - 1), get(this, "((")));
      set(this, "7QUc)(", get(get(get(get(this, "+-(0"), ";AH0"), add(get(this, ")("), 1)), get(this, "((")));
      set(this, "[B-5", get(get(get(get(this, "+-(0"), ";AH0"), get(this, ")(")), amount(get(this, "((")) - 1));
      set(this, "-7k65", get(get(get(get(this, "+-(0"), ";AH0"), get(this, ")(")), add(get(this, "(("), 1)));
    });
    set(r1, ",fyRI", null);
    set(r1, "*J}8)", null);
    set(r1, "+-(0", null);
    set(r1, ",tOFI(", function f59() {
      let r2, r3;
      r2 = get(this, "{9,B");
      r3 = 1;
      if (get(get(this, "98L"), "{9,B") == r2) {
        r3 = add(r3, 1);
      }
      if (get(get(this, "-7k65"), "{9,B") == r2) {
        r3 = add(r3, 2);
      }
      if (get(get(this, "7QUc)("), "{9,B") == r2) {
        r3 = add(r3, 4);
      }
      if (get(get(this, "[B-5"), "{9,B") == r2) {
        r3 = add(r3, 8);
      }
      return r3;
    });
    set(r1, "]Ik H", function f60() {
      return get(this, "]*u;C");
    });
    set(r1, "=QySK(", function f61() {
      let r2, r3, s0, r4, r5;
      label7: {
        set(this, ",fyRI", true);
        r2 = create(read(clip, "0d2T"));
        if (get(this, "*J}8)") == null) {
          r3 = get(this, "98L");
          s0 = r3 != null;
          if (r3 != null) {
            s0 = !get(r3, ",fyRI");
          }
          if (s0) {
            s0 = get(r3, "*J}8)") != null;
          }
          label1: {
            if (s0) {
              r4 = call(call(r3, "=QySK("), "iterator");
              for (;;) {
                turn();
                if (call(r4, "1ll a")) {
                  r5 = call(r4, "7Y-7");
                  call(r2, "*](", r5);
                } else {
                  break label1;
                }
              }
            }
          }
          r3 = get(this, "[B-5");
          s0 = r3 != null;
          if (r3 != null) {
            s0 = !get(r3, ",fyRI");
          }
          if (s0) {
            s0 = get(r3, "*J}8)") != null;
          }
          label3: {
            if (s0) {
              r4 = call(call(r3, "=QySK("), "iterator");
              for (;;) {
                turn();
                if (call(r4, "1ll a")) {
                  r5 = call(r4, "7Y-7");
                  call(r2, "*](", r5);
                } else {
                  break label3;
                }
              }
            }
          }
          r3 = get(this, "-7k65");
          s0 = r3 != null;
          if (r3 != null) {
            s0 = !get(r3, ",fyRI");
          }
          if (s0) {
            s0 = get(r3, "*J}8)") != null;
          }
          label5: {
            if (s0) {
              r4 = call(call(r3, "=QySK("), "iterator");
              for (;;) {
                turn();
                if (call(r4, "1ll a")) {
                  r5 = call(r4, "7Y-7");
                  call(r2, "*](", r5);
                } else {
                  break label5;
                }
              }
            }
          }
          r3 = get(this, "7QUc)(");
          s0 = r3 != null;
          if (r3 != null) {
            s0 = !get(r3, ",fyRI");
          }
          if (s0) {
            s0 = get(r3, "*J}8)") != null;
          }
          if (s0) {
            r4 = call(call(r3, "=QySK("), "iterator");
            for (;;) {
              turn();
              if (call(r4, "1ll a")) {
                r5 = call(r4, "7Y-7");
                call(r2, "*](", r5);
              } else {
                break label7;
              }
            }
          }
        } else {
          call(r2, "*](", this);
          r3 = get(this, "98L");
          s0 = r3 != null;
          if (r3 != null) {
            s0 = !get(r3, ",fyRI");
          }
          if (s0) {
            s0 = get(r3, "*J}8)") == get(this, "*J}8)");
          }
          label9: {
            if (s0) {
              r4 = call(call(r3, "=QySK("), "iterator");
              for (;;) {
                turn();
                if (call(r4, "1ll a")) {
                  r5 = call(r4, "7Y-7");
                  call(r2, "*](", r5);
                } else {
                  break label9;
                }
              }
            }
          }
          r3 = get(this, "[B-5");
          s0 = r3 != null;
          if (r3 != null) {
            s0 = !get(r3, ",fyRI");
          }
          if (s0) {
            s0 = get(r3, "*J}8)") == get(this, "*J}8)");
          }
          label11: {
            if (s0) {
              r4 = call(call(r3, "=QySK("), "iterator");
              for (;;) {
                turn();
                if (call(r4, "1ll a")) {
                  r5 = call(r4, "7Y-7");
                  call(r2, "*](", r5);
                } else {
                  break label11;
                }
              }
            }
          }
          r3 = get(this, "-7k65");
          s0 = r3 != null;
          if (r3 != null) {
            s0 = !get(r3, ",fyRI");
          }
          if (s0) {
            s0 = get(r3, "*J}8)") == get(this, "*J}8)");
          }
          label13: {
            if (s0) {
              r4 = call(call(r3, "=QySK("), "iterator");
              for (;;) {
                turn();
                if (call(r4, "1ll a")) {
                  r5 = call(r4, "7Y-7");
                  call(r2, "*](", r5);
                } else {
                  break label13;
                }
              }
            }
          }
          r3 = get(this, "7QUc)(");
          s0 = r3 != null;
          if (r3 != null) {
            s0 = !get(r3, ",fyRI");
          }
          if (s0) {
            s0 = get(r3, "*J}8)") == get(this, "*J}8)");
          }
          label15: {
            if (s0) {
              r4 = call(call(r3, "=QySK("), "iterator");
              for (;;) {
                turn();
                if (call(r4, "1ll a")) {
                  r5 = call(r4, "7Y-7");
                  call(r2, "*](", r5);
                } else {
                  break label15;
                }
              }
            }
          }
        }
      }
      return r2;
    });
    set(r1, "6Y]FA(", function f62() {
      call(get(this, "2aXj1"), "removeMovieClip");
      set(this, "2aXj1", null);
    });
    set(r1, "70ttG(", function f63() {
      call(get(this, "}StDC"), "removeMovieClip");
      set(this, "}StDC", null);
    });
    set(r1, "-t[ks", function f64() {
      call(this, "70ttG(");
    });
    set(r1, "[B-5", null);
    set(r1, "7hlq=", null);
    set(r1, "2aXj1", null);
    set(r1, "]*u;C", null);
    set(r1, "}StDC", null);
    set(r1, "-7k65", null);
    set(r1, "7v=)}", function f65(r2) {
      set(this, "2aXj1", call(get(get(this, "+-(0"), "32"), "*=_p_", "croix", get(read(clip, "44{N"), ")WvcB")));
      set(get(this, "2aXj1"), "_x", amount(get(this, "((")) * amount(get(read(clip, "=(,aA"), "4bqds")) + amount(get(read(clip, "=(,aA"), "4bqds")) / 2);
      set(get(this, "2aXj1"), "_y", amount(get(this, ")(")) * amount(get(read(clip, "=(,aA"), "4bqds")) + amount(get(read(clip, "=(,aA"), "4bqds")) / 2);
      call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(this, "2aXj1"), get(get(read(clip, "=(,aA"), " y4C4"), r2));
    });
    set(r1, "5BRv6", function f66() {
      set(this, "}StDC", call(get(get(this, "+-(0"), "32"), "*=_p_", "glowanim", get(read(clip, "44{N"), ")WvcB")));
      set(get(this, "}StDC"), "_x", amount(get(this, "((")) * amount(get(read(clip, "=(,aA"), "4bqds")) + amount(get(read(clip, "=(,aA"), "4bqds")) / 2);
      set(get(this, "}StDC"), "_y", amount(get(this, ")(")) * amount(get(read(clip, "=(,aA"), "4bqds")) + amount(get(read(clip, "=(,aA"), "4bqds")) / 2);
      set(get(this, "}StDC"), "blendMode", "add");
    });
    set(r1, "4[bj9", function f67() {
      call(this, "5BRv6");
    });
    set(r1, "{9,B", null);
    set(r1, "toString", function f68() {
      return "Cell " + toText(get(this, "((")) + "," + toText(get(this, ")("));
    });
    set(r1, "98L", null);
    set(r1, "((", null);
    set(r1, ")(", null);
    r0 = function f69(r2, r3) {
      set(this, "9]A", r2);
      set(this, "2KA", r3);
    };
    write(clip, "-UHXC", r0);
    set(r0, "__name__", ["-UHXC"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1ll a", function f70() {
      return amount(get(this, "9]A")) < amount(get(this, "2KA"));
    });
    set(r1, "2KA", null);
    set(r1, "9]A", null);
    set(r1, "7Y-7", function f71() {
      let r0;
      r0 = get(this, "9]A");
      set(this, "9]A", +amount(r0) + 1);
      return r0;
    });
    r0 = function f72() {
      set(this, "length", 0);
    };
    write(clip, "0d2T", r0);
    set(r0, "__name__", ["0d2T"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*](", function f73(r2) {
      let r3;
      r3 = [r2];
      if (get(this, "1") == null) {
        set(this, "1", r3);
      } else {
        set(get(this, ";"), 1, r3);
      }
      set(this, ";", r3);
      set(this, "length", +amount(get(this, "length")) + 1);
    });
    set(r1, "+tq5)", function f74() {
      set(this, "1", null);
      set(this, ";", null);
      set(this, "length", 0);
    });
    set(r1, "8UMQ(", function f75(r2) {
      let r3, r4, r5;
      r3 = create(read(clip, "0d2T"));
      r4 = get(this, "1");
      while (r4 != null) {
        turn();
        r5 = get(r4, 0);
        r4 = get(r4, 1);
        if (callValue(r2, r5)) {
          call(r3, "*](", r5);
        }
      }
      return r3;
    });
    set(r1, "5qt3+", function f76() {
      let s0;
      if (get(this, "1") == null) {
        s0 = null;
      } else {
        s0 = get(get(this, "1"), 0);
      }
      return s0;
    });
    set(r1, "1", null);
    set(r1, "6k9+D", function f77() {
      return get(this, "1") == null;
    });
    set(r1, "iterator", function f78() {
      return { "1": get(this, "1"), "1ll a": function f79() {
        return get(this, "1") != null;
      }, "7Y-7": function f80() {
        let r2;
        if (get(this, "1") != null) {
          r2 = get(get(this, "1"), 0);
          set(this, "1", get(get(this, "1"), 1));
          return r2;
        } else {
          return null;
        }
      } };
    });
    set(r1, ",QC3", function f81(r2) {
      let r3, r4, r5;
      r3 = create(read(clip, "[vXe-"));
      r4 = true;
      r5 = get(this, "1");
      while (r5 != null) {
        turn();
        if (r4) {
          r4 = false;
        } else {
          set(r3, ")", add(get(r3, ")"), r2));
        }
        set(r3, ")", add(get(r3, ")"), get(r5, 0)));
        r5 = get(r5, 1);
      }
      return get(r3, ")");
    });
    set(r1, "0f 5", function f82() {
      let s0;
      if (get(this, ";") == null) {
        s0 = null;
      } else {
        s0 = get(get(this, ";"), 0);
      }
      return s0;
    });
    set(r1, "length", null);
    set(r1, "(KA", function f83(r2) {
      let r3, r4, r5;
      r3 = create(read(clip, "0d2T"));
      r4 = get(this, "1");
      while (r4 != null) {
        turn();
        r5 = get(r4, 0);
        r4 = get(r4, 1);
        call(r3, "*](", callValue(r2, r5));
      }
      return r3;
    });
    set(r1, "1AF", function f84() {
      let r2;
      if (get(this, "1") != null) {
        r2 = get(get(this, "1"), 0);
        set(this, "1", get(get(this, "1"), 1));
        if (get(this, "1") == null) {
          set(this, ";", null);
        }
        set(this, "length", +amount(get(this, "length")) - 1);
        return r2;
      } else {
        return null;
      }
    });
    set(r1, "push", function f85(r2) {
      let r3;
      r3 = [r2, get(this, "1")];
      set(this, "1", r3);
      if (get(this, ";") == null) {
        set(this, ";", r3);
      }
      set(this, "length", +amount(get(this, "length")) + 1);
    });
    set(r1, ";", null);
    set(r1, "0ENPA", function f86(r2) {
      let r3, r4;
      r3 = null;
      r4 = get(this, "1");
      while (r4 != null) {
        turn();
        if (get(r4, 0) != r2) {
          r3 = r4;
          r4 = get(r4, 1);
        } else {
          if (r3 == null) {
            set(this, "1", get(r4, 1));
          } else {
            set(r3, 1, get(r4, 1));
          }
          if (get(this, ";") == r4) {
            set(this, ";", r3);
          }
          set(this, "length", +amount(get(this, "length")) - 1);
          return true;
        }
      }
      return false;
    });
    set(r1, "toString", function f87() {
      let r2, r3, r4;
      r2 = create(read(clip, "[vXe-"));
      r3 = true;
      r4 = get(this, "1");
      set(r2, ")", toText(get(r2, ")")) + "{");
      while (r4 != null) {
        turn();
        if (r3) {
          r3 = false;
        } else {
          set(r2, ")", toText(get(r2, ")")) + ", ");
        }
        set(r2, ")", add(get(r2, ")"), call(read(clip, "3Wt"), "+_PpF", get(r4, 0))));
        r4 = get(r4, 1);
      }
      set(r2, ")", toText(get(r2, ")")) + "}");
      return get(r2, ")");
    });
    r0 = create(read(clip, "Object"));
    write(clip, ")fNkE", r0);
    set(r0, "__ename__", [")fNkE"]);
    set(r0, "__constructs__", ["1fsHM", "}E_]", "1+cdJ(", "-9l7M", "]lMII(", "[lR }", "4}]cH(", "[Xj;M", "=52Bs"]);
    t16 = ["-9l7M", 3];
    set(t16, "__enum__", r0);
    set(t16, "toString", read(clip, ")PVyX"));
    set(r0, "-9l7M", t16);
    set(r0, "4}]cH(", function f88(r2) {
      let t1;
      t1 = ["4}]cH(", 6, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "[Xj;M", function f89(r2) {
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
    r0 = function f90() {
    };
    write(clip, "]RN]", r0);
    set(r0, "__name__", ["]RN]"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "++,6L(", function f91(r2) {
      if (get(r2, "__enum__") == null) {
        return get(r2, "__class__");
      } else {
        return null;
      }
    });
    set(r0, "}SH}_", function f92(r2) {
      return get(r2, "__enum__");
    });
    set(r0, "[Zeb+(", function f93(r2) {
      return get(r2, "__super__");
    });
    set(r0, "6ocfS", function f94(r2) {
      let r3;
      if (r2 != null) {
        r3 = get(r2, "__name__");
        return call(r3, "join", ".");
      } else {
        return null;
      }
    });
    set(r0, "5T}-0", function f95(r2) {
      let r3;
      r3 = get(r2, "__ename__");
      return call(r3, "join", ".");
    });
    set(r0, "*GzG8", function f96(r2) {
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
    set(r0, "9h6 t", function f97(r2) {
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
    set(r0, " }ng5(", function f98(r2, r3) {
      let r4;
      if (r2 != read(clip, "Array")) {
        r4 = { "__constructor__": r2, "__proto__": get(r2, "prototype") };
        call(r2, "apply", r4, r3);
        return r4;
      } else {
        return create(read(clip, "Array"));
      }
    });
    set(r0, "9wMk-", function f99(r2) {
      let r3;
      if (r2 != read(clip, "Array")) {
        r3 = create(get(read(clip, "_global"), "Object"));
        set(r3, "__proto__", get(r2, "prototype"));
        return r3;
      } else {
        return create(read(clip, "Array"));
      }
    });
    set(r0, "63{I8(", function f100(r2, r3, r4) {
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
    set(r0, "9fOzy", function f101(r2, r3, r4) {
      let r5;
      r5 = get(get(r2, "__constructs__"), r3);
      if (r5 != null) {
        return call(read(clip, "]RN]"), "63{I8(", r2, r5, r4);
      } else {
        throw toText(r3) + " is not a valid enum constructor index";
      }
    });
    set(r0, "0UBUS", function f102(r2) {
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
    set(r0, "1lns}", function f103(r2) {
      let r3;
      r3 = call(read(clip, "96nT}"), "6cXX(", r2);
      call(r3, "remove", "__name__");
      call(r3, "remove", "__interfaces__");
      call(r3, "remove", "__super__");
      return r3;
    });
    set(r0, "9}mjJ(", function f104(r2) {
      let r3;
      r3 = get(r2, "__constructs__");
      return call(r3, "copy");
    });
    set(r0, "]*4Go", function f105(r2) {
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
    set(r0, ";m,6N", function f106(r2, r3) {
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
    set(r0, "(NZS)", function f107(r2) {
      return get(r2, 0);
    });
    set(r0, "4-N85(", function f108(r2) {
      return call(r2, "+wgt5", 2);
    });
    set(r0, "3;KGG(", function f109(r2) {
      return get(r2, 1);
    });
    r0 = function f110() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "1v", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "1v"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "*nJ9-", function f111(r2) {
      return get(r2, 1);
    });
    r0 = function f112() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "73m", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "73m"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "2K", function f113(r2, r3, r4) {
      let t1, t2;
      t1 = call(read(clip, "Math"), "max", r2, r3);
      t2 = read(clip, "Math");
      return call(t2, "min", t1, r4);
    });
    set(r0, ")GiA", function f114(r2, r3) {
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
    set(r0, "0Yj1", function f115(r2, r3) {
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
    set(r0, "=7I", function f116(r2, r3) {
      let t1, t2, t3, t4;
      t1 = call(read(clip, "Math"), "random");
      t2 = read(clip, "Math");
      t3 = amount(call(t2, "pow", t1, r3)) * amount(r2);
      t4 = read(clip, "3Wt");
      return call(t4, "9n6", t3);
    });
    r0 = function f117() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "75+O", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "75+O"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "}1A{_", function f118(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "sqrt", amount(r4) * amount(r4) + amount(r5) * amount(r5));
    });
    set(r0, ")153L", function f119(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "atan2", r5, r4);
    });
    set(r0, "=0rPi", function f120(r2, r3) {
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
    r0 = function f121() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "0[Y", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "0[Y"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "{SXC{", function f122(r2) {
      return { "=": r2 >> 16, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "4bfMH(", function f123(r2) {
      return get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, "2ya 0(", function f124(r2) {
      return { "(": r2 >>> 24, "=": r2 >> 16 & 255, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "{mMU7(", function f125(r2) {
      return get(r2, "(") << 24 | get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, ";CYOh", function f126(r2, r3, r4, r5) {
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
    set(r0, "(H5 S", function f127(r2, r3, r4) {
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
    set(r0, "+Dqv=(", function f128(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r7);
    });
    set(r0, "}*Hki", function f129(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))), "(": call(read(clip, "3Wt"), "9n6", amount(get(r5, "(")) * amount(r4) + amount(get(r6, "(")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r7);
    });
    set(r0, "82z7S", function f130(r2) {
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
    set(r0, ",JBe0", function f131(r2, r3) {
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
    set(r0, "[YZ3L", function f132(r2) {
      return "#" + toText(call(read(clip, "4rH6a"), "[+5", r2));
    });
    set(r0, "+0Un*(", function f133(r2, r3, r4, r5) {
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
    set(r0, "(DLf0(", function f134(r2) {
      let r3;
      r3 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r2);
      set(r3, "(", 255);
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r3);
    });
    set(r0, "-v2lh", function f135(r2, r3) {
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "+Dqv=(", r2, 16777215, amount(r3) / 100);
    });
    set(r0, "*HC0}", function f136(r2, r3) {
      let r4;
      r4 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
      set(r4, "=", amount(get(r4, "=")) - amount(call(read(clip, "Math"), "floor", amount(get(r4, "=")) * amount(r3) / 100)));
      set(r4, "0", amount(get(r4, "0")) - amount(call(read(clip, "Math"), "floor", amount(get(r4, "0")) * amount(r3) / 100)));
      set(r4, ")", amount(get(r4, ")")) - amount(call(read(clip, "Math"), "floor", amount(get(r4, ")")) * amount(r3) / 100)));
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r4);
    });
    set(r0, "=3Jqd", function f137(r2, r3, r4, r5) {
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
    r0 = function f138() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "(Xt", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "(Xt"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(B+[0", function f139(r2, r3, r4) {
      return call(call(r2, "split", r3), "join", r4);
    });
    r0 = function f140() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "+43N", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "+43N"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "1U;0", function f141(r2, r3, r4, r5, r6) {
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
    set(r0, "-A=)", function f142(r2, r3, r4) {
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
    set(r0, "=4H0", function f143(r2, r3, r4, r5, r6) {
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
    r0 = function f144(r2, r3, r4, r5) {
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
    set(r1, "*QP3L", function f145(r2) {
      return { "((": amount(get(this, "+Y")) * (1 - amount(r2)) + amount(get(this, "*5")) * amount(r2), ")(": amount(get(this, ",Y")) * (1 - amount(r2)) + amount(get(this, "+5")) * amount(r2) };
    });
    set(r1, "+Y", null);
    set(r1, ",Y", null);
    r0 = function f146(r2, r3) {
      let t1, t2, t3;
      set(this, "+-(0", r2);
      set(this, "{9,B", r3);
      set(this, "*J}8)", null);
      set(this, "5", create(read(clip, "0d2T")));
      set(this, "]a=ui", get(read(clip, "638J"), "9M;U("));
      set(this, "9I*", create(get(get(read(clip, "[8X6+"), "}ZF-m"), "BitmapData"), get(read(clip, "44{N"), "=OA"), get(read(clip, "44{N"), "*OA"), true, 0));
      set(this, "-iB=", call(get(get(this, "+-(0"), "32"), "18wU*", get(read(clip, "44{N"), "4h3tb")));
      set(this, "]*u;C", call(create(get(read(clip, "9K"), "+7U K"), get(this, "-iB=")), "18wU*", 0));
      call(get(this, "]*u;C"), "attachBitmap", get(this, "9I*"), 0);
      set(this, "]xii)", 0);
      call(this, "-XKrG(", 1);
      t1 = call(this, "[3r2L(");
      t2 = get(this, "]*u;C");
      t3 = get(get(read(clip, "9K"), "53kZ-("), "0[Y");
      call(t3, "(H5 S", t2, t1, -200);
    };
    write(clip, "638J", r0);
    set(r0, "__name__", ["638J"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*](", function f147(r2) {
      call(this, ")dbe+");
      call(get(this, "5"), "*](", r2);
    });
    set(r1, "[6BVG(", null);
    set(r1, "9I*", null);
    set(r1, "(__a)(", null);
    set(r1, "+M -)", function f148() {
      return get(this, "5");
    });
    set(r1, "2_N,U", function f149() {
      call(get(this, "+-(0"), "5Hy6b", 0);
    });
    set(r1, ")dbe+", function f150() {
      set(this, "(__a)(", null);
    });
    set(r1, "7nIs-", null);
    set(r1, "*J}8)", null);
    set(r1, "1FeS5", function f151() {
      let r2, r3, r4, r5, r6, r7, r8;
      r2 = call(this, "4 ETZ");
      r3 = 0;
      r4 = get(call(get(this, "+-(0"), "9dEy_", !get(this, "{9,B")), "*J}8)");
      r5 = 0;
      while (amount(r5) < amount(get(r2, "length"))) {
        turn();
        r6 = get(r2, r5);
        r5 = +amount(r5) + 1;
        r7 = 0;
        while (amount(r7) < amount(get(r6, "length"))) {
          turn();
          r8 = get(r6, r7);
          r7 = +amount(r7) + 1;
          if (get(r8, "*J}8)") != r4) {
            r3 = +amount(r3) + 1;
          } else {
            break;
          }
        }
      }
      return r3;
    });
    set(r1, "]xii)", null);
    set(r1, "2Y}RG", function f152(r2) {
      let r3, r4, t1, t2, r5, r6, r7;
      r3 = call(this, "4 ETZ");
      r4 = call(this, "[3r2L(");
      set(this, "*J}8)", r2);
      t1 = call(read(clip, "Math"), "min", 100 / amount(get(get(r3, r2), "length")), get(read(clip, "638J"), "9M;U("));
      t2 = read(clip, "3Wt");
      set(this, "]a=ui", call(t2, "9n6", t1));
      r5 = 0;
      r6 = get(r3, r2);
      while (amount(r5) < amount(get(r6, "length"))) {
        turn();
        r7 = get(r6, r5);
        r5 = +amount(r5) + 1;
        call(r7, "-,=)", get(this, "{9,B"));
      }
      set(this, "7nIs-", { "+M": call(this, "[3r2L("), "2O": r4, "}2D*": 0 });
      if (call(read(clip, "}-VbH"), "9UeAW")) {
        set(get(this, "7nIs-"), "}2D*", 1);
      }
      call(this, "-XKrG(", 1);
    });
    set(r1, "+-(0", null);
    set(r1, "[3r2L(", function f153() {
      if (get(this, "*J}8)") != null) {
        return get(get(read(clip, "=(,aA"), ";_}q-("), get(this, "*J}8)"));
      } else if (get(this, "{9,B")) {
        return 13421823;
      } else {
        return 16764108;
      }
    });
    set(r1, "70ttG(", function f154() {
      let r2, r3;
      r2 = call(get(this, "5"), "iterator");
      while (call(r2, "1ll a")) {
        turn();
        r3 = call(r2, "7Y-7");
        call(r3, "70ttG(");
      }
    });
    set(r1, "[RYh0", function f155() {
      call(get(this, "[6BVG("), "stop");
      call(get(get(this, "+-(0"), "+}B("), "0ENPA", get(this, "[6BVG("));
    });
    set(r1, "-t[ks", function f156(r2) {
      call(get(this, "+-(0"), "4a7}l");
    });
    set(r1, "]0SNe", function f157() {
      let r2, t1, s0;
      if (amount(get(get(this, "5"), "length")) > 0) {
        r2 = call(this, "4 ETZ");
        if (call(this, "1FeS5") != 0) {
          call(get(this, "+-(0"), "5Hy6b", 2);
        } else {
          t1 = call(read(clip, "}-VbH"), "4mok0");
          s0 = t1;
          if (t1) {
            s0 = !get(get(this, "+-(0"), ";KbsD");
          }
          if (s0) {
            call(read(clip, "}-VbH"), ";ptpb");
          }
          return undefined;
        }
      } else {
        call(get(this, "+-(0"), "5Hy6b", 1);
      }
    });
    set(r1, "5", null);
    set(r1, "]a=ui", null);
    set(r1, "]*u;C", null);
    set(r1, "4 ETZ", function f158() {
      let r2, r3, r4, r5, r6, r0;
      if (get(this, "(__a)(") == null) {
        call(get(this, "+-(0"), "=t544");
        r2 = create(read(clip, "Array"));
        r3 = 0;
        r4 = get(read(clip, "=(,aA"), "1B)SZ");
        while (amount(r3) < amount(r4)) {
          turn();
          r0 = r3;
          r3 = +amount(r0) + 1;
          r5 = r0;
          set(r2, r5, create(read(clip, "Array")));
        }
        r3 = call(get(this, "5"), "iterator");
        while (call(r3, "1ll a")) {
          turn();
          r4 = call(r3, "7Y-7");
          r5 = call(call(r4, "=QySK("), "iterator");
          while (call(r5, "1ll a")) {
            turn();
            r6 = call(r5, "7Y-7");
            call(get(r2, get(r6, "*J}8)")), "push", r6);
          }
        }
        set(this, "(__a)(", r2);
        return r2;
      } else {
        return get(this, "(__a)(");
      }
    });
    set(r1, "-iB=", null);
    set(r1, "5BRv6", function f159() {
      let r2, r3;
      r2 = call(get(this, "5"), "iterator");
      while (call(r2, "1ll a")) {
        turn();
        r3 = call(r2, "7Y-7");
        call(r3, "5BRv6");
      }
    });
    set(r1, "24Zy0(", function f160() {
      let r2, r3, r4;
      r2 = create(read(clip, "0d2T"));
      r3 = call(get(this, "5"), "iterator");
      while (call(r3, "1ll a")) {
        turn();
        r4 = call(r3, "7Y-7");
        call(r2, "*](", get(call(r4, "]Ik H"), "0tJ"));
      }
      set(this, "[6BVG(", create(read(clip, "}C{z8"), this));
      call(get(get(this, "+-(0"), "+}B("), "*](", get(this, "[6BVG("));
    });
    set(r1, "4[bj9", function f161(r2) {
      let r3, r4, r5;
      r3 = get(call(this, "4 ETZ"), r2);
      r4 = 0;
      while (amount(r4) < amount(get(r3, "length"))) {
        turn();
        r5 = get(r3, r4);
        r4 = +amount(r4) + 1;
        call(get(this, "+-(0"), "9h+T}", get(r5, "(("), get(r5, ")("));
      }
      r4 = call(get(this, "5"), "iterator");
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
      }
    });
    set(r1, "{9,B", null);
    set(r1, "87vE7(", function f162() {
      let r2;
      if (get(this, "7nIs-") != null) {
        set(get(this, "7nIs-"), "}2D*", call(read(clip, "Math"), "min", add(get(get(this, "7nIs-"), "}2D*"), 0.2), 1));
        r2 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "+Dqv=(", get(get(this, "7nIs-"), "+M"), get(get(this, "7nIs-"), "2O"), get(get(this, "7nIs-"), "}2D*"));
        call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(this, "]*u;C"), r2, -200);
        if (get(get(this, "7nIs-"), "}2D*") == 1) {
          set(this, "7nIs-", null);
          return;
        }
      }
    });
    set(r1, "-XKrG(", function f163(r2) {
      let t1, t2, t3;
      set(get(this, "-iB="), "filters", []);
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(this, "-iB="), 6 * amount(r2), 2, 16777215, true);
      t1 = call(this, "[3r2L(");
      t2 = get(this, "-iB=");
      t3 = get(get(read(clip, "9K"), "53kZ-("), "+43N");
      call(t3, "1U;0", t2, 8 * amount(r2), 2, t1);
      call(get(get(this, "+-(0"), "32"), "08M8", get(this, "-iB="));
    });
    r0 = function f164(r2) {
      let r3;
      set(this, "-iB=", r2);
      set(this, "23ri)(", 0);
      set(this, "=yTeD", 0);
      set(this, "+}B(", create(read(clip, "0d2T")));
      set(this, "32", create(get(read(clip, "9K"), "+7U K"), r2));
      r3 = call(get(this, "32"), "*=_p_", "bground", get(read(clip, "44{N"), "4MvcB"));
      set(r3, "cacheAsBitmap", true);
      set(this, "026l5(", call(get(this, "32"), "18wU*", get(read(clip, "44{N"), "-dEfD")));
      set(this, ";KbsD", false);
      set(this, ",kz9r", false);
      set(this, "}XcJC", call(r2, "attachMovie", "circle", "circle", 15));
      set(get(this, "}XcJC"), "_x", 150);
      set(get(this, "}XcJC"), "_y", 150);
      call(get(this, "026l5("), "setMask", get(this, "}XcJC"));
      set(this, "4W2T(", create(read(clip, "638J"), this, true));
      set(this, "5W2T(", create(read(clip, "638J"), this, false));
      set(this, "}P4g(", false);
      call(read(clip, "}-VbH"), "5nwDR", false);
    };
    write(clip, "44{N", r0);
    set(r0, "__name__", ["44{N"]);
    set(r0, "__interfaces__", [read(clip, "7Pm20(")]);
    implement(r0, read(clip, "7Pm20("));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "*QP3L", function f165(r2) {
      return call(read(clip, "3Wt"), "9n6", amount(r2) / amount(get(read(clip, "=(,aA"), "4bqds")));
    });
    set(r1, "+}B(", null);
    set(r1, "4W2T(", null);
    set(r1, "5W2T(", null);
    set(r1, "]]M)", null);
    set(r1, "994N=(", function f166() {
      let t1, s0, r2, r3;
      if (call(read(clip, "}-VbH"), "9UeAW")) {
        return undefined;
      } else {
        t1 = get(get(this, "4W2T("), "*J}8)") != null;
        s0 = t1;
        if (!t1) {
          s0 = get(get(this, "5W2T("), "*J}8)") != null;
        }
        if (s0) {
          r2 = call(call(this, "9dEy_", get(this, "{9,B")), "1FeS5");
          r3 = call(call(this, "9dEy_", !get(this, "{9,B")), "1FeS5");
          if (add(r2, r3) == 0) {
            call(this, ",8lI;(");
            return;
          }
        }
      }
    });
    set(r1, ",8lI;(", function f167() {
      let r2, r3, r4, r5, r6;
      set(this, "23ri)(", 0);
      set(this, "=yTeD", 0);
      r2 = 0;
      r3 = get(this, ";AH0");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        r5 = 0;
        while (amount(r5) < amount(get(r4, "length"))) {
          turn();
          r6 = get(r4, r5);
          r5 = +amount(r5) + 1;
          if (get(r6, "{9,B") == get(this, "{9,B")) {
            set(this, "23ri)(", +amount(get(this, "23ri)(")) + 1);
          } else if (get(r6, "{9,B") == !get(this, "{9,B")) {
            set(this, "=yTeD", +amount(get(this, "=yTeD")) + 1);
          }
        }
      }
      if (get(this, "23ri)(") == get(this, "=yTeD")) {
        call(this, "4[K{k", null);
      } else {
        call(this, "4[K{k", amount(get(this, "23ri)(")) > amount(get(this, "=yTeD")));
      }
    });
    set(r1, "=t544", function f168() {
      let r2, r3, r4, r5, r6;
      r2 = 0;
      r3 = get(this, ";AH0");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        r5 = 0;
        while (amount(r5) < amount(get(r4, "length"))) {
          turn();
          r6 = get(r4, r5);
          r5 = +amount(r5) + 1;
          set(r6, ",fyRI", false);
        }
      }
    });
    set(r1, "4a7}l", function f169() {
      if (get(read(clip, "44{N"), "7hS2;")) {
        call(get(get(this, "243 v"), "9I*"), "fillRect", get(get(get(this, "243 v"), "9I*"), "rectangle"), 0);
      } else {
        return undefined;
      }
    });
    set(r1, "6p5aQ", function f170() {
      let r2, r3, r4, r5, r6, r0, r7, r8, r9, r10, r11, r12, r13, r14, r15, r16, r17, r18, r19, r20, r21;
      if (get(get(this, "026l5("), "9I*") == null) {
        set(get(this, "026l5("), "9I*", create(get(get(read(clip, "[8X6+"), "}ZF-m"), "BitmapData"), get(read(clip, "44{N"), "=OA"), get(read(clip, "44{N"), "*OA"), true, 0));
        call(get(this, "026l5("), "attachBitmap", get(get(this, "026l5("), "9I*"), 0);
      }
      r2 = call(get(this, "32"), "*=_p_", "token", 10);
      r3 = [];
      r4 = 0;
      r5 = get(read(clip, "=(,aA"), "-Wa[");
      while (amount(r4) < amount(r5)) {
        turn();
        r0 = r4;
        r4 = +amount(r0) + 1;
        r6 = r0;
        call(r3, "push", []);
      }
      r4 = 0;
      r5 = 0;
      r6 = get(read(clip, "=(,aA"), "-Wa[");
      while (amount(r5) < amount(r6)) {
        turn();
        r0 = r5;
        r5 = +amount(r0) + 1;
        r7 = r0;
        r8 = 0;
        r9 = get(read(clip, "=(,aA"), "-Wa[");
        while (amount(r8) < amount(r9)) {
          turn();
          r0 = r8;
          r8 = +amount(r0) + 1;
          r10 = r0;
          r11 = get(get(get(this, ";AH0"), r10), r7);
          r12 = 0;
          if (get(r11, "*J}8)") != null) {
            r12 = add(r12, get(r11, "*J}8)"));
          }
          if (get(r11, "{9,B") != null) {
            r12 = add(r12, 10);
          }
          if (r12 != get(get(get(this, "=SA"), r7), r10)) {
            set(get(get(this, "=SA"), r7), r10, r12);
            if (get(r11, "{9,B") == null) {
              call(r2, "gotoAndStop", add(get(r11, "*J}8)"), 1));
              call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(r2, "0tJ"), get(get(read(clip, "=(,aA"), " y4C4"), get(r11, "*J}8)")));
              call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(r2, "96C5"), get(get(read(clip, "=(,aA"), "{_*DK("), get(r11, "*J}8)")));
              r13 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"));
              call(r13, "scale", 0.5, 0.5);
              call(r13, "translate", amount(add(r7, 0.5)) * amount(get(read(clip, "=(,aA"), "4bqds")), amount(add(r10, 0.5)) * amount(get(read(clip, "=(,aA"), "4bqds")));
              call(get(get(this, "026l5("), "9I*"), "draw", r2, r13);
              r4 = +amount(r4) + 1;
            } else {
              r13 = call(get(read(clip, "=(,aA"), "*e["), "copy");
              call(r13, "push", [0, 0]);
              r14 = call(this, "9dEy_", get(r11, "{9,B"));
              r15 = 0;
              while (amount(r15) < amount(get(r13, "length"))) {
                turn();
                r16 = get(r13, r15);
                r15 = +amount(r15) + 1;
                r17 = add(r7, get(r16, 0));
                r18 = add(r10, get(r16, 1));
                if (get(get(r3, r17), r18) == null) {
                  set(get(r3, r17), r18, true);
                  r19 = get(get(get(this, ";AH0"), r18), r17);
                  if (get(r19, "{9,B") == get(r11, "{9,B")) {
                    call(r2, "gotoAndStop", 10);
                    r20 = call(r19, ",tOFI(");
                    call(get(r2, "smc"), "gotoAndStop", r20);
                    call(get(get(r2, "smc"), "smc"), "gotoAndStop", r20);
                    r21 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"));
                    call(r21, "scale", 0.5, 0.5);
                    call(r21, "translate", amount(add(r17, 0.5)) * amount(get(read(clip, "=(,aA"), "4bqds")), amount(add(r18, 0.5)) * amount(get(read(clip, "=(,aA"), "4bqds")));
                    call(get(r14, "9I*"), "draw", r2, r21);
                    r4 = +amount(r4) + 1;
                  }
                }
              }
            }
          }
        }
      }
      call(r2, "removeMovieClip");
    });
    set(r1, "32", null);
    set(r1, "9dEy_", function f171(r2) {
      if (r2) {
        return get(this, "4W2T(");
      } else {
        return get(this, "5W2T(");
      }
    });
    set(r1, ";AH0", null);
    set(r1, "{+Sn=", function f172() {
      let v2_K, v3, v4_2h, r2, r3, r4, r0, r5, r6, r7, r8;
      set(this, "]]M)", []);
      v2_K = this;
      v3 = call(this, "9dEy_", get(this, "{9,B"));
      r2 = call(v3, "4 ETZ");
      r3 = 0;
      r4 = get(r2, "length");
      while (amount(r3) < amount(r4)) {
        turn();
        label1: {
          r0 = r3;
          r3 = +amount(r0) + 1;
          v4_2h = [r0];
          if (get(call(this, "9dEy_", !get(this, "{9,B")), "*J}8)") != get(v4_2h, 0)) {
            r5 = get(r2, get(v4_2h, 0));
            r6 = 0;
            for (;;) {
              turn();
              if (amount(r6) < amount(get(r5, "length"))) {
                r7 = get(r5, r6);
                r6 = +amount(r6) + 1;
                r8 = call(get(this, "32"), "*=_p_", "mcBut", get(read(clip, "44{N"), "-dEfD"));
                set(r8, "_x", amount(get(r7, "((")) * amount(get(read(clip, "=(,aA"), "4bqds")));
                set(r8, "_y", amount(get(r7, ")(")) * amount(get(read(clip, "=(,aA"), "4bqds")));
                set(r8, "onRollOver", callValue(function f173(v5_2h) {
                  return function f174() {
                    call(v3, "4[bj9", get(v5_2h, 0));
                  };
                }, v4_2h));
                r0 = callValue(function f175(v6_2h) {
                  return function f176() {
                    call(v3, "-t[ks", get(v6_2h, 0));
                  };
                }, v4_2h);
                set(r8, "onDragOut", r0);
                set(r8, "onRollOut", r0);
                set(r8, "onPress", callValue(function f177(v7_2h) {
                  return function f178() {
                    if (call(v2_K, "play", get(v7_2h, 0))) {
                      call(v3, "-t[ks", get(v7_2h, 0));
                    }
                  };
                }, v4_2h));
                call(get(this, "]]M)"), "push", r8);
                set(r8, "blendMode", "add");
                r7 = create(get(get(read(clip, "[8X6+"), "}ZF-m"), "BitmapData"), 15, 15, true, 0);
                call(call(r8, "createEmptyMovieClip", "square", 100), "attachBitmap", r7, 0);
              } else {
                break label1;
              }
            }
          }
        }
      }
    });
    set(r1, "(LgBh", function f179() {
      let t1, t2;
      t1 = create(read(clip, "[{yUM"), get(this, "}XcJC"), 20, 480);
      t2 = get(this, "+}B(");
      call(t2, "*](", t1);
    });
    set(r1, "5Hy6b", function f180(r2) {
      let r3, t1, s0, t2, r4;
      set(this, "=kIA", r2);
      r3 = get(this, "=kIA");
      if (r3 == 0) {
        call(this, "4a7}l");
        set(get(this, "026l5("), "onPress", null);
        set(get(this, "026l5("), "useHandCursor", false);
      } else if (r3 == 1) {
        t2 = call(read(clip, "}-VbH"), "+4Z+[");
        s0 = t2;
        if (t2) {
          s0 = !call(read(clip, "}-VbH"), "9UeAW");
        }
        if (s0) {
          s0 = call(read(clip, "}-VbH"), "4mok0");
        }
        if (s0) {
          if (get(this, "*HfMs") != null) {
            call(get(this, "*HfMs"), "removeMovieClip");
            set(this, "*HfMs", null);
          }
          set(this, "*HfMs", call(get(this, "32"), "*=_p_", "mcSelector", get(read(clip, "44{N"), ")WvcB")));
          r4 = this;
          set(get(this, "026l5("), "onPress", callValue(read(clip, "]6=8H("), "4MuAZ", this));
          set(get(this, "026l5("), "useHandCursor", true);
        }
      } else if (r3 == 2) {
        t1 = call(read(clip, "}-VbH"), "+4Z+[");
        s0 = t1;
        if (t1) {
          s0 = !call(read(clip, "}-VbH"), "9UeAW");
        }
        if (s0) {
          s0 = call(read(clip, "}-VbH"), "4mok0");
        }
        if (s0) {
          call(this, "{+Sn=");
        }
      }
    });
    set(r1, ";6aj0(", function f181() {
      let r2, r3, r4, t1, t2, r0, r5, r6, r7, r8, t3, t4, t5, t6, r9;
      r2 = create(read(clip, "Array"));
      r3 = 0;
      r4 = get(read(clip, "=(,aA"), "-Wa[");
      while (amount(r3) < amount(r4)) {
        turn();
        r0 = r3;
        r3 = +amount(r0) + 1;
        r5 = r0;
        set(r2, r5, create(read(clip, "Array")));
        r6 = 0;
        r7 = get(read(clip, "=(,aA"), "-Wa[");
        while (amount(r6) < amount(r7)) {
          turn();
          r0 = r6;
          r6 = +amount(r0) + 1;
          r8 = r0;
          t3 = add(call(read(clip, "Math"), "pow", amount(r5) - amount(get(read(clip, "=(,aA"), "-Wa[")) / 2, 2), call(read(clip, "Math"), "pow", amount(add(r8, 1)) - amount(get(read(clip, "=(,aA"), "-Wa[")) / 2, 2));
          t4 = read(clip, "Math");
          t5 = amount(call(t4, "sqrt", t3)) / 4;
          t6 = read(clip, "3Wt");
          r9 = call(t6, "9n6", t5);
          set(get(r2, r5), r8, call(read(clip, "3Wt"), "random", amount(get(read(clip, "=(,aA"), "1B)SZ")) - amount(r9)));
        }
      }
      t1 = call(read(clip, "3Wt"), "random", 2) == 0;
      t2 = read(clip, "[Zk");
      return call(t2, "-5;Q", t1, r2);
    });
    set(r1, "0D 6", function f182() {
      let r0, r2, r3, t1, s0, r4;
      if (get(get(this, "243 v"), "_alpha") == 100) {
        set(get(this, "243 v"), "_alpha", 100);
      } else {
        set(get(this, "243 v"), "_alpha", 100);
      }
      call(get(this, "4W2T("), "87vE7(");
      call(get(this, "5W2T("), "87vE7(");
      if (get(this, "8[]O") != null) {
        r0 = get(this, "8[]O");
        set(this, "8[]O", +amount(r0) - 1);
        if (amount(r0) < 0) {
          set(this, "8[]O", null);
          call(this, "6p5aQ");
        }
      }
      if (get(this, "=kIA") == 1) {
        set(get(this, "*HfMs"), "_x", amount(add(call(read(clip, "44{N"), "*QP3L", get(get(this, "-iB="), "_xmouse")), 0.5)) * amount(get(read(clip, "=(,aA"), "4bqds")));
        set(get(this, "*HfMs"), "_y", amount(add(call(read(clip, "44{N"), "*QP3L", get(get(this, "-iB="), "_ymouse")), 0.5)) * amount(get(read(clip, "=(,aA"), "4bqds")));
      }
      r2 = 0;
      r3 = get(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7(");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        call(r4, "87vE7(");
      }
      t1 = get(this, "}P4g(");
      s0 = t1;
      if (t1) {
        s0 = get(get(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7("), "length") == 0;
      }
      if (s0) {
        s0 = get(get(this, "+}B("), "length") == 0;
      }
      if (s0) {
        set(this, "}P4g(", false);
        call(read(clip, "}-VbH"), "5nwDR", false);
      }
      if (amount(get(get(this, "+}B("), "length")) > 0) {
        r2 = call(get(this, "+}B("), "iterator");
        while (call(r2, "1ll a")) {
          turn();
          r3 = call(r2, "7Y-7");
          if (call(r3, "play")) {
            call(get(this, "+}B("), "0ENPA", r3);
          }
        }
        if (get(get(this, "+}B("), "length") == 0) {
          call(this, "9EYsH");
          return;
        }
      }
    });
    set(r1, "9h+T}", function f183(r2, r3) {
      let r4, t1, t2, t3, t4, t5, t6, t7;
      if (get(read(clip, "44{N"), "7hS2;")) {
        if (get(this, "243 v") == null) {
          set(this, "243 v", call(get(this, "32"), "18wU*", get(read(clip, "44{N"), ")WvcB")));
          set(get(this, "243 v"), "9I*", create(get(get(read(clip, "[8X6+"), "}ZF-m"), "BitmapData"), get(read(clip, "44{N"), "=OA"), get(read(clip, "44{N"), "*OA"), true, 0));
          call(get(this, "243 v"), "attachBitmap", get(get(this, "243 v"), "9I*"), 0);
          r4 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "GlowFilter"));
          set(r4, "blurX", 4);
          set(r4, "blurY", 4);
          set(r4, "strength", 255);
          set(r4, "color", 16777215);
          set(r4, "knockout", true);
          set(get(this, "243 v"), "filters", [r4]);
        }
        t1 = get(read(clip, "=(,aA"), "4bqds");
        t2 = get(read(clip, "=(,aA"), "4bqds");
        t3 = call(read(clip, "3Wt"), "9n6", amount(r3) * amount(get(read(clip, "=(,aA"), "4bqds")));
        t4 = call(read(clip, "3Wt"), "9n6", amount(r2) * amount(get(read(clip, "=(,aA"), "4bqds")));
        t5 = get(get(read(clip, "[8X6+"), "0000"), "Rectangle");
        t6 = create(t5, t4, t3, t2, t1);
        t7 = get(get(this, "243 v"), "9I*");
        call(t7, "fillRect", t6, -16777216);
      } else {
        return undefined;
      }
    });
    set(r1, "}XcJC", null);
    set(r1, "243 v", null);
    set(r1, "*HfMs", null);
    set(r1, "026l5(", null);
    set(r1, "=SA", null);
    set(r1, "23ri)(", null);
    set(r1, "9EYsH", function f184() {
      let t1, s0;
      set(this, "}P4g(", false);
      call(read(clip, "}-VbH"), "5nwDR", false);
      if (get(this, ",kz9r")) {
        call(read(clip, "}-VbH"), "7T4cF(");
      } else {
        call(this, ",U30w");
        t1 = call(read(clip, "}-VbH"), "4mok0");
        s0 = t1;
        if (t1) {
          s0 = get(this, "{9,B") != null;
        }
        if (s0) {
          s0 = get(call(call(this, "9dEy_", get(this, "{9,B")), "+M -)"), "length") == 0;
        }
        if (s0) {
          call(call(this, "9dEy_", get(this, "{9,B")), "]0SNe");
        }
      }
    });
    set(r1, "+oD9l", function f185(r2, r3) {
      let r4, r5, t1, s0, r6, t2, t3, t4, t5, t6, t7, r7, r8, r9, t8, t9, t10, s2, r10, r11, r0, r12;
      r4 = r3;
      r5 = get(r4, 1);
      if (r5 === 0) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        call(read(clip, "}-VbH"), "5nwDR", true);
        s0 = this;
        s2 = r2;
        if (!r2) {
          s2 = r5;
        }
        if (s2) {
          s2 = r2;
          if (r2) {
            s2 = r5;
          }
          s2 = !s2;
        }
        set(s0, "{9,B", s2);
        set(this, ";AH0", create(read(clip, "Array")));
        set(this, "=SA", []);
        r7 = 0;
        r8 = get(read(clip, "=(,aA"), "-Wa[");
        while (amount(r7) < amount(r8)) {
          turn();
          r0 = r7;
          r7 = +amount(r0) + 1;
          r9 = r0;
          set(get(this, ";AH0"), r9, create(read(clip, "Array")));
          set(get(this, "=SA"), r9, []);
          r10 = 0;
          r11 = get(read(clip, "=(,aA"), "-Wa[");
          while (amount(r10) < amount(r11)) {
            turn();
            r0 = r10;
            r10 = +amount(r0) + 1;
            r12 = r0;
            set(get(get(this, ";AH0"), r9), r12, create(read(clip, "+V+K"), this, r12, r9, get(get(r6, r9), r12)));
          }
        }
        r7 = 0;
        r8 = get(this, ";AH0");
        while (amount(r7) < amount(get(r8, "length"))) {
          turn();
          r9 = get(r8, r7);
          r7 = +amount(r7) + 1;
          r10 = 0;
          while (amount(r10) < amount(get(r9, "length"))) {
            turn();
            r11 = get(r9, r10);
            r10 = +amount(r10) + 1;
            call(r11, "8F_O1");
          }
        }
        call(this, "6p5aQ");
        call(this, "(LgBh");
      } else if (r5 === 1) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        r7 = get(get(get(this, ";AH0"), r6), r5);
        if (r2) {
          s0 = get(this, "{9,B");
        } else {
          s0 = !get(this, "{9,B");
        }
        r8 = s0;
        r9 = call(this, "9dEy_", r8);
        call(r7, "-,=)", r8);
        call(this, "6p5aQ");
        t8 = call(call(this, "9dEy_", !get(this, "{9,B")), "[3r2L(");
        t9 = call(call(this, "9dEy_", get(this, "{9,B")), "[3r2L(");
        t10 = read(clip, "}-VbH");
        call(t10, "0UN5I", t9, t8);
      } else if (r5 === 2) {
        r5 = get(r4, 2);
        if (call(read(clip, "}-VbH"), "4mok0") != r2) {
          t1 = call(read(clip, "}-VbH"), "4mok0") != null;
          s0 = t1;
          if (!t1) {
            s0 = !r2;
          }
          if (s0) {
            t5 = { "fileName": "Game.hx", "lineNumber": 367, "className": "Game", "methodName": "onMessage" };
            t6 = toText(call(read(clip, "}-VbH"), "4mok0")) + " != " + toText(r2);
            t7 = get(read(clip, " D(1"), "]{i");
            call(t7, "-[Ra6", t6, t5);
          }
        }
        set(this, "}P4g(", true);
        call(read(clip, "}-VbH"), "5nwDR", true);
        if (r2) {
          s0 = call(this, "9dEy_", get(this, "{9,B"));
        } else {
          s0 = call(this, "9dEy_", !get(this, "{9,B"));
        }
        r6 = s0;
        call(r6, "2Y}RG", r5);
        t2 = call(call(this, "9dEy_", !get(this, "{9,B")), "[3r2L(");
        t3 = call(call(this, "9dEy_", get(this, "{9,B")), "[3r2L(");
        t4 = read(clip, "}-VbH");
        call(t4, "0UN5I", t3, t2);
        set(this, "23ri)(", get(call(call(this, "9dEy_", get(this, "{9,B")), "+M -)"), "length"));
        set(this, "=yTeD", get(call(call(this, "9dEy_", !get(this, "{9,B")), "+M -)"), "length"));
        call(get(this, "4W2T("), ")dbe+");
        call(get(this, "5W2T("), ")dbe+");
        set(this, "8[]O", 6);
        if (call(read(clip, "}-VbH"), "9UeAW")) {
          set(this, "8[]O", -1);
        }
      }
    });
    set(r1, "+Du}V", function f186() {
      call(this, "4fHu{");
      if (get(this, "=kIA") == 1) {
        call(this, "5Hy6b", get(this, "=kIA"));
      }
    });
    set(r1, "4fHu{", function f187() {
      let t1, s0;
      call(this, "994N=(");
      call(this, ",U30w");
      t1 = call(read(clip, "}-VbH"), "4mok0");
      s0 = t1;
      if (t1) {
        s0 = get(this, "{9,B") != null;
      }
      if (s0) {
        call(call(this, "9dEy_", get(this, "{9,B")), "]0SNe");
      }
    });
    set(r1, "8Z[e,(", function f188(r2) {
      let t1, s0;
      set(this, ",kz9r", true);
      t1 = !get(this, ";KbsD");
      s0 = t1;
      if (!t1) {
        s0 = get(get(this, "+}B("), "length") == 0;
      }
      if (s0) {
        call(read(clip, "}-VbH"), "7T4cF(");
      }
    });
    set(r1, "=yTeD", null);
    set(r1, "}Ams3", function f189(r2, r3) {
      let t1, t2;
      call(call(this, "9dEy_", get(this, "{9,B")), "2_N,U");
      t1 = call(read(clip, "[Zk"), "4ooDJ", r2, r3);
      t2 = read(clip, "}-VbH");
      call(t2, ";ptpb", t1);
    });
    set(r1, "play", function f190(r2) {
      let t1, t2;
      if (r2 != get(call(this, "9dEy_", !get(this, "{9,B")), "*J}8)")) {
        call(call(this, "9dEy_", get(this, "{9,B")), "2_N,U");
        while (amount(get(get(this, "]]M)"), "length")) > 0) {
          turn();
          call(call(get(this, "]]M)"), "pop"), "removeMovieClip");
        }
        t1 = call(read(clip, "[Zk"), "+iq95", r2);
        t2 = read(clip, "}-VbH");
        call(t2, ";ptpb", t1);
        return true;
      } else {
        return false;
      }
    });
    set(r1, "-iB=", null);
    set(r1, "=kIA", null);
    set(r1, "+tK", null);
    set(r1, "{9,B", null);
    set(r1, ",U30w", function f191() {
      let r2, t1, s0, t2;
      r2 = "";
      t1 = get(this, "23ri)(") != null;
      s0 = t1;
      if (t1) {
        s0 = get(this, "=yTeD") != null;
      }
      if (s0) {
        r2 = toText(r2) + ("<div class=\"score0\">" + toText(get(this, "23ri)(")) + " (" + toText(call(read(clip, "Math"), "round", amount(get(this, "23ri)(")) * 100 / (amount(get(read(clip, "=(,aA"), "-Wa[")) * amount(get(read(clip, "=(,aA"), "-Wa["))))) + "%)</div>");
        r2 = toText(r2) + ("<div class=\"score1\">" + toText(get(this, "=yTeD")) + " (" + toText(call(read(clip, "Math"), "round", amount(get(this, "=yTeD")) * 100 / (amount(get(read(clip, "=(,aA"), "-Wa[")) * amount(get(read(clip, "=(,aA"), "-Wa["))))) + "%)</div>");
      }
      t2 = call(read(clip, "}-VbH"), "4mok0");
      s0 = t2;
      if (t2) {
        s0 = get(this, "{9,B") != null;
      }
      if (s0) {
        s0 = call(read(clip, "}-VbH"), "+4Z+[");
      }
      if (s0) {
        if (get(call(call(this, "9dEy_", get(this, "{9,B")), "+M -)"), "length") == 0) {
          r2 = toText(r2) + "<p>Choisissez votre point de départ.</p>";
        } else {
          r2 = toText(r2) + "<p>Choisissez votre couleur.</p>";
        }
      } else {
        r2 = toText(r2) + "<p></p>";
      }
      call(read(clip, "}-VbH"), "+*[ W", r2);
    });
    set(r1, "4MuAZ", function f192() {
      let r2, r3;
      r2 = call(read(clip, "44{N"), "*QP3L", get(get(this, "*HfMs"), "_x"));
      r3 = call(read(clip, "44{N"), "*QP3L", get(get(this, "*HfMs"), "_y"));
      if (get(get(get(get(this, ";AH0"), r3), r2), "{9,B") == null) {
        call(this, "}Ams3", r2, r3);
        call(get(this, "*HfMs"), "removeMovieClip");
        set(this, "*HfMs", null);
      }
    });
    set(r1, "4[K{k", function f193(r2) {
      set(this, ";KbsD", true);
      call(read(clip, "}-VbH"), "4[K{k", r2);
    });
    set(r1, ",kz9r", null);
    set(r1, ";KbsD", null);
    set(r1, "}P4g(", null);
    set(r1, "8[]O", null);
    r0 = function f194() {
    };
    write(clip, "4+=I", r0);
    set(r0, "__name__", ["4+=I"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", null);
    r0 = function f195(r2) {
      set(this, "}+", r2);
      set(this, "7-,", 0);
    };
    write(clip, "}C{z8", r0);
    set(r0, "__name__", ["}C{z8"]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "}+", null);
    set(r1, "7-,", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f196() {
      let r2, t1, t2, t3, r3;
      set(this, "7-,", amount(add(get(this, "7-,"), 66 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")))) % 628);
      r2 = add(1, call(read(clip, "Math"), "sin", amount(get(this, "7-,")) * 0.01));
      call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), ";CYOh", get(get(this, "}+"), "-iB="), amount(r2) * 30, 16711680);
      if (amount(get(get(get(get(this, "}+"), "-iB="), "filters"), "length")) > 2) {
        r3 = get(get(get(this, "}+"), "-iB="), "filters");
        call(r3, "pop");
        set(get(get(this, "}+"), "-iB="), "filters", r3);
      }
      t1 = call(read(clip, "3Wt"), "9n6", amount(r2) * 20);
      t2 = get(get(this, "}+"), "-iB=");
      t3 = get(get(read(clip, "9K"), "53kZ-("), "+43N");
      call(t3, "1U;0", t2, t1, 1, 16751001);
      return false;
    });
    set(r1, "stop", function f197() {
      let r2;
      call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), ";CYOh", get(get(this, "}+"), "-iB="), 0, 16711680);
      if (amount(get(get(get(get(this, "}+"), "-iB="), "filters"), "length")) > 2) {
        r2 = get(get(get(this, "}+"), "-iB="), "filters");
        call(r2, "pop");
        set(get(get(this, "}+"), "-iB="), "filters", r2);
      }
    });
    r0 = function f198(r2, r3, r4) {
      set(this, "}J", r2);
      set(this, "26;mF(", r3);
      set(this, "{5}D", 0);
      set(this, "7-,", 0);
      set(this, "length", add(get(this, "{5}D"), get(this, "26;mF(")));
      set(get(this, "}J"), "_xscale", 0);
      set(get(this, "}J"), "_yscale", 0);
      set(this, "5DZk5", r4);
    };
    write(clip, "[{yUM", r0);
    set(r0, "__name__", ["[{yUM"]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "7-,", null);
    set(r1, "26;mF(", null);
    set(r1, "length", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f199() {
      let r2, r3;
      r2 = get(get(read(clip, "9K"), "{-kxL"), "-V;B");
      set(this, "7-,", add(get(this, "7-,"), r2));
      if (!(amount(get(this, "7-,")) < amount(get(this, "{5}D")))) {
        set(get(this, "}J"), "_xscale", amount(get(this, "5DZk5")) * (amount(get(this, "7-,")) - amount(get(this, "{5}D"))) / amount(get(this, "26;mF(")));
        set(get(this, "}J"), "_yscale", amount(get(this, "5DZk5")) * (amount(get(this, "7-,")) - amount(get(this, "{5}D"))) / amount(get(this, "26;mF(")));
      }
      r3 = !(amount(get(this, "7-,")) < amount(get(this, "length")));
      if (r3) {
        call(get(this, "}J"), "removeMovieClip");
      }
      return r3;
    });
    set(r1, "5DZk5", null);
    set(r1, "{5}D", null);
    r0 = get(read(clip, "[8X6+"), "7]AJ");
    call(r0, "__init", clip);
    set(read(clip, "[8X6+"), "MovieClip", get(read(clip, "_global"), "MovieClip"));
    set(read(clip, "[8X6+"), "TextField", get(read(clip, "_global"), "TextField"));
    set(get(read(clip, "[8X6+"), "text"), "StyleSheet", get(get(read(clip, "_global"), "TextField"), "StyleSheet"));
    write(clip, "__eval", function f200(r2) {
      return read(clip, r2);
    });
    set(read(clip, "[8X6+"), "Color", get(read(clip, "_global"), "Color"));
    set(read(clip, "[8X6+"), "TextFormat", get(read(clip, "_global"), "TextFormat"));
    set(read(clip, "[8X6+"), "Stage", get(read(clip, "_global"), "Stage"));
    set(read(clip, "[8X6+"), "TextSnapshot", get(read(clip, "_global"), "TextSnapshot"));
    set(read(clip, "[8X6+"), "Mouse", get(read(clip, "_global"), "Mouse"));
    call(get(read(clip, "[8X6+"), "Mouse"), "addListener", get(read(clip, "[8X6+"), "Mouse"));
    try {
      set(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7(", create(read(clip, "Array")));
      set(read(clip, "=(,aA"), "*e[", [[1, 0], [0, 1], [-1, 0], [0, -1]]);
      set(read(clip, "=(,aA"), "-Wa[", 20);
      set(read(clip, "=(,aA"), "1B)SZ", 5);
      set(read(clip, "=(,aA"), "4bqds", 15);
      set(read(clip, "=(,aA"), "2c[TV", 2);
      set(read(clip, "=(,aA"), "1hyu]", 3);
      set(read(clip, "=(,aA"), ";Glh]", 4);
      set(read(clip, "=(,aA"), "-Czp]", 5);
      set(read(clip, "=(,aA"), "=[-Tw", { "=": 185, "0": 1, ")": 1 });
      set(read(clip, "=(,aA"), " y4C4", [8743165, 9291270, 7829367, 16696901, 16218014]);
      set(read(clip, "=(,aA"), ";_}q-(", [8743165, 9291270, 7829367, 16696901, 16218014]);
      set(read(clip, "=(,aA"), "{_*DK(", [4857850, 14548116, 10921638, 16772548, 16498342]);
      set(read(clip, "638J"), "9M;U(", 8);
      set(read(clip, "44{N"), "7hS2;", true);
      set(read(clip, "44{N"), "4MvcB", 0);
      set(read(clip, "44{N"), "-dEfD", 1);
      set(read(clip, "44{N"), "4h3tb", 2);
      set(read(clip, "44{N"), ")WvcB", 3);
      set(read(clip, "44{N"), "5;OW;", 4);
      set(read(clip, "44{N"), "=OA", 300);
      set(read(clip, "44{N"), "*OA", 300);
    } catch (error) {
      r0 = caught(error);
      call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
    }
  },
];

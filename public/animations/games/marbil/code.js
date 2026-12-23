// Généré depuis marbil.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, argumentsOf, call, callSuper, callSuperMethod, callValue, caught, create, extend, get, implement, namesOf, read, remove, removeSprite, set, toText, turn, typeOf, write,
}) => [
  // sprite 6, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 30, frame 30
  function (clip) {
    clip.stop();
  },
  // sprite 33, frame 26
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 45, frame 8
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 49, frame 11
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 52, frame 11
  function (clip) {
    removeSprite(clip, "");
  },
  // main, frame 1
  function (clip) {
    let r1, r2, t1, s0, r0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17, t18;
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
      set(get(this, "-iB="), "_x", get(this, "(("));
      set(get(this, "-iB="), "_y", get(this, ")("));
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
      let r3, r4, r5;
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
          set(get(this, "-iB="), "_rotation", add(get(get(this, "-iB="), "_rotation"), amount(get(this, "6b")) * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
        }
        if (get(this, ")7") != null) {
          set(this, "6b", amount(get(this, "6b")) * amount(call(read(clip, "Math"), "pow", get(this, ")7"), get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
        }
        if (get(this, "+DO") != null) {
          set(get(this, "-iB="), "_xscale", amount(get(get(this, "-iB="), "_xscale")) * amount(call(read(clip, "Math"), "pow", get(this, "+DO"), get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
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
    r0 = function f16(r3) {
      callSuper(f16, this, r3);
      set(this, "9O*r", amount(call(read(clip, "Math"), "random")) * 6.28);
      set(this, "9-", 0.1);
      set(this, "(VKB", 0.1);
      set(this, "}Yax5", 0);
      set(this, "+{eA+", 0.94);
      set(this, "]xii)", amount(call(read(clip, "Math"), "random")) * 6.28);
    };
    write(clip, "]nSqs", r0);
    set(r0, "__name__", ["]nSqs"]);
    set(r0, "__super__", get(get(read(clip, "9K"), "53kZ-("), ",v0X"));
    extend(r0, get(get(read(clip, "9K"), "53kZ-("), ",v0X"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "9O*r", null);
    set(r1, "9-", null);
    set(r1, "*J}8)", null);
    set(r1, "]xii)", null);
    set(r1, "(yaK*", null);
    set(r1, "{==W3(", function f17() {
      let t1, t2, r2, t3, t4;
      t1 = call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "partTwinkle", get(read(clip, "44{N"), "5;OW;"));
      t2 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
      r2 = create(t2, t1);
      t3 = add(call(read(clip, "3Wt"), "random", get(get(r2, "-iB="), "_totalframes")), 1);
      t4 = get(r2, "-iB=");
      call(t4, "gotoAndPlay", t3);
      set(r2, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 25);
      call(r2, "3BjX_", 50 + amount(call(read(clip, "Math"), "random")) * 100);
      set(r2, "849kV", 0);
      return r2;
    });
    set(r1, "}Yax5", null);
    set(r1, "2[j9h", null);
    set(r1, "}CL", null);
    set(r1, "(VKB", null);
    set(r1, "87vE7(", function f18() {
      let r3, r4, r5, r6, t1, t2, r7, r8, r9, r10, r11, r12, r13, r14, r15, r16, r17, r18, r19, r20, t3, t4, r21, t5, t6;
      r3 = get(this, "((");
      r4 = get(this, ")(");
      set(this, "]xii)", amount(add(get(this, "]xii)"), 64)) % 628);
      set(this, "9O*r", add(get(this, "9O*r"), amount(call(read(clip, "Math"), "cos", amount(get(this, "]xii)")) * 0.01)) * 0.15));
      r5 = amount(get(get(this, "}CL"), "_x")) - amount(get(this, "(("));
      r6 = amount(get(get(this, "}CL"), "_y")) - amount(get(this, ")("));
      t1 = amount(call(read(clip, "Math"), "atan2", r6, r5)) - amount(get(this, "9O*r"));
      t2 = get(get(read(clip, "9K"), "53kZ-("), "73m");
      r7 = call(t2, "0Yj1", t1, 3.14);
      set(this, "9O*r", add(get(this, "9O*r"), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(get(this, "(VKB")), amount(r7) * amount(get(this, "9-")), get(this, "(VKB"))));
      set(this, "((", add(get(this, "(("), amount(call(read(clip, "Math"), "cos", get(this, "9O*r"))) * amount(get(this, "}Yax5"))));
      set(this, ")(", add(get(this, ")("), amount(call(read(clip, "Math"), "sin", get(this, "9O*r"))) * amount(get(this, "}Yax5"))));
      set(this, "}Yax5", add(get(this, "}Yax5"), get(read(clip, "]nSqs"), "{)W")));
      set(this, "}Yax5", amount(get(this, "}Yax5")) * amount(get(read(clip, "]nSqs"), "(,9)D")));
      set(this, "9-", call(read(clip, "Math"), "min", add(get(this, "9-"), 0.01), 1));
      set(this, "(VKB", call(read(clip, "Math"), "min", add(get(this, "(VKB"), 0.01), 1));
      callSuperMethod(f18, this, "87vE7(");
      if (get(get(this, "-iB="), "_visible")) {
        r8 = amount(get(this, "((")) - amount(r3);
        r9 = amount(get(this, ")(")) - amount(r4);
        r10 = call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcQueue", get(read(clip, "44{N"), "5;OW;"));
        set(r10, "_x", r3);
        set(r10, "_y", r4);
        set(r10, "_rotation", amount(call(read(clip, "Math"), "atan2", r9, r8)) / 0.0174);
        set(r10, "_xscale", call(read(clip, "Math"), "sqrt", amount(r8) * amount(r8) + amount(r9) * amount(r9)));
        call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", r10, 10, 2, get(this, "*J}8)"));
        set(r10, "blendMode", "add");
      }
      r8 = 1;
      r9 = 0;
      r10 = r8;
      while (amount(r9) < amount(r10)) {
        turn();
        r11 = r9;
        r9 = +amount(r9) + 1;
        r12 = call(this, "{==W3(");
        set(r12, "((", add(get(this, "(("), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 14));
        set(r12, ")(", add(get(this, ")("), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 14));
      }
      r9 = amount(get(get(this, "}CL"), "_x")) - amount(get(this, "(("));
      r10 = amount(get(get(this, "}CL"), "_y")) - amount(get(this, ")("));
      if (amount(call(read(clip, "Math"), "sqrt", amount(r9) * amount(r9) + amount(r10) * amount(r10))) < 12) {
        r11 = call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcScoreBang", get(read(clip, "44{N"), "5;OW;"));
        set(r11, "_x", get(get(this, "}CL"), "_x"));
        set(r11, "_y", get(get(this, "}CL"), "_y"));
        set(this, "((", add(get(this, "(("), (amount(get(get(this, "}CL"), "_x")) - amount(get(this, "(("))) * 0.5));
        set(this, ")(", add(get(this, ")("), (amount(get(get(this, "}CL"), "_y")) - amount(get(this, ")("))) * 0.5));
        set(get(this, "}CL"), "_visible", true);
        r12 = 10;
        r13 = 1;
        r14 = 0;
        r15 = r12;
        while (amount(r14) < amount(r15)) {
          turn();
          r16 = r14;
          r14 = +amount(r14) + 1;
          r17 = amount(add(r16, call(read(clip, "Math"), "random"))) / amount(r12) * 6.28;
          r18 = call(read(clip, "Math"), "cos", r17);
          r19 = call(read(clip, "Math"), "sin", r17);
          r20 = amount(call(read(clip, "Math"), "random")) * 6;
          t3 = call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "partLight", get(read(clip, "44{N"), "5;OW;"));
          t4 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
          r21 = create(t4, t3);
          set(r21, "((", add(get(get(this, "}CL"), "_x"), amount(r18) * amount(r20) * amount(r13)));
          set(r21, ")(", add(get(get(this, "}CL"), "_y"), amount(r19) * amount(r20) * amount(r13)));
          set(r21, "[b", amount(r18) * amount(r20));
          set(r21, "]b", amount(r19) * amount(r20));
          set(r21, "+{eA+", 0.7);
          call(r21, "3BjX_", 50 + amount(call(read(clip, "Math"), "random")) * 75);
          set(r21, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 10);
          set(r21, "849kV", 0);
          set(get(r21, "-iB="), "blendMode", "add");
          t5 = add(call(read(clip, "3Wt"), "random", 2), 1);
          t6 = get(r21, "-iB=");
          call(t6, "gotoAndPlay", t5);
          set(get(r21, "-iB="), "_alpha", 50);
        }
        call(this, "9T54");
      }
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
    r0 = function f19() {
    };
    write(clip, "96nT}", r0);
    set(r0, "__name__", ["96nT}"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "18wU*", function f20() {
      return create(get(read(clip, "_global"), "Object"));
    });
    set(r0, "5sgUD(", function f21(r2, r3) {
      return call(get(this, "hasOwnProperty"), "call", r2, r3);
    });
    set(r0, "+Da3+", function f22(r2, r3) {
      return get(r2, r3);
    });
    set(r0, ")BnwT", function f23(r2, r3, r4) {
      set(r2, r3, r4);
    });
    set(r0, "8VmMl", function f24(r2, r3, r4) {
      return call(r3, "apply", r2, r4);
    });
    set(r0, "6cXX(", function f25(r2) {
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
    set(r0, ")otIJ", function f26(r2) {
      let s0;
      s0 = typeOf(r2) == "function";
      if (typeOf(r2) == "function") {
        s0 = get(r2, "__name__") == null;
      }
      return s0;
    });
    set(r0, ";VOZn", function f27(r2, r3) {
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
    set(r0, "+WZ;m", function f28(r2) {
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
    set(r0, "7t4B (", function f29(r2, r3) {
      if (call(get(this, "hasOwnProperty"), "call", r2, r3) == true) {
        remove(r2, r3);
        return true;
      } else {
        return false;
      }
    });
    set(r0, "+QD*", function f30(r2) {
      let r3, r4, r5, t1, t2;
      r3 = call(read(clip, "96nT}"), "18wU*");
      r4 = call(call(read(clip, "96nT}"), "6cXX(", r2), "iterator");
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
        t1 = call(read(clip, "96nT}"), "+Da3+", r2, r5);
        t2 = read(clip, "96nT}");
        call(t2, ")BnwT", r3, r5, t1);
      }
      return r3;
    });
    set(r0, "+okqK(", function f31(v1) {
      return function f32() {
        return callValue(v1, argumentsOf(arguments, f32));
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
    r0 = function f33() {
    };
    write(clip, "*r", r0);
    set(r0, "__name__", ["*r"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    r0 = function f34(r2, r3) {
      set(this, "9]A", r2);
      set(this, "2KA", r3);
    };
    write(clip, "-UHXC", r0);
    set(r0, "__name__", ["-UHXC"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1ll a", function f35() {
      return amount(get(this, "9]A")) < amount(get(this, "2KA"));
    });
    set(r1, "2KA", null);
    set(r1, "9]A", null);
    set(r1, "7Y-7", function f36() {
      let t1;
      t1 = get(this, "9]A");
      set(this, "9]A", +amount(get(this, "9]A")) + 1);
      return t1;
    });
    r0 = function f37() {
    };
    write(clip, "}t}[R", r0);
    set(r0, "__name__", ["}t}[R"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "(v+", null);
    set(r1, "{2", null);
    set(r1, "}2", null);
    set(r1, "9Z 6", null);
    set(r1, "}8,C9", null);
    set(r1, "=", null);
    set(r1, "+Y", null);
    set(r1, ",Y", null);
    set(r1, "+Q}B]", null);
    set(r1, "((", null);
    set(r1, ")(", null);
    r0 = function f38(r2, r3, r4) {
      set(this, "9Z(8", create(read(clip, "Array")));
      set(this, "5cBEm", r2);
      set(this, "]6b7)", r3);
      set(this, "21Ld)(", r4);
      set(this, " a5vB", 0);
    };
    write(clip, "[F8GJ(", r0);
    set(r0, "__name__", ["[F8GJ("]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "]6b7)", null);
    set(r1, "21Ld)(", null);
    set(r1, ",l3O-", function f39(r2, r3) {
      let r4, r5, r6, r7, r8, r9;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      r6 = call(read(clip, "Math"), "sqrt", amount(r4) * amount(r4) + amount(r5) * amount(r5));
      r4 = amount(r4) / amount(r6);
      r5 = amount(r5) / amount(r6);
      r7 = amount(get(r2, "{2")) * amount(r4) + amount(get(r2, "}2")) * amount(r5);
      r8 = amount(get(r3, "{2")) * amount(r4) + amount(get(r3, "}2")) * amount(r5);
      r9 = 2 * (amount(r7) - amount(r8)) / amount(add(get(r2, "9Z 6"), get(r3, "9Z 6")));
      set(r2, "{2", amount(get(r2, "{2")) - amount(r9) * amount(get(r3, "9Z 6")) * amount(r4));
      set(r2, "}2", amount(get(r2, "}2")) - amount(r9) * amount(get(r3, "9Z 6")) * amount(r5));
      set(r3, "{2", add(get(r3, "{2"), amount(r9) * amount(get(r2, "9Z 6")) * amount(r4)));
      set(r3, "}2", add(get(r3, "}2"), amount(r9) * amount(get(r2, "9Z 6")) * amount(r5)));
    });
    set(r1, "3Y-bR", function f40(r2) {
      let r3, r4, r5, r6;
      r3 = 1 / 100000;
      r4 = 0;
      r5 = 0;
      if (amount(call(read(clip, "Math"), "abs", amount(get(r2, "((")) - amount(get(get(this, "21Ld)("), "2[hF")) - amount(get(r2, "=")))) < amount(r3)) {
        r4 = 1;
      } else if (amount(call(read(clip, "Math"), "abs", add(amount(get(r2, "((")) - amount(get(get(this, "21Ld)("), ")JhF")), get(r2, "=")))) < amount(r3)) {
        r4 = -1;
      } else if (amount(call(read(clip, "Math"), "abs", amount(get(r2, ")(")) - amount(get(get(this, "21Ld)("), "[RhG")) - amount(get(r2, "=")))) < amount(r3)) {
        r5 = 1;
      } else if (amount(call(read(clip, "Math"), "abs", add(amount(get(r2, ")(")) - amount(get(get(this, "21Ld)("), "5AhG")), get(r2, "=")))) < amount(r3)) {
        r5 = -1;
      } else {
        set(this, "9Z(8", null);
        return undefined;
      }
      r6 = amount(add(1, get(this, "]6b7)"))) * (amount(r4) * amount(get(r2, "{2")) + amount(r5) * amount(get(r2, "}2")));
      set(r2, "{2", amount(get(r2, "{2")) - amount(r6) * amount(r4));
      set(r2, "}2", amount(get(r2, "}2")) - amount(r6) * amount(r5));
    });
    set(r1, "8uD50", function f41() {
      let r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = get(read(clip, "Math"), "POSITIVE_INFINITY");
      r3 = 0;
      r4 = get(get(this, "9Z(8"), "length");
      while (amount(r3) < amount(r4)) {
        turn();
        r5 = r3;
        r3 = +amount(r3) + 1;
        set(get(get(this, "9Z(8"), r5), "(v+", r2);
      }
      r3 = 0;
      r4 = get(get(this, "9Z(8"), "length");
      while (amount(r3) < amount(r4)) {
        turn();
        r5 = r3;
        r3 = +amount(r3) + 1;
        r6 = get(get(this, "9Z(8"), r5);
        r7 = add(r5, 1);
        r8 = get(get(this, "9Z(8"), "length");
        while (amount(r7) < amount(r8)) {
          turn();
          r9 = r7;
          r7 = +amount(r7) + 1;
          r10 = get(get(this, "9Z(8"), r9);
          r11 = call(this, "*j,B", r6, r10);
          if (r11 != null) {
            if (amount(r11) < amount(get(r6, "(v+"))) {
              set(r6, "(v+", r11);
              set(r6, "+Q}B]", r10);
            }
            set(r10, "(v+", r11);
            set(r10, "+Q}B]", r6);
          }
        }
        if (get(this, "21Ld)(") != null) {
          call(this, "+l4wr", r6);
        }
      }
    });
    set(r1, " a5vB", null);
    set(r1, "*AzJN", null);
    set(r1, "5cBEm", null);
    set(r1, "*x-]I", function f42() {
      let r2, r3;
      label1: {
        if (get(this, "*AzJN") == null) {
          set(this, "*AzJN", 0);
          r2 = call(get(this, "9Z(8"), "iterator");
          for (;;) {
            turn();
            if (call(r2, "1ll a")) {
              r3 = call(r2, "7Y-7");
              set(this, "*AzJN", add(get(this, "*AzJN"), call(read(clip, "Math"), "sqrt", amount(get(r3, "{2")) * amount(get(r3, "{2")) + amount(get(r3, "}2")) * amount(get(r3, "}2")))));
            } else {
              break label1;
            }
          }
        }
      }
      return amount(get(this, "*AzJN")) * amount(call(read(clip, "Math"), "pow", get(this, "5cBEm"), get(this, " a5vB")));
    });
    set(r1, " x8LA(", function f43(r2) {
      let r3, r4, r5;
      r3 = call(read(clip, "Math"), "pow", get(this, "5cBEm"), get(this, " a5vB"));
      r4 = get(r2, "{2");
      r5 = get(r2, "}2");
      return amount(call(read(clip, "Math"), "sqrt", amount(r4) * amount(r4) + amount(r5) * amount(r5))) * amount(r3);
    });
    set(r1, "]8Sd9(", null);
    set(r1, "9Z(8", null);
    set(r1, ";LI", function f44(r2) {
      let r3, s0, r4, r5, r6, r7, r8, r9, r10;
      r3 = get(this, "]8Sd9(");
      if (r3 == null) {
        s0 = r2;
      } else {
        s0 = call(read(clip, "Math"), "min", r2, amount(get(r3, "(v+")) - amount(get(this, " a5vB")));
      }
      r4 = s0;
      s0 = r3 != null;
      if (r3 != null) {
        s0 = amount(get(r3, "(v+")) - amount(get(this, " a5vB")) == r4;
      }
      r5 = s0;
      set(this, " a5vB", add(get(this, " a5vB"), r4));
      r6 = (amount(call(read(clip, "Math"), "pow", get(this, "5cBEm"), get(this, " a5vB"))) - 1) / (amount(get(this, "5cBEm")) - 1);
      if (get(this, "5cBEm") == 1) {
        r6 = get(this, " a5vB");
      }
      r7 = 0;
      r8 = get(get(this, "9Z(8"), "length");
      while (amount(r7) < amount(r8)) {
        turn();
        r9 = r7;
        r7 = +amount(r7) + 1;
        r10 = get(get(this, "9Z(8"), r9);
        set(r10, "((", add(get(r10, "+Y"), amount(get(r10, "{2")) * amount(r6)));
        set(r10, ")(", add(get(r10, ",Y"), amount(get(r10, "}2")) * amount(r6)));
      }
      if (r5) {
        r2 = amount(r2) - amount(r4);
        call(this, "stop");
        if (get(r3, "+Q}B]") == null) {
          call(this, "3Y-bR", r3);
        } else {
          call(this, ",l3O-", r3, get(r3, "+Q}B]"));
        }
        call(r3, "}8,C9", get(r3, "+Q}B]"));
        call(get(r3, "+Q}B]"), "}8,C9", r3);
        call(this, "]XX}5");
        call(this, "87vE7(", r2);
      }
    });
    set(r1, "]XX}5", function f45() {
      let r2, r3, r4, r5, r6;
      set(this, " a5vB", 0);
      set(this, "*AzJN", null);
      set(this, "]8Sd9(", null);
      call(this, "8uD50");
      r2 = get(read(clip, "Math"), "POSITIVE_INFINITY");
      r3 = 0;
      r4 = get(get(this, "9Z(8"), "length");
      while (amount(r3) < amount(r4)) {
        turn();
        r5 = r3;
        r3 = +amount(r3) + 1;
        r6 = get(get(this, "9Z(8"), r5);
        if (amount(get(r6, "(v+")) < amount(r2)) {
          r2 = get(r6, "(v+");
          set(this, "]8Sd9(", r6);
        }
        set(r6, "+Y", get(r6, "(("));
        set(r6, ",Y", get(r6, ")("));
      }
    });
    set(r1, "stop", function f46() {
      call(this, "]}PCW", get(this, " a5vB"));
    });
    set(r1, "3h0U4", function f47() {
      let r2, r3;
      call(this, "stop");
      r2 = call(get(this, "9Z(8"), "iterator");
      while (call(r2, "1ll a")) {
        turn();
        r3 = call(r2, "7Y-7");
        set(r3, "{2", 0);
        set(r3, "}2", 0);
      }
    });
    set(r1, "*j,B", function f48(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10, r11, r12, r13, r14;
      r4 = amount(get(r3, "((")) - amount(get(r2, "(("));
      r5 = amount(get(r3, ")(")) - amount(get(r2, ")("));
      r6 = call(read(clip, "Math"), "sqrt", amount(r4) * amount(r4) + amount(r5) * amount(r5));
      r7 = add(get(r2, "="), get(r3, "="));
      r8 = amount(get(r2, "{2")) - amount(get(r3, "{2"));
      r9 = amount(get(r2, "}2")) - amount(get(r3, "}2"));
      r10 = call(read(clip, "Math"), "sqrt", amount(r8) * amount(r8) + amount(r9) * amount(r9));
      r8 = amount(r8) / amount(r10);
      r9 = amount(r9) / amount(r10);
      r11 = amount(r8) * amount(r4) + amount(r9) * amount(r5);
      if (amount(r11) > 0) {
        r12 = amount(r6) * amount(r6) - amount(r11) * amount(r11);
        r13 = amount(r7) * amount(r7);
        if (amount(r12) < amount(r13)) {
          r14 = amount(r11) - amount(call(read(clip, "Math"), "sqrt", amount(r13) - amount(r12)));
          return call(this, "+P+T1(", amount(r14) / amount(r10));
        } else {
          return null;
        }
      } else {
        return null;
      }
    });
    set(r1, "+l4wr", function f49(r2) {
      let r3;
      if (amount(get(r2, "{2")) < 0) {
        r3 = call(this, "+P+T1(", amount(add(amount(get(get(this, "21Ld)("), "2[hF")) - amount(get(r2, "((")), get(r2, "="))) / amount(get(r2, "{2")));
        if (amount(r3) < amount(get(r2, "(v+"))) {
          set(r2, "(v+", r3);
          set(r2, "+Q}B]", null);
        }
      } else if (amount(get(r2, "{2")) > 0) {
        r3 = call(this, "+P+T1(", (amount(get(get(this, "21Ld)("), ")JhF")) - amount(get(r2, "((")) - amount(get(r2, "="))) / amount(get(r2, "{2")));
        if (amount(r3) < amount(get(r2, "(v+"))) {
          set(r2, "(v+", r3);
          set(r2, "+Q}B]", null);
        }
      }
      if (amount(get(r2, "}2")) < 0) {
        r3 = call(this, "+P+T1(", amount(add(amount(get(get(this, "21Ld)("), "[RhG")) - amount(get(r2, ")(")), get(r2, "="))) / amount(get(r2, "}2")));
        if (amount(r3) < amount(get(r2, "(v+"))) {
          set(r2, "(v+", r3);
          set(r2, "+Q}B]", null);
          return;
        }
      } else if (amount(get(r2, "}2")) > 0) {
        r3 = call(this, "+P+T1(", (amount(get(get(this, "21Ld)("), "5AhG")) - amount(get(r2, ")(")) - amount(get(r2, "="))) / amount(get(r2, "}2")));
        if (amount(r3) < amount(get(r2, "(v+"))) {
          set(r2, "(v+", r3);
          set(r2, "+Q}B]", null);
        }
      }
    });
    set(r1, "+P+T1(", function f50(r2) {
      let r3, s0;
      r3 = amount(call(read(clip, "Math"), "log", amount(r2) * (amount(get(this, "5cBEm")) - 1) + 1)) / amount(call(read(clip, "Math"), "log", get(this, "5cBEm")));
      s0 = amount(r3) < 0;
      if (!(amount(r3) < 0)) {
        s0 = call(read(clip, "Math"), "isNaN", r3);
      }
      if (s0) {
        if (get(this, "5cBEm") != 1) {
          return null;
        } else {
          return r2;
        }
      } else {
        return r3;
      }
    });
    set(r1, "87vE7(", function f51(r2) {
      call(this, ";LI", r2);
    });
    set(r1, "]}PCW", function f52(r2) {
      let r3, r4, r5, r6, r7;
      r3 = call(read(clip, "Math"), "pow", get(this, "5cBEm"), r2);
      r4 = 0;
      r5 = get(get(this, "9Z(8"), "length");
      while (amount(r4) < amount(r5)) {
        turn();
        r6 = r4;
        r4 = +amount(r4) + 1;
        r7 = get(get(this, "9Z(8"), r6);
        set(r7, "{2", amount(get(r7, "{2")) * amount(r3));
        set(r7, "}2", amount(get(r7, "}2")) * amount(r3));
      }
    });
    r0 = function f53() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "73m", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "73m"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "2K", function f54(r2, r3, r4) {
      let t1, t2;
      t1 = call(read(clip, "Math"), "max", r2, r3);
      t2 = read(clip, "Math");
      return call(t2, "min", t1, r4);
    });
    set(r0, ")GiA", function f55(r2, r3) {
      let s0;
      s0 = r3 == 0;
      if (r3 != 0) {
        s0 = r3 == null;
        if (r3 != null) {
          s0 = r2 == null;
        }
      }
      if (s0) {
        call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "sMod ERROR! (" + toText(r2) + "," + toText(r3) + ")", { "fileName": "Lib.hx", "lineNumber": 11, "className": "mt.bumdum.Num", "methodName": "sMod" });
        return r2;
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
    set(r0, "0Yj1", function f56(r2, r3) {
      while (amount(r2) > amount(r3)) {
        turn();
        r2 = amount(r2) - amount(r3) * 2;
      }
      while (amount(r2) < 0 - amount(r3)) {
        turn();
        r2 = add(r2, amount(r3) * 2);
      }
      return r2;
    });
    r0 = function f57() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "75+O", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "75+O"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "}1A{_", function f58(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "sqrt", amount(r4) * amount(r4) + amount(r5) * amount(r5));
    });
    set(r0, ")153L", function f59(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "atan2", r5, r4);
    });
    r0 = function f60() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "0[Y", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "0[Y"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "{SXC{", function f61(r2) {
      return { "=": r2 >> 16, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "4bfMH(", function f62(r2) {
      return get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, "2ya 0(", function f63(r2) {
      return { "(": r2 >>> 24, "=": r2 >> 16 & 255, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "{mMU7(", function f64(r2) {
      return get(r2, "(") << 24 | get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, ";CYOh", function f65(r2, r3, r4, r5) {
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
    set(r0, "(H5 S", function f66(r2, r3, r4) {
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
    set(r0, "+Dqv=(", function f67(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r7);
    });
    set(r0, "}*Hki", function f68(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))), "(": call(read(clip, "3Wt"), "9n6", amount(get(r5, "(")) * amount(r4) + amount(get(r6, "(")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r7);
    });
    set(r0, "82z7S", function f69(r2) {
      let r3, r4, r5, r6, r7, r8, r9, r10, t1, t2;
      if (r2 == null) {
        r2 = call(read(clip, "Math"), "random");
      }
      r3 = 3;
      r4 = [0, 0, 0];
      r5 = 1 / amount(r3) * 2;
      r6 = 0;
      r7 = r3;
      while (amount(r6) < amount(r7)) {
        turn();
        r8 = r6;
        r6 = +amount(r6) + 1;
        r9 = add(r5, amount(r8) * 2 * amount(r5));
        r10 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r9) - amount(r2), 0.5);
        t1 = 1.5 - amount(call(read(clip, "Math"), "abs", r10)) * 3;
        t2 = read(clip, "Math");
        set(r4, r8, call(t2, "min", t1, 1));
      }
      return { "=": call(read(clip, "3Wt"), "9n6", amount(get(r4, 0)) * 255), "0": call(read(clip, "3Wt"), "9n6", amount(get(r4, 1)) * 255), ")": call(read(clip, "3Wt"), "9n6", amount(get(r4, 2)) * 255) };
    });
    r0 = function f70() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "(Xt", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "(Xt"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(B+[0", function f71(r2, r3, r4) {
      return call(call(r2, "split", r3), "join", r4);
    });
    r0 = function f72() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "+43N", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "+43N"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "1U;0", function f73(r2, r3, r4, r5, r6) {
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
    set(r0, "-A=)", function f74(r2, r3, r4) {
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
    set(r0, "=4H0", function f75(r2, r3, r4, r5) {
      let r6, r7, r8, r9, r10, r11, r12, r13, r14;
      if (r3 == null) {
        r3 = 1;
      }
      if (r4 == null) {
        r4 = 0;
      }
      if (r5 == null) {
        r5 = { "=": 0, "0": 0, ")": 0 };
      }
      r6 = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
      r7 = 0.25;
      r8 = 0.15;
      r9 = 0.6;
      r10 = [r7, r8, r9, 0, add(get(r5, "="), r4), r7, r8, r9, 0, add(get(r5, "0"), r4), r7, r8, r9, 0, add(get(r5, ")"), r4), 0, 0, 0, 1, 0];
      r11 = [];
      r12 = 0;
      r13 = get(r6, "length");
      while (amount(r12) < amount(r13)) {
        turn();
        r14 = r12;
        r12 = +amount(r12) + 1;
        set(r11, r14, amount(get(r6, r14)) * (1 - amount(r3)) + amount(get(r10, r14)) * amount(r3));
      }
      r12 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "ColorMatrixFilter"));
      set(r12, "matrix", r11);
      r13 = get(r2, "filters");
      call(r13, "push", r12);
      set(r2, "filters", r13);
    });
    r0 = function f76(r3, r4, r5, r6, r7, r8) {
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
      callSuper(f76, this, t2, t1, r6, r7);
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
    set(r1, "7DDwp", function f77(r2, r3, r4, r5) {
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
    set(r1, "{)H0", function f78(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10, r11, t1, t2, r12;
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
        r12 = r10;
        r10 = +amount(r10) + 1;
        call(r9, "push", amount(get(r4, r12)) * (1 - amount(r2)) + amount(get(r8, r12)) * amount(r2));
      }
      r10 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "ColorMatrixFilter"));
      set(r10, "matrix", r9);
      t1 = create(get(get(read(clip, "[8X6+"), "0000"), "Point"), 0, 0);
      t2 = get(this, "rectangle");
      call(this, "applyFilter", this, t2, t1, r10);
    });
    set(r1, "-{rzg", function f79() {
      if (get(this, "+Hp()") == null) {
        set(this, "+Hp()", call(this, "clone"));
      }
    });
    set(r1, "9T54", function f80() {
      call(this, "dispose");
      if (get(this, "+Hp()") != null) {
        call(get(this, "+Hp()"), "dispose");
      }
      call(get(this, "-iB="), "removeMovieClip");
    });
    set(r1, ",R", null);
    set(r1, "3+YQ}", function f81() {
      let t1, t2;
      t1 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"));
      t2 = get(this, "+Hp()");
      call(this, "draw", t2, t1);
    });
    set(r1, "-iB=", null);
    set(r1, "(j;o7", function f82(r2, r3) {
      set(get(this, "-iB="), "_x", r2);
      set(get(this, "-iB="), "_y", r3);
    });
    r0 = function f83(r3, r4, r5, r6) {
      let r7;
      callSuper(f83, this, r3, r4, r5, true, 0, r6);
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
    set(r0, ";EWdZ", function f84() {
      let r2, r3;
      r2 = call(get(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), " ]55"), "iterator");
      while (call(r2, "1ll a")) {
        turn();
        r3 = call(r2, "7Y-7");
        call(r3, "87vE7(");
      }
    });
    set(r1, "50", null);
    set(r1, ",DBRf", null);
    set(r1, "3[4k{", null);
    set(r1, "9T54", function f85() {
      call(get(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), " ]55"), "remove", this);
      call(this, "dispose");
    });
    set(r1, "2VhU6", null);
    set(r1, "87vE7(", function f86() {
      let r2, r3, t1, t2;
      if (get(this, "50") != null) {
        call(this, "colorTransform", get(this, "rectangle"), get(this, "50"));
      }
      r2 = call(get(this, "3[4k{"), "iterator");
      while (call(r2, "1ll a")) {
        turn();
        r3 = call(r2, "7Y-7");
        t1 = create(get(get(read(clip, "[8X6+"), "0000"), "Point"), 0, 0);
        t2 = get(this, "rectangle");
        call(this, "applyFilter", this, t2, t1, r3);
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
    set(r0, "__constructs__", ["Init", "Shoot"]);
    set(r0, "-5;Q", function f87(r2) {
      let t1;
      t1 = ["-5;Q", 0, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, ";9tAL", function f88(r2, r3, r4) {
      let t1;
      t1 = [";9tAL", 1, r2, r3, r4];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    r0 = create(read(clip, "Object"));
    write(clip, ")qF[", r0);
    set(r0, "__ename__", [")qF["]);
    set(r0, "__constructs__", ["Play", "Wait", "View"]);
    t16 = ["756X", 0];
    set(t16, "__enum__", r0);
    set(t16, "toString", read(clip, ")PVyX"));
    set(r0, "756X", t16);
    t17 = [";31a", 2];
    set(t17, "__enum__", r0);
    set(t17, "toString", read(clip, ")PVyX"));
    set(r0, ";31a", t17);
    t18 = [",=ya", 1];
    set(t18, "__enum__", r0);
    set(t18, "toString", read(clip, ")PVyX"));
    set(r0, ",=ya", t18);
    r0 = function f89(r2) {
      call(get(read(clip, " D(1"), "]{i"), "(H5 S", 16777215);
      set(read(clip, "44{N"), "(K", this);
      set(this, "-iB=", r2);
      set(this, "32", create(get(read(clip, "9K"), "+7U K"), r2));
      call(read(clip, "}-VbH"), "5nwDR", false);
      set(this, "1F=(I", false);
      set(this, "=cKzE(", [47872, 8913100]);
      set(this, "-nvL6", [0, 0]);
    };
    write(clip, "44{N", r0);
    set(r0, "__name__", ["44{N"]);
    set(r0, "__interfaces__", [read(clip, "7Pm20(")]);
    implement(r0, read(clip, "7Pm20("));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(K", null);
    set(r1, "9O*r", null);
    set(r1, ";+", null);
    set(r1, "{B,MC", null);
    set(r1, "=cKzE(", null);
    set(r1, "1Vt}d", null);
    set(r1, "32", null);
    set(r1, "1F=(I", null);
    set(r1, "8)yt", null);
    set(r1, "=x)Zk", null);
    set(r1, ",+CO6(", function f90() {
      let r2, r3, r4;
      r2 = 0;
      r3 = call(get(get(this, "{p39"), "9Z(8"), "iterator");
      while (call(r3, "1ll a")) {
        turn();
        r4 = call(r3, "7Y-7");
        r2 = add(r2, add(get(r4, "(("), get(r4, ")(")));
      }
      r2 = call(read(clip, "3Wt"), "9n6", amount(r2) * 10000);
      return r2;
    });
    set(r1, "4,01", null);
    set(r1, "6d3*z", function f91(r2) {
      let r3, r4, r5;
      r3 = amount(r2) * 2 - 1;
      r4 = call(get(this, "32"), "*=_p_", "mcScoreBall", get(read(clip, "44{N"), "7j3H1"));
      r5 = amount(get(read(clip, "*r"), "=OA")) * 0.5;
      set(r4, "_x", add(r5, (amount(r5) - (10 + amount(get(get(this, "-nvL6"), r2)) * 10)) * amount(r3)));
      set(r4, "_y", amount(get(read(clip, "*r"), "*OA")) - 7);
      set(r4, "_visible", call(read(clip, "}-VbH"), "9UeAW"));
      call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(r4, "smc"), get(get(this, "=cKzE("), r2), -180);
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", r4, 2, 4, 3689833);
      set(get(this, "-nvL6"), r2, +amount(get(get(this, "-nvL6"), r2)) + 1);
      if (get(get(this, "-nvL6"), r2) == get(read(clip, "*r"), "*Um=H(")) {
        if (get(this, "8)yt")) {
          call(read(clip, "}-VbH"), "4[K{k", r2 == 0);
        } else {
          call(read(clip, "}-VbH"), "4[K{k", r2 == 1);
        }
        set(this, "1F=(I", true);
      }
      return r4;
    });
    set(r1, "-zx=g", function f92() {
      let r2;
      set(this, ";+", call(get(this, "32"), "*=_p_", "bg", get(read(clip, "44{N"), "4MvcB")));
      set(this, "[Q6w1(", call(get(this, "32"), "18wU*", get(read(clip, "44{N"), "2awen")));
      set(get(this, "[Q6w1("), "blendMode", "normal");
      set(get(this, "[Q6w1("), "_alpha", 40);
      set(this, ")LJ", create(get(read(clip, "9K"), "+7U K"), get(this, "[Q6w1(")));
      r2 = call(get(this, "32"), "*=_p_", "mcBoard", get(read(clip, "44{N"), "7j3H1"));
    });
    set(r1, "{+Sn=", function f93() {
      let r2;
      set(get(this, ";+"), "onRelease", callValue(read(clip, "]6=8H("), ",cqp5", this));
      set(get(this, ";+"), "onReleaseOutside", callValue(read(clip, "]6=8H("), ",cqp5", this));
      set(get(this, ";+"), "useHandCursor", true);
        set(this, "isWarned", false);
      set(this, "6iyw=", call(get(this, "32"), "*=_p_", "mcArrow", get(read(clip, "44{N"), "86Itb")));
      set(get(this, "6iyw="), "_x", get(get(this, "4,01"), "(("));
      set(get(this, "6iyw="), "_y", get(get(this, "4,01"), ")("));
      call(get(get(read(clip, "44{N"), "(K"), "32"), "08M8", get(get(get(read(clip, "44{N"), "(K"), "4,01"), "-iB="));
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(this, "6iyw="), 10, 2, get(get(this, "=cKzE("), amount(get(this, "1Vt}d")) - 1));
      set(get(this, "6iyw="), "blendMode", "add");
      r2 = get(get(get(read(clip, "44{N"), "(K"), "4,01"), "-iB=");
      set(r2, "blendMode", "add");
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", r2, 10, 2, get(get(this, "=cKzE("), amount(get(this, "1Vt}d")) - 1));
    });
    set(r1, "8Mh3b", function f94(r2) {
      let r3, r4, r5, r6, r7, r8, r9;
      r3 = 0;
      r4 = 14;
      set(this, "{p39", create(read(clip, "[F8GJ("), 0.97, 1.1, { "2[hF": r3, "[RhG": r3, ")JhF": 300 - amount(r3), "5AhG": 300 - amount(r4) }));
      r5 = 0;
      r6 = call(r2, "iterator");
      while (call(r6, "1ll a")) {
        turn();
        r7 = call(r6, "7Y-7");
        r8 = create(read(clip, "2e{I"));
        set(r8, "((", get(r7, 0));
        set(r8, ")(", get(r7, 1));
        call(get(get(this, "{p39"), "9Z(8"), "push", r8);
        r9 = 0;
        if (r5 == 0) {
          r9 = 3;
          set(this, "4,01", r8);
        } else if (!(amount(r5) > amount(get(read(clip, "*r"), "}PI=")))) {
          r9 = 2;
        }
        call(r8, "(H5 S", r9);
        r5 = +amount(r5) + 1;
      }
      r6 = call(get(get(this, "{p39"), "9Z(8"), "iterator");
      while (call(r6, "1ll a")) {
        turn();
        r7 = call(r6, "7Y-7");
        call(r7, "87vE7(");
      }
    });
    set(r1, "(dm3b", function f95() {
      let t1, s0;
      set(this, "=kIA", get(read(clip, ")qF["), "756X"));
      t1 = call(read(clip, "}-VbH"), "+4Z+[");
      s0 = t1;
      if (t1) {
        s0 = !call(read(clip, "}-VbH"), "9UeAW");
      }
      if (s0) {
        call(this, "{+Sn=");
      }
    });
    set(r1, ";6aj0(", function f96() {
      let r2, r3, r4, r5, r6, r8, r7, r9, r10, r11, r12, r13;
      r2 = [];
      r3 = add(get(read(clip, "2e{I"), "{Cs"), 10);
      r4 = 0;
      r5 = get(read(clip, "*r"), "{IrB)(");
      while (amount(r4) < amount(r5)) {
        turn();
        r6 = r4;
        r4 = +amount(r4) + 1;
        while (true) {
          turn();
          r9 = true;
          r7 = add(r3, call(read(clip, "3Wt"), "random", amount(get(read(clip, "*r"), "=OA")) - 2 * amount(r3)));
          r8 = add(r3, call(read(clip, "3Wt"), "random", amount(get(read(clip, "*r"), "=OA")) - (2 * amount(r3) + 8)));
          r10 = call(r2, "iterator");
          while (call(r10, "1ll a")) {
            turn();
            r11 = call(r10, "7Y-7");
            r12 = amount(get(r11, 0)) - amount(r7);
            r13 = amount(get(r11, 1)) - amount(r8);
            if (amount(call(read(clip, "Math"), "sqrt", amount(r12) * amount(r12) + amount(r13) * amount(r13))) < amount(get(read(clip, "2e{I"), "{Cs")) * 2) {
              r9 = false;
              break;
            }
          }
          if (r9) {
            break;
          }
        }
        call(r2, "push", [r7, r8]);
      }
      return call(read(clip, "[Zk"), "-5;Q", r2);
    });
    set(r1, "4MC5", null);
    set(r1, "0D 6", function f97() {
      let r2, r3, r4;
      if (get(this, "1F=(I")) {
        if (get(this, "=x)Zk") == null) {
          set(this, "=x)Zk", 50);
        }
        set(this, "=x)Zk", amount(get(this, "=x)Zk")) - amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
        if (!(amount(get(this, "=x)Zk")) > 0)) {
          set(this, "1F=(I", false);
          call(read(clip, "}-VbH"), "7T4cF(");
        }
      }
      r2 = get(this, "=kIA");
      if (r2 == get(read(clip, ")qF["), "756X")) {
        call(this, "27uBn");
      } else if (r2 == get(read(clip, ")qF["), ";31a")) {
        call(this, "55pHn");
      }
      r2 = call(get(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7("), "copy");
      r3 = call(r2, "iterator");
      while (call(r3, "1ll a")) {
        turn();
        r4 = call(r3, "7Y-7");
        call(r4, "87vE7(");
      }
    });
    set(r1, "6iyw=", null);
    set(r1, "[Q6w1(", null);
    set(r1, "9xqR3(", function f98() {
      let r2;
      r2 = get(this, "1Vt}d");
      set(this, "1Vt}d", get(this, "*(B7+("));
      set(this, "*(B7+(", r2);
      if (call(read(clip, "}-VbH"), "4mok0")) {
        call(this, "(dm3b");
      }
    });
    set(r1, "+oD9l", function f99(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = r3;
      r5 = get(r4, 1);
      if (r5 === 0) {
        r5 = get(r4, 2);
        call(this, "-zx=g");
        set(this, "8)yt", r2);
        if (get(this, "8)yt")) {
          call(read(clip, "}-VbH"), "0UN5I", get(get(this, "=cKzE("), 0), get(get(this, "=cKzE("), 1));
        } else {
          call(read(clip, "}-VbH"), "0UN5I", get(get(this, "=cKzE("), 1), get(get(this, "=cKzE("), 0));
        }
        call(this, "8Mh3b", r5);
        set(this, "1Vt}d", 1);
        set(this, "*(B7+(", 2);
        if (get(this, "8)yt")) {
          call(this, "(dm3b");
        }
      } else if (r5 === 1) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        r7 = get(r4, 4);
        r8 = 0;
        r9 = 0;
        r10 = call(get(get(this, "{p39"), "9Z(8"), "iterator");
        while (call(r10, "1ll a")) {
          turn();
          r11 = call(r10, "7Y-7");
          r12 = get(r7, r8);
          set(r11, "((", get(r12, 0));
          set(r11, ")(", get(r12, 1));
          r8 = +amount(r8) + 1;
          r9 = add(r9, add(call(read(clip, "Math"), "abs", amount(get(r12, 0)) - amount(get(r11, "(("))), call(read(clip, "Math"), "abs", amount(get(r12, 1)) - amount(get(r11, ")(")))));
          if (amount(r9) > 2) {
            call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(this, "-iB="), 16711680, -100);
          }
        }
        if (amount(r9) > 0) {
          call(get(read(clip, " D(1"), "]{i"), "+tq5)");
          call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "DIF:" + toText(r9), { "fileName": "Game.hx", "lineNumber": 397, "className": "Game", "methodName": "onMessage" });
        }
        call(this, "1q){x", amount(r5) / 10000, amount(r6) / 10000);
      }
    });
    set(r1, "+Du}V", function f100() {
      let t1, s0;
      t1 = get(this, "=kIA") == get(read(clip, ")qF["), "756X");
      s0 = t1;
      if (t1) {
        s0 = call(read(clip, "}-VbH"), "+4Z+[");
      }
      if (s0) {
        call(this, "{+Sn=");
      }
    });
    set(r1, "4fHu{", function f101() {
      if (get(this, "=kIA") != null) {
        call(this, "9xqR3(");
      }
    });
    set(r1, "8Z[e,(", function f102(r2) {
    });
    set(r1, "*(B7+(", null);
    set(r1, "{p39", null);
    set(r1, "[;4B0(", null);
    set(r1, "+h9w3", null);
    set(r1, "2a[b;(", function f103() {
      call(get(this, "6iyw="), "removeMovieClip");
      call(read(clip, "96nT}"), "7t4B (", get(this, ";+"), "onRelease");
      set(get(this, ";+"), "useHandCursor", false);
      set(get(get(get(read(clip, "44{N"), "(K"), "4,01"), "-iB="), "filters", []);
      set(get(get(get(read(clip, "44{N"), "(K"), "4,01"), "-iB="), "blendMode", "normal");
    });
    set(r1, "-iB=", null);
    set(r1, "-nvL6", null);
    set(r1, ")LJ", null);
    set(r1, ",cqp5", function f104() {
      let r2, r3, r4, r5, t1, t2, r6;
      if (get(this, "+h9w3") * 100 < get(read(clip, "2e{I"), "{Cs")) {
          if (!get(this, "isWarned")) {
            set(this, "isWarned", true);
            call(read(clip, "}-VbH"), "-v*N((", "Votre souris est sur la bille : écartez-la, une flèche apparaît. Cliquez quand elle montre la bonne direction. Plus la souris est loin, plus le tir est fort.");
          }
          return;
        }
        call(this, "2a[b;(");
      r2 = call(read(clip, "3Wt"), "9n6", amount(get(this, "9O*r")) * 10000);
      r3 = call(read(clip, "3Wt"), "9n6", amount(get(this, "+h9w3")) * 10000);
      r4 = [];
      r5 = call(get(get(this, "{p39"), "9Z(8"), "iterator");
      while (call(r5, "1ll a")) {
        turn();
        r6 = call(r5, "7Y-7");
        call(r4, "push", [get(r6, "(("), get(r6, ")(")]);
      }
      t1 = call(read(clip, "[Zk"), ";9tAL", r2, r3, r4);
      t2 = read(clip, "}-VbH");
      call(t2, ";ptpb", t1);
    });
    set(r1, "1q){x", function f105(r2, r3) {
      r3 = amount(r3) * 26;
      set(get(this, "4,01"), "{2", amount(call(read(clip, "Math"), "cos", r2)) * amount(r3));
      set(get(this, "4,01"), "}2", amount(call(read(clip, "Math"), "sin", r2)) * amount(r3));
      call(get(this, "{p39"), "]XX}5");
      set(this, "=kIA", get(read(clip, ")qF["), ";31a"));
      set(this, "93L", 0);
      set(this, "4MC5", 0);
      call(read(clip, "}-VbH"), "5nwDR", true);
    });
    set(r1, "=kIA", null);
    set(r1, "93L", null);
    set(r1, "27uBn", function f106() {
      let r2, r3, t1, t2;
      r2 = get(get(get(this, "4,01"), "-iB="), "_xmouse");
      r3 = get(get(get(this, "4,01"), "-iB="), "_ymouse");
      set(this, "9O*r", call(read(clip, "Math"), "atan2", r3, r2));
      t1 = amount(call(read(clip, "Math"), "sqrt", amount(r2) * amount(r2) + amount(r3) * amount(r3))) / 100;
      t2 = read(clip, "Math");
      set(this, "+h9w3", call(t2, "min", t1, 1));
      set(get(this, "6iyw="), "_xscale", amount(get(this, "+h9w3")) * 100);
      set(get(this, "6iyw="), "_rotation", amount(get(this, "9O*r")) / 0.0174);
    });
    set(r1, "55pHn", function f107() {
      let r2, r3;
      set(this, "93L", add(get(this, "93L"), get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
      while (!(amount(get(this, "93L")) < 1)) {
        turn();
        set(this, "93L", +amount(get(this, "93L")) - 1);
        set(this, "4MC5", +amount(get(this, "4MC5")) + 1);
        call(get(this, "{p39"), "87vE7(", 1);
        r2 = call(get(get(this, "{p39"), "9Z(8"), "iterator");
        while (call(r2, "1ll a")) {
          turn();
          r3 = call(r2, "7Y-7");
          call(r3, "87vE7(");
        }
        r2 = call(get(this, "{p39"), "*x-]I");
        if (amount(r2) < 0.5) {
          call(get(this, "{p39"), "3h0U4");
          set(this, "=kIA", get(read(clip, ")qF["), ",=ya"));
          call(read(clip, "}-VbH"), "5nwDR", false);
          break;
        }
      }
    });
    r0 = function f108() {
      set(this, "-iB=", call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "ball", get(read(clip, "44{N"), "86Itb")));
      set(this, "}SYp5", call(get(get(read(clip, "44{N"), "(K"), ")LJ"), "*=_p_", "mcBallShadow", 0));
      set(this, "32", create(get(read(clip, "9K"), "+7U K"), get(this, "-iB=")));
      set(this, "((", 0);
      set(this, ")(", 0);
      set(this, "{2", 0);
      set(this, "}2", 0);
      set(this, "=", get(read(clip, "2e{I"), "{Cs"));
      set(this, "9Z 6", get(this, "="));
      set(this, "(+-", call(read(clip, "3Wt"), "random", 628));
      set(this, ")+-", call(read(clip, "3Wt"), "random", 628));
      set(get(get(this, "-iB="), "=S7A"), "_visible", false);
    };
    write(clip, "2e{I", r0);
    set(r0, "__name__", ["2e{I"]);
    set(r0, "__interfaces__", [read(clip, "}t}[R")]);
    implement(r0, read(clip, "}t}[R"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "(v+", null);
    set(r1, "*J}8)", null);
    set(r1, "(+-", null);
    set(r1, ")+-", null);
    set(r1, "32", null);
    set(r1, "{2", null);
    set(r1, "}2", null);
    set(r1, ";-[;H", function f109(r2) {
      let r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13, r14, t1, t2, r15;
      label1: {
        r3 = call(get(read(clip, "44{N"), "(K"), "6d3*z", amount(get(this, "*J}8)")) - 1);
        if (!call(read(clip, "}-VbH"), "9UeAW")) {
          r4 = create(read(clip, "]nSqs"), call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "partScoreBall", get(read(clip, "44{N"), "5;OW;")));
          set(r4, "((", get(this, "(("));
          set(r4, ")(", get(this, ")("));
          set(r4, "[b", amount(get(this, "{2")) * 0.5);
          set(r4, "]b", amount(get(this, "}2")) * 0.5);
          set(r4, "9O*r", call(get(get(read(clip, "9K"), "53kZ-("), "75+O"), ")153L", this, r2));
          set(r4, "}CL", r3);
          set(r4, "*J}8)", get(get(get(read(clip, "44{N"), "(K"), "=cKzE("), amount(get(this, "*J}8)")) - 1));
          r5 = call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcBallExplode", get(read(clip, "44{N"), "5;OW;"));
          set(r5, "_x", get(this, "(("));
          set(r5, "_y", get(this, ")("));
          call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(r5, "1F;A"), get(get(get(read(clip, "44{N"), "(K"), "=cKzE("), amount(get(this, "*J}8)")) - 1));
          call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(r5, "2F;A"), get(get(get(read(clip, "44{N"), "(K"), "=cKzE("), amount(get(this, "*J}8)")) - 1));
          r6 = 10;
          r7 = 2;
          r8 = 0;
          r9 = r6;
          for (;;) {
            turn();
            if (amount(r8) < amount(r9)) {
              r10 = r8;
              r8 = +amount(r8) + 1;
              r11 = amount(add(r10, call(read(clip, "Math"), "random"))) / amount(r6) * 6.28;
              r12 = call(read(clip, "Math"), "cos", r11);
              r13 = call(read(clip, "Math"), "sin", r11);
              r14 = 0.5 + amount(call(read(clip, "Math"), "random")) * 10;
              t1 = call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "partLight", get(read(clip, "44{N"), "5;OW;"));
              t2 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
              r15 = create(t2, t1);
              set(r15, "((", add(get(this, "(("), amount(r12) * amount(r14) * amount(r7)));
              set(r15, ")(", add(get(this, ")("), amount(r13) * amount(r14) * amount(r7)));
              set(r15, "[b", amount(r12) * amount(r14) + amount(get(this, "{2")) * 0.4);
              set(r15, "]b", amount(r13) * amount(r14) + amount(get(this, "}2")) * 0.4);
              set(r15, "+{eA+", 0.9);
              set(r15, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 15);
            } else {
              break label1;
            }
          }
        }
      }
      call(this, "9T54");
    });
    set(r1, "9T54", function f110() {
      call(get(get(get(read(clip, "44{N"), "(K"), "{p39"), "9Z(8"), "remove", this);
      call(get(this, "}SYp5"), "removeMovieClip");
      call(get(this, "-iB="), "removeMovieClip");
    });
    set(r1, "9Z 6", null);
    set(r1, "}8,C9", function f111(r2) {
      let r3;
      if (get(r2, "*J}8)") == 3) {
        r3 = get(this, "*J}8)");
        if (r3 == 0) {
          call(this, "[W(XN", get(get(read(clip, "44{N"), "(K"), "1Vt}d"));
        } else if (r3 == get(get(read(clip, "44{N"), "(K"), "1Vt}d")) {
          call(this, ";-[;H", r2);
        } else if (r3 == get(get(read(clip, "44{N"), "(K"), "*(B7+(")) {
          call(this, "[W(XN", 0);
        }
      }
    });
    set(r1, ")gv94", null);
    set(r1, "=", null);
    set(r1, "-iB=", null);
    set(r1, "(H5 S", function f112(r2) {
      set(this, "*J}8)", r2);
      call(get(this, "-iB="), "gotoAndStop", add(r2, 1));
    });
    set(r1, "}SYp5", null);
    set(r1, "[W(XN", function f113(r2) {
      let r3;
      call(this, "(H5 S", r2);
      if (!call(read(clip, "}-VbH"), "9UeAW")) {
        r3 = call(get(this, "32"), "*=_p_", "mcBallBlink", 1);
      }
    });
    set(r1, "+Y", null);
    set(r1, ",Y", null);
    set(r1, "+Q}B]", null);
    set(r1, "87vE7(", function f114() {
      set(get(this, "-iB="), "_x", get(this, "(("));
      set(get(this, "-iB="), "_y", get(this, ")("));
      set(get(this, "}SYp5"), "_x", add(get(this, "(("), 4));
      set(get(this, "}SYp5"), "_y", add(get(this, ")("), 4));
    });
    set(r1, "((", null);
    set(r1, ")(", null);
    r0 = get(read(clip, "[8X6+"), "7]AJ");
    call(r0, "__init", clip);
    set(r0, "__res", {});
    try {
      set(read(clip, "[8X6+"), "MovieClip", get(read(clip, "_global"), "MovieClip"));
      set(read(clip, "[8X6+"), "TextField", get(read(clip, "_global"), "TextField"));
      set(get(read(clip, "[8X6+"), "text"), "StyleSheet", get(get(read(clip, "_global"), "TextField"), "StyleSheet"));
      write(clip, "__eval", function f115(r2) {
        return read(clip, r2);
      });
      set(read(clip, "[8X6+"), "Color", get(read(clip, "_global"), "Color"));
      set(read(clip, "[8X6+"), "TextFormat", get(read(clip, "_global"), "TextFormat"));
      set(read(clip, "[8X6+"), "Stage", get(read(clip, "_global"), "Stage"));
      set(read(clip, "[8X6+"), "TextSnapshot", get(read(clip, "_global"), "TextSnapshot"));
      set(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7(", create(read(clip, "Array")));
      set(read(clip, "]nSqs"), "{)W", 1);
      set(read(clip, "]nSqs"), "(,9)D", 0.95);
      set(read(clip, "*r"), "=OA", 300);
      set(read(clip, "*r"), "*OA", 300);
      set(read(clip, "*r"), "}PI=", 2);
      set(read(clip, "*r"), "{IrB)(", 12);
      set(read(clip, "*r"), "*Um=H(", 5);
      set(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), "(,JNq", false);
      set(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), " ]55", create(read(clip, "Array")));
      set(read(clip, "44{N"), "4MvcB", 0);
      set(read(clip, "44{N"), "2awen", 1);
      set(read(clip, "44{N"), "7j3H1", 2);
      set(read(clip, "44{N"), "86Itb", 3);
      set(read(clip, "44{N"), "5;OW;", 8);
      set(read(clip, "2e{I"), "{Cs", 12);
    } catch (error) {
      r0 = caught(error);
      call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
    }
  },
];

// Généré depuis magmax.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, argumentsOf, call, callSuper, callSuperMethod, callValue, caught, create, extend, get, getProperty, implement, namesOf, read, remove, removeSprite, set, toText, turn, typeOf, write,
}) => [
  // sprite 39, frame 29
  function (clip) {
    removeSprite(clip, read(clip, "+w2B"));
  },
  // sprite 53, frame 11
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 65, frame 20
  function (clip) {
    write(clip, "5t 9)", 30);
  },
  // sprite 65, frame 22
  function (clip) {
    let t1;
    t1 = read(clip, "5t 9)");
    write(clip, "5t 9)", +amount(read(clip, "5t 9)")) - 1);
    if (amount(t1) > 0) {
      clip.gotoAndPlay(amount(getProperty(clip, "", 4)) - 1);
    }
  },
  // sprite 65, frame 35
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 190, frame 30
  function (clip) {
    call(get(read(clip, "_parent"), "_parent"), "removeMovieClip", "");
  },
  // sprite 190, frame 63
  function (clip) {
    call(get(read(clip, "_parent"), "_parent"), "removeMovieClip", "");
  },
  // main, frame 1
  function (clip) {
    let r1, r2, t1, s0, r0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17, t18, t19, t20, t21, t22, t23, t24, t25, t26, t27, t28, t29, t30, t31, t32, t33, t34, t35, t36, t37, t38, t39, t40, t41, t42, t43, t44, t45, t46, t47, t48;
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
    r0 = function f3() {
      set(this, "2Gr]U", false);
      set(this, "5GsKc", false);
      set(this, "5R", 0);
      set(this, "6R", 0);
      set(this, "[b", 0);
      set(this, "]b", 0);
      set(this, "0P", amount(get(read(clip, "*r"), "-Wa[")) * 0.5);
      set(this, "1P", amount(get(read(clip, "*r"), "-Wa[")) * 0.5);
      set(this, "+y2a0(", 0.1);
      set(this, "6x9p", 100);
      set(this, "5DZk5", 100);
    };
    write(clip, "9)DM2", r0);
    set(r0, "__name__", ["9)DM2"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "6x9p", null);
    set(r1, "+y2a0(", null);
    set(r1, "}ZF-m", function f4() {
      if (get(this, "2Gr]U")) {
        return undefined;
      } else {
        if (get(this, "-iB=") != null) {
          call(get(this, "-iB="), "removeMovieClip");
          set(this, "-iB=", null);
        }
        set(this, "-iB=", call(get(read(clip, "44{N"), "(K"), ";0sj+", get(this, "5R"), get(this, "6R")));
        call(this, "4vK_Q", get(this, "6x9p"));
        call(this, "3BjX_", get(this, "5DZk5"));
        call(this, "]ZsEn");
      }
    });
    set(r1, "]P 8d", function f5() {
    });
    set(r1, "2Gr]U", null);
    set(r1, " AaP]", null);
    set(r1, "5GsKc", null);
    set(r1, "+{eA+", null);
    set(r1, "9T54", function f6() {
      set(this, "2Gr]U", true);
      call(get(get(read(clip, "44{N"), "(K"), " p[2,("), "remove", this);
      call(get(this, "-iB="), "removeMovieClip");
    });
    set(r1, "09uM1(", function f7(r2, r3) {
    });
    set(r1, "]nNXg", function f8(r2, r3) {
    });
    set(r1, "0P", null);
    set(r1, "1P", null);
    set(r1, "5R", null);
    set(r1, "6R", null);
    set(r1, "-iB=", null);
    set(r1, "5DZk5", null);
    set(r1, "4vK_Q", function f9(r2) {
      set(this, "6x9p", r2);
      set(get(this, "-iB="), "_alpha", get(this, "6x9p"));
    });
    set(r1, "3BjX_", function f10(r2) {
      let r0, t1;
      set(this, "5DZk5", r2);
      r0 = get(this, "5DZk5");
      t1 = get(this, "-iB=");
      set(get(this, "-iB="), "_yscale", r0);
      set(t1, "_xscale", r0);
    });
    set(r1, "6MQB", null);
    set(r1, "87vE7(", function f11() {
      let r2, r3, r4, r5, s0, r6, r7, r8, r9, r10, r11, t1, t2, t3;
      r2 = 1;
      r3 = 0;
      r4 = get(this, "[b");
      r5 = get(this, "]b");
      if (get(this, "5GsKc")) {
        r4 = amount(r4) * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"));
        r5 = amount(r5) * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"));
      }
      for (;;) {
        turn();
        s0 = amount(r2) > 0;
        if (amount(r2) > 0) {
          t3 = get(this, "[b") != 0;
          s0 = t3;
          if (!t3) {
            s0 = get(this, "]b") != 0;
          }
          if (s0) {
            s0 = !get(this, "2Gr]U");
          }
        }
        if (s0) {
          r6 = null;
          r7 = null;
          if (amount(r4) > 0) {
            r6 = (amount(get(read(clip, "*r"), "-Wa[")) - amount(get(this, "0P"))) / amount(r4);
          } else if (amount(r4) < 0) {
            r6 = amount(get(this, "0P")) / amount(r4);
          } else {
            r6 = 999999;
          }
          if (amount(r5) > 0) {
            r7 = (amount(get(read(clip, "*r"), "-Wa[")) - amount(get(this, "1P"))) / amount(r5);
          } else if (amount(r5) < 0) {
            r7 = amount(get(this, "1P")) / amount(r5);
          } else {
            r7 = 999999;
          }
          r8 = null;
          r9 = null;
          r10 = null;
          if (amount(call(read(clip, "Math"), "abs", r6)) < amount(call(read(clip, "Math"), "abs", r7))) {
            r8 = call(read(clip, "Math"), "abs", r6);
            r9 = call(read(clip, "3Wt"), "9n6", amount(r6) / amount(r8));
            if (r8 == 0) {
              r9 = -1;
            }
          } else {
            r8 = call(read(clip, "Math"), "abs", r7);
            r10 = call(read(clip, "3Wt"), "9n6", amount(r7) / amount(r8));
            if (r8 == 0) {
              r10 = -1;
            }
          }
          r11 = true;
          if (amount(r8) > amount(r2)) {
            r8 = r2;
            r11 = false;
          }
          set(this, "0P", add(get(this, "0P"), amount(r4) * amount(r8)));
          set(this, "1P", add(get(this, "1P"), amount(r5) * amount(r8)));
          r2 = amount(r2) - amount(r8);
          if (r11) {
            if (r9 != null) {
              call(this, "]nNXg", add(get(this, "5R"), r9), get(this, "6R"));
              t1 = call(get(read(clip, "44{N"), "(K"), "77ldJ(", add(get(this, "5R"), r9), get(this, "6R"));
              s0 = t1;
              if (!t1) {
                s0 = get(this, " AaP]");
              }
              if (s0) {
                set(this, "5R", add(get(this, "5R"), r9));
                set(this, "0P", amount(get(this, "0P")) - amount(r9) * amount(get(read(clip, "*r"), "-Wa[")));
                call(this, "}ZF-m");
              } else {
                call(this, "09uM1(", add(get(this, "5R"), r9), get(this, "6R"));
                r4 = amount(r4) * (0 - amount(get(this, "+y2a0(")));
                set(this, "[b", amount(get(this, "[b")) * (0 - amount(get(this, "+y2a0("))));
              }
            }
            if (r10 != null) {
              call(this, "]nNXg", get(this, "5R"), add(get(this, "6R"), r10));
              t2 = call(get(read(clip, "44{N"), "(K"), "77ldJ(", get(this, "5R"), add(get(this, "6R"), r10));
              s0 = t2;
              if (!t2) {
                s0 = get(this, " AaP]");
              }
              if (s0) {
                set(this, "6R", add(get(this, "6R"), r10));
                set(this, "1P", amount(get(this, "1P")) - amount(r10) * amount(get(read(clip, "*r"), "-Wa[")));
                call(this, "}ZF-m");
              } else {
                call(this, "09uM1(", get(this, "5R"), add(get(this, "6R"), r10));
                r5 = amount(r5) * (0 - amount(get(this, "+y2a0(")));
                set(this, "]b", amount(get(this, "]b")) * (0 - amount(get(this, "+y2a0("))));
              }
            }
          }
        } else {
          if (get(this, "+{eA+") != null) {
            r6 = call(read(clip, "Math"), "pow", get(this, "+{eA+"), get(get(read(clip, "9K"), "{-kxL"), "-V;B"));
            set(this, "[b", amount(get(this, "[b")) * amount(r6));
            set(this, "]b", amount(get(this, "]b")) * amount(r6));
          }
          set(get(this, "-iB="), "_x", get(this, "0P"));
          set(get(this, "-iB="), "_y", get(this, "1P"));
          return;
        }
      }
    });
    set(r1, "]ZsEn", function f12() {
    });
    set(r1, "[b", null);
    set(r1, "]b", null);
    r1 = create(read(clip, "Object"));
    write(clip, "74", r1);
    r2 = get(read(clip, "_global"), "74");
    t4 = namesOf(r2);
    s0 = t4;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f13() {
      callSuper(f13, this);
      call(get(get(read(clip, "44{N"), "(K"), " p[2,("), "push", this);
      set(this, "2P", 0);
      set(this, "{b", 0);
      set(this, "(KpGn", 0);
      set(this, ")9E_l", 0);
      set(this, ",DBRf", 10);
      set(this, "5GsKc", true);
    };
    set(read(clip, "74"), "*DzW", r0);
    set(r0, "__name__", ["74", "*DzW"]);
    set(r0, "__super__", read(clip, "9)DM2"));
    extend(r0, read(clip, "9)DM2"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "}ZF-m", function f14() {
      let r3;
      r3 = get(get(this, "-iB="), "_rotation");
      callSuperMethod(f14, this, "}ZF-m");
      call(get(this, "-iB="), "gotoAndStop", 5);
      call(get(get(this, "-iB="), "smc"), "gotoAndStop", get(this, ")9E_l"));
      set(get(this, "-iB="), "_rotation", r3);
      call(this, "3BjX_", get(this, "5DZk5"));
      call(this, "4vK_Q", get(this, "6x9p"));
      if (get(this, "4]xy")) {
        if (get(this, "46XRR") == null) {
          set(this, "46XRR", add(call(read(clip, "3Wt"), "random", get(get(get(get(this, "-iB="), "smc"), "smc"), "_totalframes")), 1));
        }
        call(get(get(get(this, "-iB="), "smc"), "smc"), "gotoAndStop", get(this, "46XRR"));
      }
    });
    set(r1, ",DBRf", null);
    set(r1, "849kV", null);
    set(r1, "4]xy", null);
    set(r1, "1*qn4", null);
    set(r1, "9T54", function f15() {
      call(get(this, "}SYp5"), "removeMovieClip");
      callSuperMethod(f15, this, "9T54");
    });
    set(r1, "=utrs", null);
    set(r1, "}O", null);
    set(r1, "2P", null);
    set(r1, "46XRR", null);
    set(r1, "]Qi__", function f16(r2) {
      let r0, t1;
      set(this, "}SYp5", call(get(get(read(clip, "44{N"), "(K"), ")LJ"), "*=_p_", "mcShade", get(read(clip, "44{N"), "5NraA")));
      r0 = r2;
      t1 = get(this, "}SYp5");
      set(get(this, "}SYp5"), "_yscale", r0);
      set(t1, "_xscale", r0);
      set(this, "5fuIt", r2);
      set(get(this, "}SYp5"), "_alpha", get(get(read(clip, "74"), "*DzW"), "2Sa,4("));
      call(this, "5-}Qp");
    });
    set(r1, "}SYp5", null);
    set(r1, "5fuIt", null);
    set(r1, ")9E_l", null);
    set(r1, "0V],D", function f17() {
      let r2, r3, r0, r4, t1, t2, r5;
      r2 = 0;
      r3 = 3;
      while (amount(r2) < amount(r3)) {
        turn();
        r4 = r2;
        r2 = +amount(r2) + 1;
        t1 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "partGoutte", get(read(clip, "44{N"), "5;OW;"));
        t2 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
        r5 = create(t2, t1);
        set(r5, "((", add(call(read(clip, "*r"), " B00", get(this, "5R")), get(this, "0P")));
        set(r5, ")(", add(call(read(clip, "*r"), "(B00", get(this, "6R")), get(this, "1P")));
        set(r5, "]b", (0.5 + 0.5 * amount(call(read(clip, "Math"), "random"))) * amount(get(this, "{b")));
        set(r5, "[b", amount(get(this, "[b")) * (0.5 + 0.5 * amount(call(read(clip, "Math"), "random"))) + (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 1.5);
        set(r5, "(KpGn", 0.1 + amount(call(read(clip, "Math"), "random")) * 0.1);
        set(r5, "849kV", 0);
        set(r5, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 10);
        call(r5, "3BjX_", 30 + amount(call(read(clip, "Math"), "random")) * 30);
        call(r5, "4u=dZ");
      }
      r2 = call(get(get(read(clip, "44{N"), "(K"), "}*2"), "*=_p_", "mcSplash", get(read(clip, "44{N"), "(h4SU"));
      set(r2, "_x", add(call(read(clip, "*r"), " B00", get(this, "5R")), get(this, "0P")));
      set(r2, "_y", add(call(read(clip, "*r"), "(B00", get(this, "6R")), get(this, "1P")));
      r0 = get(this, "5DZk5");
      set(r2, "_yscale", r0);
      set(r2, "_xscale", r0);
      set(r2, "blendMode", "layer");
      call(this, "9T54");
    });
    set(r1, "2VhU6", null);
    set(r1, "87vE7(", function f18() {
      let r3, r4, r0, t1, t2;
      callSuperMethod(f18, this, "87vE7(");
      if (get(this, "=utrs") != null) {
        call(this, "1Wq9n");
      }
      if (get(this, "2VhU6") != null) {
        set(this, "2VhU6", amount(get(this, "2VhU6")) - amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
        if (amount(get(this, "2VhU6")) < amount(get(this, ",DBRf"))) {
          r3 = amount(get(this, "2VhU6")) / amount(get(this, ",DBRf"));
          r4 = get(this, "849kV");
          if (r4 == 0) {
            r0 = amount(r3) * amount(get(this, "5DZk5"));
            t1 = get(this, "-iB=");
            set(get(this, "-iB="), "_yscale", r0);
            set(t1, "_xscale", r0);
            r0 = amount(r3) * amount(get(this, "5fuIt"));
            t2 = get(this, "}SYp5");
            set(get(this, "}SYp5"), "_yscale", r0);
            set(t2, "_xscale", r0);
          } else {
            set(get(this, "-iB="), "_alpha", amount(r3) * amount(get(this, "6x9p")));
            set(get(this, "}SYp5"), "_alpha", amount(r3) * amount(get(get(read(clip, "74"), "*DzW"), "2Sa,4(")));
          }
          if (!(amount(get(this, "2VhU6")) > 0)) {
            call(this, "9T54");
          }
        }
      }
      if (get(this, "6b") != null) {
        set(get(this, "-iB="), "_rotation", add(get(get(this, "-iB="), "_rotation"), get(this, "6b")));
      }
      if (get(this, "}SYp5") != null) {
        call(this, "5-}Qp");
      }
      set(this, "{b", add(get(this, "{b"), amount(get(this, "(KpGn")) * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      set(this, "{b", amount(get(this, "{b")) * amount(call(read(clip, "Math"), "pow", 0.98, get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      set(this, "2P", add(get(this, "2P"), amount(get(this, "{b")) * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      if (amount(get(this, "2P")) > 0) {
        set(this, "{b", amount(get(this, "{b")) * (0 - 0.8));
        set(this, "2P", 0);
        if (get(this, "1*qn4")) {
          call(this, "0V],D");
        }
      }
      set(get(this, "-iB="), "_y", add(get(get(this, "-iB="), "_y"), get(this, "2P")));
    });
    set(r1, "1Wq9n", function f19() {
      let r2, r3, r4, r5;
      r2 = add(call(read(clip, "*r"), " B00", get(this, "5R")), get(this, "0P"));
      r3 = add(call(read(clip, "*r"), "(B00", get(this, "6R")), get(this, "1P"));
      if (get(this, "}O") == null) {
        set(this, "}O", { "((": r2, ")(": r3 });
      }
      r4 = amount(r2) - amount(get(get(this, "}O"), "(("));
      r5 = amount(r3) - amount(get(get(this, "}O"), ")("));
      set(get(this, "-iB="), "_xscale", amount(call(read(clip, "Math"), "sqrt", amount(r4) * amount(r4) + amount(r5) * amount(r5))) * amount(get(this, "=utrs")));
      set(get(this, "-iB="), "_rotation", amount(call(read(clip, "Math"), "atan2", r5, r4)) / 0.0174);
      set(this, "}O", { "((": r2, ")(": r3 });
    });
    set(r1, "5-}Qp", function f20() {
      set(get(this, "}SYp5"), "_x", add(call(read(clip, "*r"), " B00", get(this, "5R")), get(this, "0P")));
      set(get(this, "}SYp5"), "_y", add(call(read(clip, "*r"), "(B00", get(this, "6R")), get(this, "1P")));
    });
    set(r1, "6b", null);
    set(r1, "{b", null);
    set(r1, "(KpGn", null);
    r1 = create(read(clip, "Object"));
    write(clip, "9K", r1);
    r2 = get(read(clip, "_global"), "9K");
    t5 = namesOf(r2);
    s0 = t5;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t6 = read(clip, "9K");
    r1 = create(read(clip, "Object"));
    set(t6, "53kZ-(", r1);
    r2 = get(get(read(clip, "_global"), "9K"), "53kZ-(");
    t7 = namesOf(r2);
    s0 = t7;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f21(r2) {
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
    set(r1, ")153L", function f22(r2) {
      let r3, r4;
      r3 = amount(get(r2, "((")) - amount(get(this, "(("));
      r4 = amount(get(r2, ")(")) - amount(get(this, ")("));
      return call(read(clip, "Math"), "atan2", r4, r3);
    });
    set(r1, "}1A{_", function f23(r2) {
      let r3, r4;
      r3 = amount(get(r2, "((")) - amount(get(this, "(("));
      r4 = amount(get(r2, ")(")) - amount(get(this, ")("));
      return call(read(clip, "Math"), "sqrt", amount(r3) * amount(r3) + amount(r4) * amount(r4));
    });
    set(r1, "9T54", function f24() {
      call(get(this, "-iB="), "removeMovieClip");
      call(get(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7("), "remove", this);
    });
    set(r1, "-iB=", null);
    set(r1, "5DZk5", null);
    set(r1, "3BjX_", function f25(r2) {
      set(this, "5DZk5", r2);
      set(get(this, "-iB="), "_xscale", r2);
      set(get(this, "-iB="), "_yscale", r2);
    });
    set(r1, "2sngh", function f26(r2, r3, r4) {
      let r5, r6;
      if (r4 == null) {
        r4 = 1 / 0;
      }
      r5 = amount(get(r2, "((")) - amount(get(this, "(("));
      r6 = amount(get(r2, ")(")) - amount(get(this, ")("));
      set(this, "((", add(get(this, "(("), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r5) * amount(r3), r4)));
      set(this, ")(", add(get(this, ")("), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r6) * amount(r3), r4)));
    });
    set(r1, "87vE7(", function f27() {
      set(get(this, "-iB="), "_x", get(this, "(("));
      set(get(this, "-iB="), "_y", get(this, ")("));
    });
    set(r1, "4u=dZ", function f28() {
      set(get(this, "-iB="), "_x", get(this, "(("));
      set(get(this, "-iB="), "_y", get(this, ")("));
    });
    set(r1, "((", null);
    set(r1, ")(", null);
    r0 = function f29() {
      call(get(get(read(clip, "44{N"), "(K"), "9P-r"), "push", this);
      call(read(clip, "}-VbH"), "5nwDR", true);
      set(get(read(clip, "44{N"), "(K"), "5h9i", true);
      set(this, "0nE{", true);
    };
    write(clip, "4+=I", r0);
    set(r0, "__name__", ["4+=I"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "0nE{", null);
    set(r1, "9T54", function f30() {
      call(get(get(read(clip, "44{N"), "(K"), "9P-r"), "remove", this);
    });
    set(r1, "6MQB", null);
    set(r1, "87vE7(", function f31() {
    });
    r1 = create(read(clip, "Object"));
    write(clip, "+}B(", r1);
    r2 = get(read(clip, "_global"), "+}B(");
    t8 = namesOf(r2);
    s0 = t8;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f32(r3) {
      callSuper(f32, this);
      set(this, "74", create(get(read(clip, "74"), ")KdMx"), get(r3, "5R"), get(r3, "6R"), get(r3, "6g,A")));
    };
    set(read(clip, "+}B("), "[Ygl7", r0);
    set(r0, "__name__", ["+}B(", "[Ygl7"]);
    set(r0, "__super__", read(clip, "4+=I"));
    extend(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "74", null);
    set(r1, "9T54", function f33() {
      callSuperMethod(f33, this, "9T54");
    });
    set(r1, "87vE7(", function f34() {
      callSuperMethod(f34, this, "87vE7(");
      if (get(get(this, "74"), "2Gr]U")) {
        call(this, "9T54");
      }
    });
    r0 = function f35(r3) {
      callSuper(f35, this, r3);
    };
    write(clip, "]CX", r0);
    set(r0, "__name__", ["]CX"]);
    set(r0, "__super__", get(get(read(clip, "9K"), "53kZ-("), "-0]rl"));
    extend(r0, get(get(read(clip, "9K"), "53kZ-("), "-0]rl"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, " B00", function f36(r2) {
      return 5 + amount(add(r2, 0.5)) * amount(add(get(read(clip, "]CX"), "=P("), 8));
    });
    set(r0, "(B00", function f37(r2) {
      let r3;
      if (!get(get(read(clip, "44{N"), "(K"), "8)yt")) {
        r2 = amount(r2) * -1;
      }
      r3 = amount(get(read(clip, "]CX"), "] (")) * 0.5 - 7;
      if (r2 == get(get(read(clip, "44{N"), "(K"), "1{aTV")) {
        r3 = 0 - (4 + amount(get(read(clip, "]CX"), "] (")) * 0.5);
      }
      return amount(get(read(clip, "*r"), "*OA")) * 0.5 + amount(add(amount(get(read(clip, "*r"), "*OA")) * 0.5, r3)) * amount(r2);
    });
    set(r1, "9T54", function f38() {
      call(get(this, "-iB="), "removeMovieClip");
    });
    set(r1, "}CL", null);
    set(r1, "87vE7(", function f39() {
      let r3;
      if (get(this, "}CL") != null) {
        r3 = 0.5;
        call(this, "2sngh", get(this, "}CL"), r3);
        if (amount(call(this, "}1A{_", get(this, "}CL"))) < 1) {
          set(this, "}CL", null);
        }
      }
      callSuperMethod(f39, this, "87vE7(");
    });
    r0 = function f40(r3) {
      let r4, r5, r6, r7;
      callSuper(f40, this);
      r4 = call(r3, "8z948(");
      r5 = call(r4, "iterator");
      while (call(r5, "1ll a")) {
        turn();
        r6 = call(r5, "7Y-7");
        r7 = create(get(read(clip, "74"), ")KdMx"), get(r3, "5R"), get(r3, "6R"), r6, 6);
        set(r7, "=4]wZ", true);
      }
      r5 = call(get(get(read(clip, "44{N"), "(K"), "+[5u5"), "iterator");
      while (call(r5, "1ll a")) {
        turn();
        r6 = call(r5, "7Y-7");
        set(r6, "-21A*(", false);
      }
    };
    set(read(clip, "+}B("), "6uSRG", r0);
    set(r0, "__name__", ["+}B(", "6uSRG"]);
    set(r0, "__super__", read(clip, "4+=I"));
    extend(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "9T54", function f41() {
      callSuperMethod(f41, this, "9T54");
    });
    set(r1, "87vE7(", function f42() {
      callSuperMethod(f42, this, "87vE7(");
      if (get(get(get(read(clip, "74"), ")KdMx"), "{-XOI"), "length") == 0) {
        call(this, "9T54");
      }
    });
    t9 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t9, "_MovieClip", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "_MovieClip");
    t10 = namesOf(r2);
    s0 = t10;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f43() {
    };
    write(clip, "96nT}", r0);
    set(r0, "__name__", ["96nT}"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "18wU*", function f44() {
      return create(get(read(clip, "_global"), "Object"));
    });
    set(r0, "5sgUD(", function f45(r2, r3) {
      return call(get(this, "hasOwnProperty"), "call", r2, r3);
    });
    set(r0, "+Da3+", function f46(r2, r3) {
      return get(r2, r3);
    });
    set(r0, ")BnwT", function f47(r2, r3, r4) {
      set(r2, r3, r4);
    });
    set(r0, "8VmMl", function f48(r2, r3, r4) {
      return call(r3, "apply", r2, r4);
    });
    set(r0, "6cXX(", function f49(r2) {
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
    set(r0, ")otIJ", function f50(r2) {
      let s0;
      s0 = typeOf(r2) == "function";
      if (typeOf(r2) == "function") {
        s0 = get(r2, "__name__") == null;
      }
      return s0;
    });
    set(r0, ";VOZn", function f51(r2, r3) {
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
    set(r0, "+WZ;m", function f52(r2) {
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
    set(r0, "7t4B (", function f53(r2, r3) {
      if (call(get(this, "hasOwnProperty"), "call", r2, r3) == true) {
        remove(r2, r3);
        return true;
      } else {
        return false;
      }
    });
    set(r0, "+QD*", function f54(r2) {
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
    set(r0, "+okqK(", function f55(v1) {
      return function f56() {
        return callValue(v1, argumentsOf(arguments, f56));
      };
    });
    r1 = create(read(clip, "Object"));
    write(clip, " D(1", r1);
    r2 = get(read(clip, "_global"), " D(1");
    t11 = namesOf(r2);
    s0 = t11;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t12 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t12, "3[4k{", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "filters");
    t13 = namesOf(r2);
    s0 = t13;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t14 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t14, "text", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "text");
    t15 = namesOf(r2);
    s0 = t15;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f57(r3, r4) {
      callSuper(f57, this);
      call(this, "(As7K", r3, r4);
    };
    set(read(clip, "74"), "7*JYm", r0);
    set(r0, "__name__", ["74", "7*JYm"]);
    set(r0, "__super__", read(clip, "9)DM2"));
    extend(r0, read(clip, "9)DM2"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, ";-[;H", function f58() {
      call(this, "9T54");
    });
    set(r1, "9T54", function f59() {
      set(get(get(get(read(clip, "44{N"), "(K"), ";AH0"), get(this, "5R")), get(this, "6R"), null);
      callSuperMethod(f59, this, "9T54");
    });
    set(r1, "(As7K", function f60(r2, r3) {
      if (get(get(get(get(read(clip, "44{N"), "(K"), ";AH0"), get(this, "5R")), get(this, "6R")) == this) {
        set(get(get(get(read(clip, "44{N"), "(K"), ";AH0"), get(this, "5R")), get(this, "6R"), null);
      }
      set(this, "5R", r2);
      set(this, "6R", r3);
      set(get(get(get(read(clip, "44{N"), "(K"), ";AH0"), get(this, "5R")), get(this, "6R"), this);
    });
    r0 = function f61(r3, r4) {
      callSuper(f61, this, r3, r4);
      set(this, "6MQB", get(read(clip, "*r"), "[I6)L"));
      set(this, ")9E_l", 1);
      set(this, "6g,A", 3);
      set(this, "5q6i", false);
      set(this, "6X=-", amount(get(this, "6R")) < amount(get(read(clip, "*r"), "70fd")) * 0.5);
      if (get(this, "6X=-")) {
        set(this, "6g,A", 1);
        set(this, ")9E_l", 2);
        set(this, "5q6i", true);
      }
      set(this, "5q6i", amount(get(this, "6R")) < amount(get(read(clip, "*r"), "70fd")) * 0.5);
      if (get(get(read(clip, "44{N"), "(K"), "8)yt")) {
        set(this, "5q6i", !get(this, "5q6i"));
      }
      set(this, "2{49;", false);
      set(this, " AaP]", true);
      set(this, "*B", get(get(get(read(clip, "44{N"), "(K"), "+[5u5"), "length"));
      call(get(get(read(clip, "44{N"), "(K"), "+[5u5"), "push", this);
      set(this, ",D 7", call(get(read(clip, "44{N"), "(K"), "8u,1a", get(this, "5q6i")));
      call(this, "}ZF-m");
      call(this, "87vE7(");
    };
    set(read(clip, "74"), "4pedK", r0);
    set(r0, "__name__", ["74", "4pedK"]);
    set(r0, "__super__", get(read(clip, "74"), "7*JYm"));
    extend(r0, get(read(clip, "74"), "7*JYm"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "2ufmm", function f62() {
      set(get(this, "-iB="), "onPress", callValue(read(clip, "]6=8H("), "+P3J8(", this));
      set(get(this, "-iB="), "useHandCursor", true);
      if (get(get(read(clip, "44{N"), "(K"), "5_9yW") == null) {
        call(this, "+P3J8(");
      }
    });
    set(r1, "9Xx4D", function f63() {
      let r2, r3, r4, r5, r6, r7, r8, r9, r10;
      if (get(this, "1+ bb")) {
        r2 = 3;
        if (get(this, "6X=-")) {
          r2 = 1;
        }
        if (get(this, "6g,A") == r2) {
          if (get(this, "1VXmL") == null) {
            set(this, "1VXmL", call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcScope", get(read(clip, "44{N"), "(h4SU")));
          }
          set(get(this, "1VXmL"), "_x", add(call(read(clip, "*r"), " B00", get(this, "5R")), get(this, "0P")));
          set(get(this, "1VXmL"), "_y", add(call(read(clip, "*r"), "(B00", get(this, "6R")), get(this, "1P")));
          set(get(this, "1VXmL"), "_rotation", amount(get(this, "6g,A")) * 90);
          r3 = 0;
          r4 = true;
          r5 = 1;
          r6 = 10;
          while (amount(r5) < amount(r6)) {
            turn();
            r7 = r5;
            r5 = +amount(r5) + 1;
            r3 = add(r3, get(read(clip, "*r"), "-Wa["));
            r8 = get(get(read(clip, "*r"), "*e["), get(this, "6g,A"));
            r9 = add(get(this, "5R"), amount(get(r8, 0)) * amount(r7));
            r10 = add(get(this, "6R"), amount(get(r8, 1)) * amount(r7));
            if (get(get(get(get(read(clip, "44{N"), "(K"), ";AH0"), r9), r10) != null) {
              r4 = false;
              break;
            }
          }
          set(get(get(this, "1VXmL"), "smc"), "_width", r3);
          return r4;
        } else {
          call(this, "{85KL");
        }
      }
      return false;
    });
    set(r1, "+P3J8(", function f64() {
      call(get(get(read(clip, "44{N"), "(K"), "5_9yW"), "(yH5D(");
      set(get(read(clip, "44{N"), "(K"), "5_9yW", this);
      call(this, "==Uf7");
    });
    set(r1, "5tN[C", function f65() {
      let r2;
      r2 = create(get(read(clip, "+}B("), "525w="), this);
    });
    set(r1, "]R3J3", function f66() {
      set(get(this, "-iB="), "onPress", null);
      set(get(this, "-iB="), "useHandCursor", false);
    });
    set(r1, "32", null);
    set(r1, "-sS*J(", function f67() {
      call(get(read(clip, "44{N"), "(K"), "[v(YM", get(this, "5R"), get(this, "6R"), get(this, "5q6i"));
      set(get(read(clip, "44{N"), "(K"), "5h9i", true);
    });
    set(r1, ";-[;H", function f68() {
      let r3, r4, r5, r6, r7, r8;
      r3 = 0;
      r4 = 32;
      while (amount(r3) < amount(r4)) {
        turn();
        r5 = r3;
        r3 = +amount(r3) + 1;
        r6 = create(get(read(clip, "74"), "*DzW"));
        set(r6, "5R", get(this, "5R"));
        set(r6, "6R", get(this, "6R"));
        set(r6, "0P", amount(get(read(clip, "*r"), "-Wa[")) * 0.5);
        set(r6, "1P", amount(get(read(clip, "*r"), "-Wa[")) * 0.5);
        r7 = amount(call(read(clip, "Math"), "random")) * 6.28;
        r8 = amount(call(read(clip, "Math"), "random")) * 2;
        set(r6, "[b", amount(call(read(clip, "Math"), "cos", r7)) * amount(r8));
        set(r6, "]b", amount(call(read(clip, "Math"), "sin", r7)) * amount(r8));
        set(r6, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 60);
        set(r6, "+{eA+", 0.97);
        set(r6, "+y2a0(", 0);
        set(r6, "849kV", 0);
        set(r6, ")9E_l", 7);
        set(r6, "1*qn4", true);
        set(r6, "{b", 0 - (1.5 + amount(call(read(clip, "Math"), "random")) * 5));
        set(r6, "(KpGn", 0.2 + amount(call(read(clip, "Math"), "random")) * 0.3);
        set(r6, "4]xy", true);
        set(r6, "6b", (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 24);
        call(r6, "}ZF-m");
        call(r6, "]Qi__", 6);
        set(get(r6, "-iB="), "_rotation", amount(call(read(clip, "Math"), "random")) * 360);
        set(get(r6, "-iB="), "_x", get(r6, "0P"));
        set(get(r6, "-iB="), "_y", get(r6, "1P"));
      }
      call(get(this, "=S7A"), "gotoAndPlay", "death");
      set(this, "-iB=", null);
      call(this, ";F1nG(");
      callSuperMethod(f68, this, ";-[;H");
    });
    set(r1, "7SIBa", function f69(r2, r3) {
      let r4, r5;
      r4 = create(get(read(clip, "+}B("), "-Y=U"), this, r2, r3);
      r5 = call(this, "]L4qa", r2);
      set(this, "6g,A", r2);
      call(this, "]ZsEn");
      if (get(this, "1VXmL") != null) {
        call(this, "{85KL");
      }
      return r5;
    });
    set(r1, "5q6i", null);
    set(r1, "-21A*(", null);
    set(r1, "1+ bb", null);
    set(r1, "02xlH", null);
    set(r1, "2{49;", null);
    set(r1, "6X=-", null);
    set(r1, "8z948(", function f70() {
      let r2, r3, r4, r5, r6, r7, t1, s0;
      r2 = [];
      r3 = 0;
      r4 = 4;
      while (amount(r3) < amount(r4)) {
        turn();
        r5 = r3;
        r3 = +amount(r3) + 1;
        r6 = call(get(read(clip, "44{N"), "(K"), " U- a", get(this, "5R"), get(this, "6R"), r5);
        if (get(r6, "6MQB") == get(read(clip, "*r"), "[I6)L")) {
          r7 = r6;
          t1 = get(r7, "5q6i") != get(this, "5q6i");
          s0 = t1;
          if (!t1) {
            s0 = get(r7, "2{49;");
          }
          if (s0) {
            call(r2, "push", r5);
          }
        }
      }
      return r2;
    });
    set(r1, "]L4qa", function f71(r2) {
      let r3, r4, r5, r6, r7, r8, r9, r10;
      r3 = get(get(read(clip, "*r"), "*e["), r2);
      r4 = [];
      r5 = 1;
      r6 = 10;
      while (amount(r5) < amount(r6)) {
        turn();
        r7 = r5;
        r5 = +amount(r5) + 1;
        r8 = add(get(this, "5R"), amount(get(r3, 0)) * amount(r7));
        r9 = add(get(this, "6R"), amount(get(r3, 1)) * amount(r7));
        r10 = get(get(get(get(read(clip, "44{N"), "(K"), ";AH0"), r8), r9);
        if (r10 == null) {
          return r4;
        } else if (get(r10, "6MQB") == get(read(clip, "*r"), "[I6)L")) {
          call(r4, "push", r10);
        } else {
          return null;
        }
      }
      return null;
    });
    set(r1, "3*xAB(", function f72(r2) {
      let r3, r4, r5, r6, r7, r8, t1, s0;
      r3 = get(get(read(clip, "*r"), "*e["), r2);
      r4 = 1;
      r5 = 10;
      while (amount(r4) < amount(r5)) {
        turn();
        r6 = r4;
        r4 = +amount(r4) + 1;
        r7 = add(get(this, "5R"), amount(get(r3, 0)) * amount(r6));
        r8 = add(get(this, "6R"), amount(get(r3, 1)) * amount(r6));
        t1 = !call(get(read(clip, "44{N"), "(K"), "77ldJ(", r7, r8);
        s0 = t1;
        if (!t1) {
          s0 = call(get(read(clip, "44{N"), "(K"), "}c1]J(", r7, r8);
        }
        if (s0) {
          return amount(r6) - 1;
        } else if (call(get(read(clip, "44{N"), "(K"), "*y;0a", r7, r8) != null) {
          return r6;
        }
      }
      return null;
    });
    set(r1, ";F1nG(", function f73() {
      call(get(this, "[BcKC"), "removeMovieClip");
    });
    set(r1, "*B", null);
    set(r1, "*NPlJ(", function f74() {
      let r2;
      r2 = get(get(read(clip, "*r"), "*e["), get(this, "6g,A"));
      return call(get(read(clip, "44{N"), "(K"), "77ldJ(", add(get(this, "5R"), get(r2, 0)), add(get(this, "6R"), get(r2, 1)));
    });
    set(r1, "9T54", function f75() {
      let r3, r4, r5;
      call(this, "{85KL");
      call(get(get(read(clip, "44{N"), "(K"), "+[5u5"), "remove", this);
      r3 = get(this, "*B");
      r4 = get(get(get(read(clip, "44{N"), "(K"), "+[5u5"), "length");
      while (amount(r3) < amount(r4)) {
        turn();
        r5 = r3;
        r3 = +amount(r3) + 1;
        set(get(get(get(read(clip, "44{N"), "(K"), "+[5u5"), r5), "*B", +amount(get(get(get(get(read(clip, "44{N"), "(K"), "+[5u5"), r5), "*B")) - 1);
      }
      callSuperMethod(f75, this, "9T54");
    });
    set(r1, "(HQ+1", function f76() {
    });
    set(r1, ";hf78(", null);
    set(r1, "[BcKC", null);
    set(r1, "1VXmL", null);
    set(r1, "}SC6", function f77(r2, r3) {
      let r4, r5, r6, r7;
      r4 = call(this, "7SIBa", r2, r3);
      r5 = call(r4, "iterator");
      while (call(r5, "1ll a")) {
        turn();
        r6 = call(r5, "7Y-7");
        r7 = create(get(read(clip, "+}B("), "-Y=U"), r6, r2, r3);
      }
    });
    set(r1, "8VYz+", function f78(r2) {
      call(this, "}SC6", r2, call(this, "3*xAB(", r2));
    });
    set(r1, "(As7K", function f79(r3, r4) {
      let r5, t1, t2;
      callSuperMethod(f79, this, "(As7K", r3, r4);
      if (call(get(read(clip, "44{N"), "(K"), "}c1]J(", get(this, "5R"), get(this, "6R"))) {
        call(get(get(get(this, "-iB="), "smc"), "smc"), "gotoAndPlay", "boil");
        set(this, "-iB=", null);
        t1 = toText(get(get(read(clip, "44{N"), "(K"), ";20)y")) + " a poussé " + toText(get(this, ",D 7")) + " " + toText(call(read(clip, "44{N"), "2KbRX")) + " !";
        t2 = read(clip, "}-VbH");
        call(t2, "-v*N((", t1);
        call(this, "9T54");
      }
      r5 = call(get(read(clip, "44{N"), "(K"), "*y;0a", get(this, "5R"), get(this, "6R"));
      if (r5 != null) {
        call(get(read(clip, "44{N"), "(K"), "+*Atn", r5);
        call(read(clip, "}-VbH"), "-v*N((", toText(get(this, ",D 7")) + " a sauté sur une mine !");
        call(this, ";-[;H");
      }
    });
    set(r1, ",D 7", null);
    set(r1, "{85KL", function f80() {
      call(get(this, "1VXmL"), "removeMovieClip");
      set(this, "1VXmL", null);
    });
    set(r1, "==Uf7", function f81() {
      if (get(get(read(clip, "44{N"), "(K"), "5_9yW") == this) {
        call(this, "(yH5D(");
      }
      call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), ";CYOh", get(this, "-iB="), 50, 16777215);
      call(get(read(clip, "44{N"), "(K"), "9stz6(");
      set(this, ";hf78(", call(get(this, "32"), "*=_p_", "mcCurrentArrow", 0));
      set(get(this, ";hf78("), "_y", -10);
    });
    set(r1, "6g,A", null);
    set(r1, "59)Y_", function f82(r2) {
      let t1, s0, r3, r4;
      set(this, "1+ bb", r2);
      set(get(read(clip, "44{N"), "(K"), "5h9i", true);
      t1 = get(this, "5q6i");
      s0 = t1;
      if (t1) {
        s0 = call(read(clip, "}-VbH"), "+4Z+[");
      }
      label1: {
        if (s0) {
          r3 = call(get(get(read(clip, "44{N"), "(K"), "0ACp1"), "iterator");
          for (;;) {
            turn();
            if (call(r3, "1ll a")) {
              r4 = call(r3, "7Y-7");
              set(r4, "_visible", true);
            } else {
              break label1;
            }
          }
        }
      }
      call(this, "]ZsEn");
    });
    set(r1, ";iAR6(", function f83(r2) {
      set(this, "2{49;", r2);
      if (get(this, "2{49;")) {
        set(get(read(clip, "44{N"), "(K"), "5h9i", true);
      }
      call(this, "]ZsEn");
    });
    set(r1, "8Sfo6", function f84() {
      set(this, "[BcKC", call(get(this, "32"), "*=_p_", "mcName", 1));
      set(get(get(this, "[BcKC"), "+Da3+"), "text", get(this, ",D 7"));
    });
    set(r1, "=S7A", null);
    set(r1, ")9E_l", null);
    set(r1, "(yH5D(", function f85() {
      call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), ";CYOh", get(this, "-iB="), 0, 16777215);
      call(get(this, ";hf78("), "removeMovieClip");
    });
    set(r1, "87vE7(", function f86() {
      callSuperMethod(f86, this, "87vE7(");
    });
    set(r1, "]ZsEn", function f87() {
      let r2, t1, s0, r3, t2, t3;
      call(get(this, "-iB="), "gotoAndStop", 2);
      call(get(get(this, "-iB="), "smc"), "gotoAndStop", get(this, ")9E_l"));
      r2 = add(get(this, "6g,A"), 1);
      t1 = get(this, "2{49;");
      s0 = t1;
      if (t1) {
        t2 = get(this, "5q6i");
        s0 = t2;
        if (!t2) {
          t3 = call(get(read(clip, "44{N"), "(K"), "[SL2+");
          s0 = t3;
          if (!t3) {
            s0 = get(this, "02xlH");
          }
        }
      }
      if (s0) {
        r2 = add(r2, 4);
      }
      call(get(get(get(this, "-iB="), "smc"), "smc"), "gotoAndStop", r2);
      set(this, "32", create(get(read(clip, "9K"), "+7U K"), get(this, "-iB=")));
      set(this, "=S7A", get(get(get(this, "-iB="), "smc"), "smc"));
      r3 = 1;
      if (get(this, "1+ bb")) {
        r3 = 2;
      }
      call(get(get(this, "=S7A"), "9Q+("), "gotoAndStop", r3);
      call(get(get(this, "=S7A"), ";Q+("), "gotoAndStop", r3);
      call(this, "8Sfo6");
    });
    r0 = create(read(clip, "Object"));
    write(clip, "[Zk", r0);
    set(r0, "__ename__", ["[Zk"]);
    set(r0, "__constructs__", ["Init", "Play", "Draw", "Discard"]);
    set(r0, "7{Yku", function f88(r2) {
      let t1;
      t1 = ["7{Yku", 3, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "[OEL", function f89(r2) {
      let t1;
      t1 = ["[OEL", 2, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "-5;Q", function f90(r2, r3) {
      let t1;
      t1 = ["-5;Q", 0, r2, r3];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "756X", function f91(r2, r3, r4) {
      let t1;
      t1 = ["756X", 1, r2, r3, r4];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    r0 = create(read(clip, "Object"));
    write(clip, "0Uv4{", r0);
    set(r0, "__ename__", ["0Uv4{"]);
    set(r0, "__constructs__", ["Left", "Right", "Up", "Down", "Missile", "Laser", "Shield", "AllLeft", "AllRight", "AllUp", "AllDown", "Move", "MoveFast", "MoveAll", "Block", "Scope", "Mine", "Beam"]);
    t16 = ["9S2;Y", 10];
    set(t16, "__enum__", r0);
    set(t16, "toString", read(clip, ")PVyX"));
    set(r0, "9S2;Y", t16);
    t17 = ["]9vFY", 7];
    set(t17, "__enum__", r0);
    set(t17, "toString", read(clip, ")PVyX"));
    set(r0, "]9vFY", t17);
    t18 = ["]zFo3(", 8];
    set(t18, "__enum__", r0);
    set(t18, "toString", read(clip, ")PVyX"));
    set(r0, "]zFo3(", t18);
    t19 = ["]e7A=", 9];
    set(t19, "__enum__", r0);
    set(t19, "toString", read(clip, ")PVyX"));
    set(r0, "]e7A=", t19);
    t20 = ["2F+J", 17];
    set(t20, "__enum__", r0);
    set(t20, "toString", read(clip, ")PVyX"));
    set(r0, "2F+J", t20);
    t21 = ["525w=", 14];
    set(t21, "__enum__", r0);
    set(t21, "toString", read(clip, ")PVyX"));
    set(r0, "525w=", t21);
    t22 = ["}]AL", 3];
    set(t22, "__enum__", r0);
    set(t22, "toString", read(clip, ")PVyX"));
    set(r0, "}]AL", t22);
    t23 = ["6uSRG", 5];
    set(t23, "__enum__", r0);
    set(t23, "toString", read(clip, ")PVyX"));
    set(r0, "6uSRG", t23);
    t24 = ["*H*T", 0];
    set(t24, "__enum__", r0);
    set(t24, "toString", read(clip, ")PVyX"));
    set(r0, "*H*T", t24);
    t25 = [" M2U", 16];
    set(t25, "__enum__", r0);
    set(t25, "toString", read(clip, ")PVyX"));
    set(r0, " M2U", t25);
    t26 = ["[Ygl7", 4];
    set(t26, "__enum__", r0);
    set(t26, "toString", read(clip, ")PVyX"));
    set(r0, "[Ygl7", t26);
    set(r0, "-Y=U", function f92(r2) {
      let t1;
      t1 = ["-Y=U", 11, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, ")Hjy1", function f93(r2) {
      let t1;
      t1 = [")Hjy1", 13, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "5dFSM", function f94(r2) {
      let t1;
      t1 = ["5dFSM", 12, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    t27 = ["=im[K", 1];
    set(t27, "__enum__", r0);
    set(t27, "toString", read(clip, ")PVyX"));
    set(r0, "=im[K", t27);
    t28 = ["*nt7L", 15];
    set(t28, "__enum__", r0);
    set(t28, "toString", read(clip, ")PVyX"));
    set(r0, "*nt7L", t28);
    t29 = ["[u3Kg", 6];
    set(t29, "__enum__", r0);
    set(t29, "toString", read(clip, ")PVyX"));
    set(r0, "[u3Kg", t29);
    t30 = ["{J(", 2];
    set(t30, "__enum__", r0);
    set(t30, "toString", read(clip, ")PVyX"));
    set(r0, "{J(", t30);
    r0 = function f95() {
    };
    write(clip, "*r", r0);
    set(r0, "__name__", ["*r"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "9WIl7", function f96(r2) {
      let s0, s1, r3, r4;
      s0 = get(read(clip, "*r"), "-RYhJ");
      if (r2) {
        s1 = 3;
      } else {
        s1 = 2;
      }
      r3 = get(s0, s1);
      set(r3, " (", call(read(clip, "3Wt"), "9n6", amount(get(r3, " (")) * 0.2));
      s0 = get(read(clip, "*r"), "-RYhJ");
      if (r2) {
        s1 = 10;
      } else {
        s1 = 9;
      }
      r4 = get(s0, s1);
      set(r4, " (", 0);
    });
    set(r0, "1]}ST", function f97() {
      let r2, r3, r4, r5;
      r2 = 0;
      r3 = call(get(read(clip, "*r"), "-RYhJ"), "iterator");
      while (call(r3, "1ll a")) {
        turn();
        r4 = call(r3, "7Y-7");
        r2 = add(r2, get(r4, " ("));
      }
      r3 = call(get(get(read(clip, "44{N"), "(K"), "[7))b"), "random", r2);
      r2 = 0;
      r4 = call(get(read(clip, "*r"), "-RYhJ"), "iterator");
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
        r2 = add(r2, get(r5, " ("));
        if (amount(r2) > amount(r3)) {
          return get(r5, "1)");
        }
      }
      return null;
    });
    set(r0, ";e5{_", function f98(r2) {
      let r3, r4, r5, r6, r7, r8, r9, r10, t1, t2;
      r3 = call(get(read(clip, "*r"), "-RYhJ"), "copy");
      r4 = call(read(clip, "}-VbH"), "3qzMs", r2);
      if (get(read(clip, "44{N"), ")=R;3")) {
        r5 = !get(get(read(clip, "44{N"), "(K"), "8)yt");
        if (r2) {
          r5 = !r5;
        }
        r4 = [r5, r5, r5];
      }
      r5 = 0;
      r6 = get(r4, "length");
      while (amount(r5) < amount(r6)) {
        turn();
        r7 = r5;
        r5 = +amount(r5) + 1;
        if (get(r4, r7)) {
          r8 = r7;
          if (r8 == 0) {
            call(r3, "push", { "1)": get(read(clip, "0Uv4{"), "*nt7L"), " (": 30, "*": 1 });
          } else if (r8 == 1) {
            call(r3, "push", { "1)": call(read(clip, "0Uv4{"), "5dFSM", null), " (": 30, "*": 1 });
          } else if (r8 == 2) {
            call(r3, "push", { "1)": get(read(clip, "0Uv4{"), "2F+J"), " (": 70, "*": 1 });
          }
        }
      }
      r5 = [];
      r6 = call(r3, "iterator");
      while (call(r6, "1ll a")) {
        turn();
        r7 = call(r6, "7Y-7");
        r8 = 0;
        r9 = get(r7, "*");
        while (amount(r8) < amount(r9)) {
          turn();
          r10 = r8;
          r8 = +amount(r8) + 1;
          t1 = get(r7, "1)");
          t2 = call(get(get(read(clip, "44{N"), "(K"), "[7))b"), "random", add(get(r5, "length"), 1));
          call(r5, "insert", t2, t1);
        }
      }
      return r5;
    });
    set(r0, "=CJ2", function f99(r2, r3) {
      let s0, t1;
      s0 = !(amount(r2) < 0);
      if (!(amount(r2) < 0)) {
        s0 = !(amount(r3) < 0);
        if (!(amount(r3) < 0)) {
          t1 = amount(r2) < amount(get(read(clip, "*r"), "+9fc"));
          s0 = t1;
          if (t1) {
            s0 = amount(r3) < amount(get(read(clip, "*r"), "70fd"));
          }
        }
      }
      return s0;
    });
    set(r0, " B00", function f100(r2) {
      return amount(r2) * amount(get(read(clip, "*r"), "-Wa["));
    });
    set(r0, "(B00", function f101(r2) {
      return amount(r2) * amount(get(read(clip, "*r"), "-Wa["));
    });
    r0 = function f102(r3) {
      let r4, r5, r6, r7, r8, r9, r10, r11, r12;
      callSuper(f102, this);
      set(this, "9;j;C", call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcBeam", get(read(clip, "44{N"), ")lMLM")));
      set(get(this, "9;j;C"), "_x", call(read(clip, "*r"), " B00", add(get(r3, "5R"), 0.5)));
      set(get(this, "9;j;C"), "_y", call(read(clip, "*r"), "(B00", add(get(r3, "6R"), 0.5)));
      set(get(this, "9;j;C"), "_rotation", amount(get(r3, "6g,A")) * 90);
      r4 = get(r3, "5R");
      r5 = get(r3, "6R");
      r6 = get(get(read(clip, "*r"), "*e["), get(r3, "6g,A"));
      set(this, " ]55", []);
      r7 = 0;
      r8 = 0;
      r9 = 12;
      while (amount(r8) < amount(r9)) {
        turn();
        r10 = r8;
        r8 = +amount(r8) + 1;
        r4 = add(r4, get(r6, 0));
        r5 = add(r5, get(r6, 1));
        r7 = add(r7, get(read(clip, "*r"), "-Wa["));
        if (call(get(read(clip, "44{N"), "(K"), "}c1]J(", r4, r5)) {
          r7 = add(r7, 60);
          break;
        } else {
          r11 = get(get(get(get(read(clip, "44{N"), "(K"), ";AH0"), r4), r5);
          if (get(r11, "6MQB") == get(read(clip, "*r"), "[I6)L")) {
            r12 = r11;
            if (get(r12, "2{49;")) {
              set(r12, "02xlH", true);
              call(r12, "]ZsEn");
              if (get(r3, "2{49;")) {
                set(r3, "02xlH", true);
                call(r3, "]ZsEn");
              } else {
                call(r3, ";-[;H");
              }
              break;
            }
          }
          call(r11, ";-[;H");
        }
      }
      set(get(get(this, "9;j;C"), "*;D)"), "_xscale", r7);
      call(this, "0 -}=(", 0);
      set(this, "2VhU6", 0);
    };
    set(read(clip, "+}B("), "2F+J", r0);
    set(r0, "__name__", ["+}B(", "2F+J"]);
    set(r0, "__super__", read(clip, "4+=I"));
    extend(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "9T54", function f103() {
      call(get(this, "9;j;C"), "removeMovieClip");
      callSuperMethod(f103, this, "9T54");
    });
    set(r1, " ]55", null);
    set(r1, "9;j;C", null);
    set(r1, "0 -}=(", function f104(r2) {
      set(get(get(this, "9;j;C"), "*;D)"), "_yscale", amount(r2) * 100);
      set(get(get(this, "9;j;C"), "4iJ"), "_xscale", amount(r2) * 100);
      set(get(get(this, "9;j;C"), "4iJ"), "_yscale", amount(r2) * 100);
    });
    set(r1, "2VhU6", null);
    set(r1, "87vE7(", function f105() {
      let r3, r4;
      callSuperMethod(f105, this, "87vE7(");
      set(this, "2VhU6", +amount(get(this, "2VhU6")) + 1);
      r3 = 10;
      r4 = 20;
      if (amount(get(this, "2VhU6")) < amount(r3)) {
        call(this, "0 -}=(", call(read(clip, "Math"), "pow", amount(get(this, "2VhU6")) / amount(r3), 0.5));
      }
      if (amount(get(this, "2VhU6")) > amount(r4)) {
        call(this, "0 -}=(", 1 - amount(call(read(clip, "Math"), "pow", (amount(get(this, "2VhU6")) - amount(r4)) / amount(r3), 0.5)));
      }
      if (amount(get(this, "2VhU6")) > amount(add(r4, r3))) {
        call(this, "9T54");
      }
    });
    r0 = function f106(r3, r4, r5) {
      let r6;
      callSuper(f106, this);
      set(this, "6MQB", get(read(clip, "*r"), "0)kU"));
      if (r5 == null) {
        r5 = 1;
      }
      set(this, "74", r3);
      set(this, "-2", r4);
      set(this, "5T6+", amount(r5) * amount(get(read(clip, "*r"), "-Wa[")));
      set(this, "}Yax5", 5);
      set(this, "0nE{", false);
      r6 = get(get(read(clip, "*r"), "*e["), get(this, "-2"));
      set(this, "2[", add(get(get(this, "74"), "5R"), amount(get(r6, 0)) * amount(r5)));
      set(this, "3[", add(get(get(this, "74"), "6R"), amount(get(r6, 1)) * amount(r5)));
      set(get(get(get(read(clip, "44{N"), "(K"), ";AH0"), get(get(this, "74"), "5R")), get(get(this, "74"), "6R"), null);
    };
    set(read(clip, "+}B("), "-Y=U", r0);
    set(r0, "__name__", ["+}B(", "-Y=U"]);
    set(r0, "__super__", read(clip, "4+=I"));
    extend(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "-2", null);
    set(r1, "5T6+", null);
    set(r1, "74", null);
    set(r1, "9T54", function f107() {
      set(get(this, "74"), "[b", 0);
      set(get(this, "74"), "]b", 0);
      call(get(this, "74"), "(As7K", get(this, "2["), get(this, "3["));
      callSuperMethod(f107, this, "9T54");
    });
    set(r1, "}Yax5", null);
    set(r1, "2[", null);
    set(r1, "3[", null);
    set(r1, "87vE7(", function f108() {
      let r3, r4;
      callSuperMethod(f108, this, "87vE7(");
      if (get(this, "5T6+") != 0) {
        r3 = get(get(read(clip, "*r"), "*e["), get(this, "-2"));
        r4 = call(read(clip, "Math"), "min", get(this, "5T6+"), amount(get(this, "}Yax5")) * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
        set(this, "5T6+", amount(get(this, "5T6+")) - amount(r4));
        set(get(this, "74"), "[b", amount(get(r3, 0)) * amount(r4));
        set(get(this, "74"), "]b", amount(get(r3, 1)) * amount(r4));
        call(get(this, "74"), "87vE7(");
      } else {
        call(this, "9T54");
        return undefined;
      }
    });
    t31 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t31, "0000", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "geom");
    t32 = namesOf(r2);
    s0 = t32;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f109(r3, r4) {
      let r5, r6, t1, t2;
      r5 = get(get(get(get(read(clip, "44{N"), "(K"), ";AH0"), r3), r4);
      if (get(r5, "6MQB") == get(read(clip, "*r"), "[I6)L")) {
        r6 = r5;
        t1 = toText(get(get(read(clip, "44{N"), "(K"), ";20)y")) + " " + toText(call(read(clip, "44{N"), "3Hggy")) + " " + toText(get(r6, ",D 7")) + " !";
        t2 = read(clip, "}-VbH");
        call(t2, "-v*N((", t1);
        call(r6, ";-[;H");
      }
      callSuper(f109, this, r3, r4);
      set(this, "6MQB", get(read(clip, "*r"), "]baBA"));
      call(this, "}ZF-m");
      call(this, "87vE7(");
    };
    set(read(clip, "74"), "525w=", r0);
    set(r0, "__name__", ["74", "525w="]);
    set(r0, "__super__", get(read(clip, "74"), "7*JYm"));
    extend(r0, get(read(clip, "74"), "7*JYm"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, ";-[;H", function f110() {
      let r3, r4, r5, r6, r7, r8, r9;
      r3 = 15;
      r4 = 0;
      r5 = r3;
      while (amount(r4) < amount(r5)) {
        turn();
        r6 = r4;
        r4 = +amount(r4) + 1;
        r7 = create(get(read(clip, "74"), "*DzW"));
        set(r7, "5R", get(this, "5R"));
        set(r7, "6R", get(this, "6R"));
        set(r7, "0P", amount(get(read(clip, "*r"), "-Wa[")) * 0.5);
        set(r7, "1P", amount(get(read(clip, "*r"), "-Wa[")) * 0.5);
        r8 = amount(call(read(clip, "Math"), "random")) * 6.28;
        r9 = 0.5 + amount(call(read(clip, "Math"), "random")) * 3;
        set(r7, "[b", amount(call(read(clip, "Math"), "cos", r8)) * amount(r9));
        set(r7, "]b", amount(call(read(clip, "Math"), "sin", r8)) * amount(r9));
        set(r7, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 60);
        set(r7, "+{eA+", 0.97);
        set(r7, "+y2a0(", 0.5);
        set(r7, "849kV", 0);
        set(r7, ")9E_l", 6);
        set(r7, "{b", 0 - (2 + amount(call(read(clip, "Math"), "random")) * 5));
        set(r7, "(KpGn", 0.2 + amount(call(read(clip, "Math"), "random")) * 0.3);
        set(r7, "4]xy", true);
        call(r7, "3BjX_", 50 + amount(call(read(clip, "Math"), "random")) * 60);
        set(r7, "6b", (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 24);
        call(r7, "}ZF-m");
        call(r7, "]Qi__", 10 * (amount(get(r7, "5DZk5")) / 100));
        set(get(r7, "-iB="), "_rotation", amount(call(read(clip, "Math"), "random")) * 360);
        set(get(r7, "-iB="), "_x", get(r7, "0P"));
        set(get(r7, "-iB="), "_y", get(r7, "1P"));
      }
      callSuperMethod(f110, this, ";-[;H");
    });
    set(r1, "]ZsEn", function f111() {
      call(get(this, "-iB="), "gotoAndStop", 3);
    });
    r0 = function f112(r3) {
      callSuper(f112, this, r3);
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
    set(r1, "9T54", function f113() {
      callSuperMethod(f113, this, "9T54");
    });
    set(r1, "4vK_Q", function f114(r2) {
      set(this, "6x9p", r2);
      set(get(this, "-iB="), "_alpha", get(this, "6x9p"));
    });
    set(r1, ";)bt5", null);
    set(r1, "2VhU6", null);
    set(r1, "+7{{r", function f115(r2, r3, r4) {
      let r5, r6;
      if (r4 == null) {
        r4 = 1 / 0;
      }
      r5 = amount(get(r2, "((")) - amount(get(this, "(("));
      r6 = amount(get(r2, ")(")) - amount(get(this, ")("));
      set(this, "[b", add(get(this, "[b"), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r5) * amount(r3), r4)));
      set(this, "]b", add(get(this, "]b"), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r6) * amount(r3), r4)));
    });
    set(r1, "87vE7(", function f116() {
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
        callSuperMethod(f116, this, "87vE7(");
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
    r0 = function f117(r3) {
      let r4, r0, t1;
      callSuper(f117, this);
      r4 = get(get(read(clip, "*r"), "*e["), get(r3, "6g,A"));
      set(this, "5R", add(get(r3, "5R"), get(r4, 0)));
      set(this, "6R", add(get(r3, "6R"), get(r4, 1)));
      set(this, "90", call(read(clip, "*r"), " B00", add(get(this, "5R"), 0.5)));
      set(this, ";0", call(read(clip, "*r"), "(B00", add(get(this, "6R"), 0.5)));
      set(this, ")gv94", []);
      set(this, "}+", create(get(read(clip, "74"), "525w="), get(this, "5R"), get(this, "6R")));
      r0 = 0;
      t1 = get(get(this, "}+"), "-iB=");
      set(get(get(this, "}+"), "-iB="), "_yscale", 0);
      set(t1, "_xscale", r0);
    };
    set(read(clip, "+}B("), "525w=", r0);
    set(r0, "__name__", ["+}B(", "525w="]);
    set(r0, "__super__", read(clip, "4+=I"));
    extend(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "}+", null);
    set(r1, "90", null);
    set(r1, ";0", null);
    set(r1, "9T54", function f118() {
      let r3, r4, r5, r6, r7, t1, t2, r8;
      r3 = 0.3;
      while (amount(get(get(this, ")gv94"), "length")) > 0) {
        turn();
        r4 = call(get(this, ")gv94"), "pop");
        r5 = amount(get(r4, "((")) - amount(get(this, "90"));
        r6 = amount(get(r4, ")(")) - amount(get(this, ";0"));
        r7 = call(read(clip, "Math"), "atan2", r6, r5);
        t1 = call(read(clip, "Math"), "sqrt", amount(r5) * amount(r5) + amount(r6) * amount(r6));
        t2 = read(clip, "Math");
        r8 = call(t2, "max", t1, 3);
        set(r4, "[b", amount(call(read(clip, "Math"), "cos", r7)) * amount(r8) * amount(r3));
        set(r4, "]b", amount(call(read(clip, "Math"), "sin", r7)) * amount(r8) * amount(r3));
        set(r4, "+{eA+", 0.9);
        set(r4, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 10);
        set(r4, "849kV", 0);
      }
      callSuperMethod(f118, this, "9T54");
    });
    set(r1, ")gv94", null);
    set(r1, "5R", null);
    set(r1, "6R", null);
    set(r1, "2VhU6", null);
    set(r1, "87vE7(", function f119() {
      let r3, r4, r5, r6, r7, r8, r9, t1, t2;
      callSuperMethod(f119, this, "87vE7(");
      r3 = 0;
      r4 = 2;
      while (amount(r3) < amount(r4)) {
        turn();
        r5 = r3;
        r3 = +amount(r3) + 1;
        r6 = "partStone";
        r6 = "mcStone";
        t1 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", r6, get(read(clip, "44{N"), "5;OW;"));
        t2 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
        r7 = create(t2, t1);
        r8 = amount(call(read(clip, "Math"), "random")) * 6.28;
        r9 = 10 + amount(call(read(clip, "Math"), "random")) * 30;
        set(r7, "((", add(get(this, "90"), amount(call(read(clip, "Math"), "cos", r8)) * amount(r9)));
        set(r7, ")(", add(get(this, ";0"), amount(call(read(clip, "Math"), "sin", r8)) * amount(r9)));
        call(get(this, ")gv94"), "push", r7);
      }
      r3 = call(get(this, ")gv94"), "iterator");
      while (call(r3, "1ll a")) {
        turn();
        r4 = call(r3, "7Y-7");
        r5 = amount(get(this, "90")) - amount(get(r4, "(("));
        r6 = amount(get(this, ";0")) - amount(get(r4, ")("));
        r7 = call(read(clip, "Math"), "atan2", r6, r5);
        r8 = call(read(clip, "Math"), "sqrt", amount(r5) * amount(r5) + amount(r6) * amount(r6));
        r9 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 1, (30 - amount(r8)) * 0.25, r8);
        set(r4, "((", add(get(r4, "(("), amount(call(read(clip, "Math"), "cos", r7)) * amount(r9)));
        set(r4, ")(", add(get(r4, ")("), amount(call(read(clip, "Math"), "sin", r7)) * amount(r9)));
        call(r4, "3BjX_", 100 - amount(r8) * 2);
        if (r9 == 0) {
          call(get(this, ")gv94"), "remove", r4);
          call(r4, "9T54");
        }
      }
      set(get(get(this, "}+"), "-iB="), "_xscale", call(read(clip, "Math"), "min", add(get(get(get(this, "}+"), "-iB="), "_xscale"), 5 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))), 100));
      set(get(get(this, "}+"), "-iB="), "_yscale", get(get(get(this, "}+"), "-iB="), "_xscale"));
      if (get(get(get(this, "}+"), "-iB="), "_xscale") == 100) {
        call(this, "9T54");
      }
    });
    r0 = function f120(r2, r3) {
      set(this, "9]A", r2);
      set(this, "2KA", r3);
    };
    write(clip, "-UHXC", r0);
    set(r0, "__name__", ["-UHXC"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1ll a", function f121() {
      return amount(get(this, "9]A")) < amount(get(this, "2KA"));
    });
    set(r1, "2KA", null);
    set(r1, "9]A", null);
    set(r1, "7Y-7", function f122() {
      let t1;
      t1 = get(this, "9]A");
      set(this, "9]A", +amount(get(this, "9]A")) + 1);
      return t1;
    });
    r0 = function f123(r3, r4, r5, r6) {
      let r7;
      if (get(get(read(clip, "74"), ")KdMx"), "{-XOI") == null) {
        set(get(read(clip, "74"), ")KdMx"), "{-XOI", []);
      }
      call(get(get(read(clip, "74"), ")KdMx"), "{-XOI"), "push", this);
      call(get(get(read(clip, "44{N"), "(K"), " p[2,("), "push", this);
      callSuper(f123, this);
      if (r6 == null) {
        r6 = 4;
      }
      set(this, "5R", r3);
      set(this, "6R", r4);
      set(this, "6g,A", r5);
      set(this, ")9E_l", r6);
      set(this, "5GsKc", true);
      set(this, "=4]wZ", false);
      r7 = get(get(read(clip, "*r"), "*e["), get(this, "6g,A"));
      set(this, "[b", amount(get(r7, 0)) * amount(get(get(read(clip, "74"), ")KdMx"), "[c4gL")));
      set(this, "]b", amount(get(r7, 1)) * amount(get(get(read(clip, "74"), ")KdMx"), "[c4gL")));
      call(this, "}ZF-m");
    };
    set(read(clip, "74"), ")KdMx", r0);
    set(r0, "__name__", ["74", ")KdMx"]);
    set(r0, "__super__", read(clip, "9)DM2"));
    extend(r0, read(clip, "9)DM2"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "{-XOI", null);
    set(r1, "88rS(", function f124() {
      call(get(get(read(clip, "74"), ")KdMx"), "{-XOI"), "remove", this);
      call(this, "9T54");
    });
    set(r1, "=4]wZ", null);
    set(r1, "]nNXg", function f125(r2, r3) {
      let r4, r5, t1, t2, r6, r7, r8, r9, r10, r11, r12, r13, r14, r15, t3, t4;
      if (call(read(clip, "*r"), "=CJ2", r2, r3)) {
        r4 = get(get(get(get(read(clip, "44{N"), "(K"), ";AH0"), r2), r3);
        if (get(r4, "6MQB") == get(read(clip, "*r"), "]baBA")) {
          if (!get(this, "=4]wZ")) {
            call(r4, ";-[;H");
          }
          call(this, "88rS(");
        }
        if (get(r4, "6MQB") == get(read(clip, "*r"), "[I6)L")) {
          r5 = r4;
          if (get(r5, "2{49;")) {
            if (get(this, "=4]wZ")) {
              if (get(r5, "-21A*(")) {
                call(read(clip, "}-VbH"), "-v*N((", "le bouclier de " + toText(get(r5, ",D 7")) + " est détruit !");
              } else {
                set(r5, "-21A*(", true);
                set(r5, "02xlH", true);
                call(r5, "]ZsEn");
                r6 = 0;
                r7 = 2;
                while (amount(r6) < amount(r7)) {
                  turn();
                  r8 = r6;
                  r6 = +amount(r6) + 1;
                  t3 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), ")GiA", amount(add(get(this, "6g,A"), amount(r8) * 2)) - 1, 4);
                  t4 = read(clip, "3Wt");
                  r9 = call(t4, "9n6", t3);
                  r10 = create(get(read(clip, "74"), ")KdMx"), r2, r3, r9, 6);
                  set(r10, "=4]wZ", true);
                }
                call(read(clip, "}-VbH"), "-v*N((", toText(get(r5, ",D 7")) + " a devié le tir du laser grâce a son bouclier !");
              }
              r6 = 20;
              r7 = 4;
              r8 = 0;
              r9 = r6;
              while (amount(r8) < amount(r9)) {
                turn();
                r10 = r8;
                r8 = +amount(r8) + 1;
                r11 = create(get(read(clip, "74"), "*DzW"));
                set(r11, "5R", r2);
                set(r11, "6R", r3);
                r12 = amount(r10) / amount(r6) * 6.28;
                r13 = call(read(clip, "Math"), "cos", r12);
                r14 = call(read(clip, "Math"), "sin", r12);
                r15 = 0.5 + amount(call(read(clip, "Math"), "random")) * 3;
                set(r11, "0P", amount(get(read(clip, "*r"), "-Wa[")) * 0.5 + amount(r13) * amount(r15) * amount(r7));
                set(r11, "1P", amount(get(read(clip, "*r"), "-Wa[")) * 0.5 + amount(r13) * amount(r15) * amount(r7));
                set(r11, "2P", 0.5);
                set(r11, "[b", amount(r13) * amount(r15));
                set(r11, "]b", amount(r14) * amount(r15));
                set(r11, "{b", 0 - (1.5 + amount(call(read(clip, "Math"), "random")) * 5));
                set(r11, "(KpGn", 0.15 + amount(call(read(clip, "Math"), "random")) * 0.3);
                set(r11, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 80);
                set(r11, ")9E_l", 5);
                set(r11, "=utrs", 1);
                set(r11, "+{eA+", 0.98);
                call(r11, "}ZF-m");
                call(r11, "1Wq9n");
              }
              call(this, "9T54");
            } else {
              call(r5, ";iAR6(", false);
            }
          } else {
            t1 = toText(get(get(read(clip, "44{N"), "(K"), ";20)y")) + " " + toText(call(read(clip, "44{N"), "3Hggy")) + " " + toText(get(r5, ",D 7")) + " !";
            t2 = read(clip, "}-VbH");
            call(t2, "-v*N((", t1);
            call(r5, ";-[;H");
          }
          call(this, "88rS(");
          return;
        }
      } else {
        call(this, "88rS(");
      }
    });
    set(r1, "6g,A", null);
    set(r1, ")9E_l", null);
    set(r1, "87vE7(", function f126() {
      let r3, r4, r5, r6, t1, t2, r7, t3, t4;
      label1: {
        callSuperMethod(f126, this, "87vE7(");
        if (!get(this, "=4]wZ")) {
          r3 = 3;
          r4 = 0;
          r5 = 3;
          for (;;) {
            turn();
            if (amount(r4) < amount(r5)) {
              r6 = r4;
              r4 = +amount(r4) + 1;
              t1 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "partIce", get(read(clip, "44{N"), "5;OW;"));
              t2 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
              r7 = create(t2, t1);
              set(r7, "((", add(call(read(clip, "*r"), " B00", get(this, "5R")), get(this, "0P")));
              set(r7, ")(", add(call(read(clip, "*r"), "(B00", get(this, "6R")), get(this, "1P")));
              set(r7, "[b", amount(get(this, "[b")) * 0.3 + (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r3));
              set(r7, "]b", amount(get(this, "]b")) * 0.3 + (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r3));
              set(r7, "+{eA+", 0.95);
              t3 = call(read(clip, "3Wt"), "random", get(get(r7, "-iB="), "_totalframes"));
              t4 = get(r7, "-iB=");
              call(t4, "gotoAndPlay", t3);
              set(r7, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 20);
              call(r7, "4u=dZ");
            } else {
              break label1;
            }
          }
        }
      }
    });
    set(r1, "]ZsEn", function f127() {
      call(get(this, "-iB="), "gotoAndStop", get(this, ")9E_l"));
      call(get(get(this, "-iB="), "smc"), "gotoAndStop", add(get(this, "6g,A"), 1));
    });
    r0 = function f128(r3) {
      callSuper(f128, this, r3);
      set(get(this, "-iB="), "onPress", callValue(read(clip, "]6=8H("), "*HF", this));
    };
    write(clip, "[l_TE(", r0);
    set(r0, "__name__", ["[l_TE("]);
    set(r0, "__super__", read(clip, "]CX"));
    extend(r0, read(clip, "]CX"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*HF", function f129() {
      call(get(read(clip, "44{N"), "(K"), "4z}hE(");
      call(this, "9T54");
    });
    set(r1, "87vE7(", function f130() {
      callSuperMethod(f130, this, "87vE7(");
    });
    r0 = function f131() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "73m", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "73m"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "2K", function f132(r2, r3, r4) {
      let t1, t2;
      t1 = call(read(clip, "Math"), "max", r2, r3);
      t2 = read(clip, "Math");
      return call(t2, "min", t1, r4);
    });
    set(r0, ")GiA", function f133(r2, r3) {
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
    set(r0, "0Yj1", function f134(r2, r3) {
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
    r0 = function f135() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "75+O", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "75+O"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "}1A{_", function f136(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "sqrt", amount(r4) * amount(r4) + amount(r5) * amount(r5));
    });
    set(r0, ")153L", function f137(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "atan2", r5, r4);
    });
    r0 = function f138() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "0[Y", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "0[Y"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "{SXC{", function f139(r2) {
      return { "=": r2 >> 16, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "4bfMH(", function f140(r2) {
      return get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, "2ya 0(", function f141(r2) {
      return { "(": r2 >>> 24, "=": r2 >> 16 & 255, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "{mMU7(", function f142(r2) {
      return get(r2, "(") << 24 | get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, ";CYOh", function f143(r2, r3, r4, r5) {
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
    set(r0, "(H5 S", function f144(r2, r3, r4) {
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
    set(r0, "+Dqv=(", function f145(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r7);
    });
    set(r0, "}*Hki", function f146(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))), "(": call(read(clip, "3Wt"), "9n6", amount(get(r5, "(")) * amount(r4) + amount(get(r6, "(")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r7);
    });
    set(r0, "82z7S", function f147(r2) {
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
    r0 = function f148() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "(Xt", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "(Xt"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(B+[0", function f149(r2, r3, r4) {
      return call(call(r2, "split", r3), "join", r4);
    });
    r0 = function f150() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "+43N", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "+43N"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "1U;0", function f151(r2, r3, r4, r5, r6) {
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
    set(r0, "-A=)", function f152(r2, r3, r4) {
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
    set(r0, "=4H0", function f153(r2, r3, r4, r5) {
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
    r0 = function f154(r2) {
      let r3, r4, r5;
      if (r2 == null) {
        r2 = 0;
      }
      set(this, "9U6", 0);
      set(this, ")J}C", create(read(clip, "Array")));
      r3 = 0;
      r4 = 55;
      while (amount(r3) < amount(r4)) {
        turn();
        r5 = r3;
        r3 = +amount(r3) + 1;
        r2 = call(read(clip, "3Wt"), "9n6", amount(r2) * 1103515245) & 1073741823;
        r2 = add(r2, 12345);
        r2 = r2 & 1073741823;
        call(get(this, ")J}C"), "push", r2);
      }
    };
    set(read(clip, "9K"), "6Nqp+(", r0);
    set(r0, "__name__", ["9K", "6Nqp+("]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "9U6", null);
    set(r1, "9n6", function f155() {
      let r2;
      set(this, "9U6", amount(add(get(this, "9U6"), 1)) % 55);
      r2 = add(get(get(this, ")J}C"), amount(add(get(this, "9U6"), 24)) % 55), get(this, "9U6")) & 1073741823;
      set(get(this, ")J}C"), get(this, "9U6"), r2);
      return r2;
    });
    set(r1, "*s};", function f156() {
      return amount(call(this, "9n6")) / 1073741824;
    });
    set(r1, "random", function f157(r2) {
      return amount(call(this, "9n6")) % amount(r2);
    });
    set(r1, ")J}C", null);
    r0 = function f158(r2) {
      set(this, "-iB=", r2);
      set(read(clip, "44{N"), "(K", this);
      set(this, "32", create(get(read(clip, "9K"), "+7U K"), get(this, "-iB=")));
      set(this, "=n-((", false);
      call(read(clip, "}-VbH"), "5nwDR", false);
      set(this, "9P-r", []);
      set(this, ",X2))", []);
      set(this, " p[2,(", []);
      set(this, "1{aTV", 0);
    };
    write(clip, "44{N", r0);
    set(r0, "__name__", ["44{N"]);
    set(r0, "__interfaces__", [read(clip, "7Pm20(")]);
    implement(r0, read(clip, "7Pm20("));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(K", null);
    set(r0, "3Hggy", function f159() {
      return get(get(read(clip, "44{N"), "-MiS0"), call(get(get(read(clip, "44{N"), "(K"), " ;1ky"), "random", get(get(read(clip, "44{N"), "-MiS0"), "length")));
    });
    set(r0, "2KbRX", function f160() {
      return get(get(read(clip, "44{N"), "-G[dy"), call(get(get(read(clip, "44{N"), "(K"), " ;1ky"), "random", get(get(read(clip, "44{N"), "-G[dy"), "length")));
    });
    set(r1, "(Z5fM", function f161(r2, r3) {
      let r4, t1, s0, r5, r6, r7;
      r4 = create(read(clip, "=i{J"), call(get(this, "32"), "*=_p_", "mcCard", get(read(clip, "44{N"), "=RMp1")));
      call(r4, "(8xOI(", r2);
      set(r4, "(-1u", r3);
      t1 = get(r4, "(-1u");
      s0 = t1;
      if (!t1) {
        s0 = get(this, "=n-((");
      }
      if (s0) {
        call(r4, ",93A");
      } else {
        call(r4, "1]51");
      }
      if (!call(read(clip, "}-VbH"), "+4Z+[")) {
        call(r4, "1]51");
      }
      r5 = call(this, ";ygEL(", get(r4, "(-1u"));
      r6 = -1;
      if (r3) {
        r6 = 1;
      }
      set(r4, "((", call(read(clip, "]CX"), " B00", amount(get(r5, "length")) - 1));
      set(r4, ")(", call(read(clip, "]CX"), "(B00", r6));
      r7 = 1;
      if (amount(get(r4, ")(")) < amount(get(read(clip, "*r"), "*OA")) * 0.5) {
        r7 = amount(r7) * -1;
      }
      set(r4, ")(", add(get(r4, ")("), amount(r7) * 100));
      call(this, "-)OC{");
    });
    set(r1, "[v(YM", function f162(r2, r3, r4) {
      let r5, s0, s2, r6;
      if (get(this, "0ACp1") == null) {
        set(this, "0ACp1", []);
      }
      r5 = call(get(this, "6QA"), "*=_p_", "mcMine", get(read(clip, "44{N"), "(h4SU"));
      set(r5, "_x", call(read(clip, "*r"), " B00", add(r2, 0.5)));
      set(r5, "_y", call(read(clip, "*r"), "(B00", add(r3, 0.5)));
      set(r5, "5R", r2);
      set(r5, "6R", r3);
      s0 = r5;
      s2 = r4;
      if (!r4) {
        s2 = call(this, "[SL2+");
      }
      if (s2) {
        s2 = call(read(clip, "}-VbH"), "+4Z+[");
      }
      set(s0, "_visible", s2);
      if (get(r5, "_visible")) {
        r6 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcOnde", get(read(clip, "44{N"), "(h4SU"));
        set(r6, "_x", get(r5, "_x"));
        set(r6, "_y", get(r5, "_y"));
      }
      call(get(this, "0ACp1"), "push", r5);
    });
    set(r1, "5acRP", function f163(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10;
      r4 = call(this, "+CD21", r3);
      r5 = [];
      r6 = call(r4, "iterator");
      while (call(r6, "1ll a")) {
        turn();
        label1: {
          r7 = call(r6, "7Y-7");
          if (call(r7, "]L4qa", r2) != null) {
            r8 = call(r7, "7SIBa", r2);
            r9 = call(r8, "iterator");
            for (;;) {
              turn();
              if (call(r9, "1ll a")) {
                r10 = call(r9, "7Y-7");
                call(r5, "push", r10);
              } else {
                break label1;
              }
            }
          }
        }
      }
      r6 = call(r5, "iterator");
      while (call(r6, "1ll a")) {
        turn();
        r7 = call(r6, "7Y-7");
        r8 = true;
        r9 = call(r4, "iterator");
        while (call(r9, "1ll a")) {
          turn();
          r10 = call(r9, "7Y-7");
          if (r10 == r7) {
            r8 = false;
            break;
          }
        }
        if (r8) {
          create(get(read(clip, "+}B("), "-Y=U"), r7, r2);
          call(r4, "push", r7);
        }
      }
    });
    set(r1, "9P-r", null);
    set(r1, ";+", null);
    set(r1, "[7))b", null);
    set(r1, ",X2))", null);
    set(r1, "9{-z", function f164() {
      let r2, r3, r4, r5, r6, r7, r8;
      r2 = [false, false, false, false];
      r3 = call(this, "+CD21", true);
      r4 = 0;
      r5 = 4;
      while (amount(r4) < amount(r5)) {
        turn();
        r6 = r4;
        r4 = +amount(r4) + 1;
        r7 = call(r3, "iterator");
        while (call(r7, "1ll a")) {
          turn();
          r8 = call(r7, "7Y-7");
          if (call(r8, "]L4qa", r6) != null) {
            set(r2, r6, true);
            break;
          }
        }
      }
      return r2;
    });
    set(r1, "9stz6(", function f165() {
      let r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, s0, r12;
      r2 = get(this, "5_9yW");
      r3 = call(get(this, ",X2))"), "iterator");
      while (call(r3, "1ll a")) {
        turn();
        r4 = call(r3, "7Y-7");
        r5 = true;
        r6 = [];
        if (get(r4, "(-1u")) {
          r7 = get(r4, ";8,PR");
          r8 = get(r7, 1);
          if (r8 === 1) {
            r5 = call(r2, "]L4qa", 0) != null;
          } else if (r8 === 3) {
            r5 = call(r2, "]L4qa", 1) != null;
          } else if (r8 === 0) {
            r5 = call(r2, "]L4qa", 2) != null;
          } else if (r8 === 2) {
            r5 = call(r2, "]L4qa", 3) != null;
          } else if (r8 !== 4) {
            if (r8 === 5) {
              r5 = amount(get(call(r2, "8z948("), "length")) > 0;
            } else if (r8 === 6) {
              r5 = !get(r2, "2{49;");
            } else if (r8 !== 8) {
              if (r8 !== 10) {
                if (r8 !== 7) {
                  if (r8 !== 9) {
                    if (r8 === 13) {
                      r8 = get(r7, 2);
                      r6 = call(this, "9{-z");
                    } else if (r8 === 11) {
                      r8 = get(r7, 2);
                      r5 = false;
                      r9 = 0;
                      r10 = 4;
                      while (amount(r9) < amount(r10)) {
                        turn();
                        r11 = r9;
                        r9 = +amount(r9) + 1;
                        r12 = call(r2, "]L4qa", r11) != null;
                        call(r6, "push", r12);
                        if (r12) {
                          r5 = true;
                        }
                      }
                    } else if (r8 === 12) {
                      r8 = get(r7, 2);
                      r5 = false;
                      r9 = 0;
                      r10 = 4;
                      while (amount(r9) < amount(r10)) {
                        turn();
                        r11 = r9;
                        r9 = +amount(r9) + 1;
                        r12 = call(r2, "]L4qa", r11) != null;
                        call(r6, "push", r12);
                        if (r12) {
                          r5 = true;
                        }
                      }
                    } else if (r8 === 14) {
                      r8 = get(get(read(clip, "*r"), "*e["), get(r2, "6g,A"));
                      r9 = add(get(r2, "5R"), get(r8, 0));
                      r10 = add(get(r2, "6R"), get(r8, 1));
                      r11 = get(get(get(this, ";AH0"), r9), r10);
                      s0 = r11 == null;
                      if (r11 != null) {
                        s0 = get(r11, "6MQB") == get(read(clip, "*r"), "[I6)L");
                      }
                      if (s0) {
                        s0 = !call(this, "}c1]J(", r9, r10);
                      }
                      r5 = s0;
                    } else if (r8 === 15) {
                      r5 = !get(r2, "1+ bb");
                    } else if (r8 === 16) {
                      r5 = call(this, "*y;0a", get(r2, "5R"), get(r2, "6R")) == null;
                    }
                  }
                }
              }
            }
          }
          if (r5) {
            call(r4, "2ufmm", r6);
          } else {
            call(r4, "}SYp5");
          }
        }
      }
    });
    set(r1, "+L=t1", function f166(r2) {
      if (r2) {
        set(this, "}_]A2", "");
      }
      call(read(clip, "}-VbH"), "+*[ W", get(this, "}_]A2"));
    });
    set(r1, "5_9yW", null);
    set(r1, "32", null);
    set(r1, "1kh6m", function f167(r2, r3) {
      let r4, r5, r6;
      label1: {
        if (get(r2, "length") == 0) {
          r4 = call(read(clip, "*r"), ";e5{_", r3);
          r5 = call(r4, "iterator");
          for (;;) {
            turn();
            if (call(r5, "1ll a")) {
              r6 = call(r5, "7Y-7");
              call(r2, "push", r6);
            } else {
              break label1;
            }
          }
        }
      }
      return call(r2, "pop");
    });
    set(r1, " p[2,(", null);
    set(r1, "]DlZb", function f168() {
      let r2, r3, t1, s0, r4, r5, r6, t2;
      set(this, "5h9i", false);
      r2 = call(this, "+CD21", true);
      r3 = call(this, "+CD21", false);
      t1 = get(r2, "length") == 0;
      s0 = t1;
      if (!t1) {
        s0 = get(r3, "length") == 0;
      }
      if (s0) {
        r4 = null;
        if (amount(get(r2, "length")) > 0) {
          r4 = true;
        }
        if (amount(get(r3, "length")) > 0) {
          r4 = false;
        }
        call(read(clip, "}-VbH"), "4[K{k", r4);
        call(read(clip, "}-VbH"), "5nwDR", false);
        return undefined;
      } else {
        if (call(read(clip, "}-VbH"), "4mok0")) {
          if (amount(get(call(this, ";ygEL(", true), "length")) > 0) {
            call(this, "{+Sn=");
          } else {
            call(this, ";ptpb");
          }
        }
        r4 = false;
        r5 = call(get(this, "+[5u5"), "iterator");
        while (call(r5, "1ll a")) {
          turn();
          r6 = call(r5, "7Y-7");
          t2 = call(r6, "9Xx4D");
          s0 = t2;
          if (t2) {
            s0 = get(r6, "5q6i");
          }
          if (s0) {
            r4 = true;
            break;
          }
        }
        call(this, "})DuA", r4);
        call(read(clip, "}-VbH"), "5nwDR", false);
      }
    });
    set(r1, ";ptpb", function f169() {
      let r2, t1, t2, r3, t3, t4;
      r2 = get(call(this, ";ygEL(", true), "length");
      t1 = call(read(clip, "Math"), "min", add(r2, get(read(clip, "*r"), "]{6xG(")), get(read(clip, "*r"), ",rbG3"));
      t2 = read(clip, "3Wt");
      r3 = call(t2, "9n6", t1);
      t3 = call(read(clip, "[Zk"), "[OEL", amount(r3) - amount(r2));
      t4 = read(clip, "}-VbH");
      call(t4, ";ptpb", t3);
    });
    set(r1, "}*2", null);
    set(r1, "5h9i", null);
    set(r1, "0p8q", null);
    set(r1, "8)yt", null);
    set(r1, "=n-((", null);
    set(r1, "=x)Zk", null);
    set(r1, "[Ig8T", function f170() {
      let r2, r3, r4;
      if (amount(get(get(this, " p[2,("), "length")) < 100) {
        r2 = 1 + amount(call(read(clip, "Math"), "random")) * 8;
        r3 = amount(call(read(clip, "Math"), "random")) * 6.28;
        r4 = create(read(clip, "9)DM2"));
        set(r4, "5R", 3);
        set(r4, "6R", 3);
        set(r4, "[b", amount(call(read(clip, "Math"), "cos", r3)) * amount(r2));
        set(r4, "]b", amount(call(read(clip, "Math"), "sin", r3)) * amount(r2));
        call(r4, "}ZF-m");
      }
    });
    set(r1, "{C0z_", function f171(r2) {
      let r3, r4;
      r3 = call(get(this, ",X2))"), "iterator");
      while (call(r3, "1ll a")) {
        turn();
        r4 = call(r3, "7Y-7");
        if (get(r4, "*B") == r2) {
          return r4;
        }
      }
      call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "card " + toText(r2) + " not found!", { "fileName": "Game.hx", "lineNumber": 651, "className": "Game", "methodName": "getCard" });
      return null;
    });
    set(r1, ";ygEL(", function f172(r2) {
      let r3, r4, r5;
      r3 = [];
      r4 = call(get(this, ",X2))"), "iterator");
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
        if (r2 == get(r5, "(-1u")) {
          call(r3, "push", r5);
        }
      }
      return r3;
    });
    set(r1, " U- a", function f173(r2, r3, r4) {
      let r5, r6, r7, r8, r9, r10, r11;
      r5 = get(get(read(clip, "*r"), "*e["), r4);
      r6 = 1;
      r7 = 10;
      while (amount(r6) < amount(r7)) {
        turn();
        r8 = r6;
        r6 = +amount(r6) + 1;
        r9 = add(r2, amount(get(r5, 0)) * amount(r8));
        r10 = add(r3, amount(get(r5, 1)) * amount(r8));
        r11 = get(get(get(this, ";AH0"), r9), r10);
        if (r11 != null) {
          return r11;
        }
      }
      return null;
    });
    set(r1, ";0sj+", function f174(r2, r3, r4, r5) {
      if (r5 == null) {
        r5 = 0;
      }
      if (r4 == null) {
        r4 = "mcElement";
      }
      return call(get(get(get(get(this, "(KA"), ";AH0"), r2), r3), "*=_p_", r4, r5);
    });
    set(r1, "*y;0a", function f175(r2, r3) {
      let r4, r5, t1, s0;
      r4 = call(get(this, "0ACp1"), "iterator");
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
        t1 = get(r5, "5R") == r2;
        s0 = t1;
        if (t1) {
          s0 = get(r5, "6R") == r3;
        }
        if (s0) {
          return r5;
        }
      }
      return null;
    });
    set(r1, "8u,1a", function f176(r2) {
      let r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = get(get(read(clip, "44{N"), "(K"), "9]POE(");
      r4 = 1;
      if (r2) {
        r4 = 0;
        r3 = get(get(read(clip, "44{N"), "(K"), "2{+8R");
      }
      label3: {
        if (get(this, "=,d*h") == null) {
          set(this, "=,d*h", []);
          r5 = 0;
          r6 = 2;
          for (;;) {
            turn();
            if (amount(r5) < amount(r6)) {
              r7 = r5;
              r5 = +amount(r5) + 1;
              r8 = [];
              r9 = 0;
              r10 = 2;
              while (amount(r9) < amount(r10)) {
                turn();
                r11 = r9;
                r9 = +amount(r9) + 1;
                r12 = null;
                if (r11 == 0) {
                  r12 = call(get(read(clip, "44{N"), ",cnX"), "copy");
                }
                if (r11 == 1) {
                  r12 = call(get(read(clip, "44{N"), "5Hu"), "copy");
                }
                call(r8, "push", r12);
              }
              set(get(this, "=,d*h"), r7, r8);
            } else {
              break label3;
            }
          }
        }
      }
      r5 = get(get(get(this, "=,d*h"), r4), 0);
      r6 = get(get(get(this, "=,d*h"), r4), 1);
      r7 = call(r3, "random", get(r5, "length"));
      r8 = call(r3, "random", get(r6, "length"));
      r9 = add(get(r5, r7), get(r6, r8));
      call(r5, "splice", r7, 1);
      call(r6, "splice", r8, 1);
      return r9;
    });
    set(r1, " =7-B(", function f177(r2, r3) {
      let r4, r5, t1, s0;
      r4 = call(get(this, "+[5u5"), "iterator");
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
        t1 = get(r5, "5R") == r2;
        s0 = t1;
        if (t1) {
          s0 = get(r5, "6R") == r3;
        }
        if (s0) {
          return r5;
        }
      }
      call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "robot not found a " + toText(r2) + ":" + toText(r3), { "fileName": "Game.hx", "lineNumber": 614, "className": "Game", "methodName": "getRobot" });
      return null;
    });
    set(r1, "+CD21", function f178(r2) {
      let r3, r4, r5;
      r3 = [];
      r4 = call(get(this, "+[5u5"), "iterator");
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
        if (get(r5, "5q6i") == r2) {
          call(r3, "push", r5);
        }
      }
      return r3;
    });
    set(r1, ";AH0", null);
    set(r1, "=4udv", function f179(r2) {
      let r3, r4, r5;
      r3 = call(read(clip, "96nT}"), "+Da3+", get(get(read(clip, "[8X6+"), "1ni"), "_root"), "$version");
      r4 = get(call(get(call(r3, "split", " "), 1), "split", ","), 0);
      if (amount(call(read(clip, "3Wt"), ",Iq1+(", r4)) < 9) {
        return undefined;
      } else {
        r5 = call(get(this, "6QA"), "*=_p_", "mcLandMask", get(read(clip, "44{N"), "(h4SU"));
        set(r5, "_x", call(read(clip, "*r"), " B00", 1));
        set(r5, "_y", call(read(clip, "*r"), "(B00", 1));
        call(r2, "setMask", r5);
      }
    });
    set(r1, "[SL2+", function f180() {
      let r2, r3, r4;
      if (call(read(clip, "}-VbH"), "+4Z+[")) {
        r2 = call(this, "+CD21", true);
        r3 = call(r2, "iterator");
        while (call(r3, "1ll a")) {
          turn();
          r4 = call(r3, "7Y-7");
          if (get(r4, "1+ bb")) {
            return true;
          }
        }
        return false;
      } else {
        return false;
      }
    });
    set(r1, "{+Sn=", function f181() {
      let r2, r3;
      if (call(read(clip, "}-VbH"), "+4Z+[")) {
        if (get(this, "5_9yW") != null) {
          if (get(get(this, "5_9yW"), "2Gr]U")) {
            set(this, "5_9yW", null);
          } else {
            call(get(this, "5_9yW"), "==Uf7");
          }
        }
        r2 = call(get(this, "+[5u5"), "iterator");
        while (call(r2, "1ll a")) {
          turn();
          r3 = call(r2, "7Y-7");
          if (get(r3, "5q6i")) {
            call(r3, "2ufmm");
          }
        }
        call(this, "9stz6(");
        set(this, "1{aTV", null);
      } else {
        return undefined;
      }
    });
    set(r1, "(l23,", function f182(r2) {
      let r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13, r14;
      set(this, "(KA", call(get(this, "32"), "18wU*", get(read(clip, "44{N"), "3O*F2")));
      set(this, "6QA", create(get(read(clip, "9K"), "+7U K"), get(this, "(KA")));
      set(get(this, "(KA"), ";AH0", []);
      r3 = 0;
      r4 = get(read(clip, "*r"), "+9fc");
      while (amount(r3) < amount(r4)) {
        turn();
        r5 = r3;
        r3 = +amount(r3) + 1;
        set(get(get(this, "(KA"), ";AH0"), r5, []);
        r6 = 0;
        r7 = get(read(clip, "*r"), "70fd");
        while (amount(r6) < amount(r7)) {
          turn();
          r8 = r6;
          r6 = +amount(r6) + 1;
          r9 = call(get(this, "6QA"), "18wU*", get(read(clip, "44{N"), ")lMLM"));
          set(r9, "_x", amount(r5) * amount(get(read(clip, "*r"), "-Wa[")));
          set(r9, "_y", amount(r8) * amount(get(read(clip, "*r"), "-Wa[")));
          r10 = create(get(read(clip, "9K"), "+7U K"), r9);
          set(get(get(get(this, "(KA"), ";AH0"), r5), r8, r10);
        }
      }
      r3 = call(get(this, "6QA"), "*=_p_", "mcDecor", get(read(clip, "44{N"), "(h4SU"));
      set(r3, "_x", call(read(clip, "*r"), " B00", 1));
      set(r3, "_y", call(read(clip, "*r"), "(B00", 1));
      r4 = call(get(this, "6QA"), "18wU*", get(read(clip, "44{N"), "(h4SU"));
      set(this, ")LJ", create(get(read(clip, "9K"), "+7U K"), r4));
      set(r4, "_alpha", 30);
      call(this, "=4udv", r4);
      r5 = call(get(this, "6QA"), "18wU*", get(read(clip, "44{N"), "(h4SU"));
      set(this, "}*2", create(get(read(clip, "9K"), "+7U K"), r5));
      set(r5, "blendMode", "layer");
      set(r5, "_alpha", 30);
      call(this, "=4udv", r5);
      r6 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "GlowFilter"));
      set(r6, "color", 16777215);
      set(r6, "blurX", 8);
      set(r6, "blurY", 8);
      set(r6, "strength", 1.5);
      set(r6, "inner", true);
      set(r5, "filters", [r6]);
      set(this, ";AH0", []);
      set(this, "+[5u5", []);
      r7 = 0;
      r8 = get(read(clip, "*r"), "+9fc");
      while (amount(r7) < amount(r8)) {
        turn();
        r9 = r7;
        r7 = +amount(r7) + 1;
        set(get(this, ";AH0"), r9, []);
        r10 = 0;
        r11 = get(read(clip, "*r"), "70fd");
        while (amount(r10) < amount(r11)) {
          turn();
          r12 = r10;
          r10 = +amount(r10) + 1;
          r13 = get(get(get(read(clip, "*r"), "7CsEA"), r2), add(amount(r12) * amount(get(read(clip, "*r"), "+9fc")), r9));
          r14 = r13;
          if (r14 == get(read(clip, "*r"), ",DODC")) {
            set(get(get(this, ";AH0"), r9), r12, null);
          } else if (r14 == get(read(clip, "*r"), "[I6)L")) {
            create(get(read(clip, "74"), "4pedK"), r9, r12);
          } else if (r14 == get(read(clip, "*r"), "]baBA")) {
            create(get(read(clip, "74"), "525w="), r9, r12);
          }
        }
      }
      r7 = call(get(this, "+[5u5"), "iterator");
      while (call(r7, "1ll a")) {
        turn();
        r8 = call(r7, "7Y-7");
      }
    });
    set(r1, "[U*8Z", function f183(r2) {
      let r3;
      r3 = call(read(clip, "}-VbH"), "9{3Mr");
      if (get(r3, "2jI2")) {
        set(this, "2{+8R", create(get(read(clip, "9K"), "6Nqp+("), get(r3, "=n);")));
        set(this, "9]POE(", create(get(read(clip, "9K"), "6Nqp+("), get(r3, "]D+;")));
      } else {
        set(this, "2{+8R", create(get(read(clip, "9K"), "6Nqp+("), get(r3, "]D+;")));
        set(this, "9]POE(", create(get(read(clip, "9K"), "6Nqp+("), get(r3, "=n);")));
      }
      set(this, " ;1ky", create(get(read(clip, "9K"), "6Nqp+("), 3));
      set(this, "[7))b", create(get(read(clip, "9K"), "6Nqp+("), r2));
    });
    set(r1, ";6aj0(", function f184() {
      let t1, t2, t3;
      t1 = call(read(clip, "3Wt"), "random", 999999);
      t2 = call(read(clip, "3Wt"), "random", get(get(read(clip, "*r"), "7CsEA"), "length"));
      t3 = read(clip, "[Zk");
      return call(t3, "-5;Q", t2, t1);
    });
    set(r1, "77ldJ(", function f185(r2, r3) {
      let t1, s0;
      t1 = get(get(get(this, ";AH0"), r2), r3) == null;
      s0 = t1;
      if (t1) {
        s0 = call(read(clip, "*r"), "=CJ2", r2, r3);
      }
      return s0;
    });
    set(r1, "}c1]J(", function f186(r2, r3) {
      let s0, t1;
      s0 = r2 == 0;
      if (r2 != 0) {
        t1 = r2 == amount(get(read(clip, "*r"), "+9fc")) - 1;
        s0 = t1;
        if (!t1) {
          s0 = r3 == 0;
          if (r3 != 0) {
            s0 = r3 == amount(get(read(clip, "*r"), "70fd")) - 1;
          }
        }
      }
      return s0;
    });
    set(r1, "0D 6", function f187() {
      call(this, "2-IXC(");
      call(this, "{kEdZ");
      if (get(this, "5h9i")) {
        call(this, "=2RP}");
      }
      call(this, "4GaS-");
      call(this, "3tTGL");
      if (get(this, "=x)Zk") != null) {
        set(this, "=x)Zk", amount(get(this, "=x)Zk")) - amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
        if (amount(get(this, "=x)Zk")) < 0) {
          call(read(clip, "}-VbH"), "7T4cF(");
          return;
        }
      }
    });
    set(r1, "(KA", null);
    set(r1, "+38S]", null);
    set(r1, "6QA", null);
    set(r1, "0ACp1", null);
    set(r1, ";]- R", null);
    set(r1, "2{+8R", null);
    set(r1, ";20)y", null);
    set(r1, "+oD9l", function f188(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10, t1, s0;
      r4 = r3;
      r5 = get(r4, 1);
      if (r5 === 0) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        set(this, "8)yt", r2);
        set(this, ";+", call(get(this, "32"), "*=_p_", "mcBg", get(read(clip, "44{N"), "4MvcB")));
        set(this, ",X2))", []);
        call(read(clip, "*r"), "9WIl7", r2);
        call(this, "[U*8Z", r6);
        call(this, "(l23,", r5);
        r7 = get(read(clip, "*r"), ",rbG3");
        r8 = amount(get(read(clip, "*r"), ",rbG3")) - amount(get(read(clip, "*r"), "}6Hj="));
        if (r2) {
          set(this, ";]- R", call(read(clip, "*r"), ";e5{_", true));
          set(this, "1{NaE(", call(read(clip, "*r"), ";e5{_", false));
        } else {
          set(this, "1{NaE(", call(read(clip, "*r"), ";e5{_", false));
          set(this, ";]- R", call(read(clip, "*r"), ";e5{_", true));
        }
        call(this, "+oD9l", r2, call(read(clip, "[Zk"), "[OEL", r8));
        call(this, "+oD9l", !r2, call(read(clip, "[Zk"), "[OEL", r7));
        if (r2) {
          set(this, "0p8q", true);
          call(this, "*vjZD(", 1);
          call(this, "{+Sn=");
        } else {
          call(this, "*vjZD(", 0);
        }
        r9 = [9428958, 13616888];
        if (get(this, "8)yt")) {
          call(read(clip, "}-VbH"), "0UN5I", get(r9, 0), get(r9, 1));
        } else {
          call(read(clip, "}-VbH"), "0UN5I", get(r9, 1), get(r9, 0));
        }
        t1 = call(read(clip, "}-VbH"), "9UeAW");
        s0 = t1;
        if (t1) {
          s0 = !get(read(clip, "44{N"), ")=R;3");
        }
        if (s0) {
          set(get(this, "-iB="), "_visible", false);
        }
      } else if (r5 === 1) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        r7 = get(r4, 4);
        r8 = call(this, "{C0z_", r5);
        r9 = get(r8, ";8,PR");
        r10 = get(r9, 1);
        if (r10 === 11) {
          r10 = get(r9, 2);
          set(r8, ";8,PR", call(read(clip, "0Uv4{"), "-Y=U", r7));
        } else if (r10 === 12) {
          r10 = get(r9, 2);
          set(r8, ";8,PR", call(read(clip, "0Uv4{"), "5dFSM", r7));
        } else if (r10 === 13) {
          r10 = get(r9, 2);
          set(r8, ";8,PR", call(read(clip, "0Uv4{"), ")Hjy1", r7));
        }
        call(this, "4p+oN", get(r8, ";8,PR"), r6, r2);
        call(r8, "9T54");
        call(get(read(clip, "44{N"), "(K"), "-)OC{");
      } else if (r5 === 3) {
        r5 = get(r4, 2);
        r6 = call(this, "{C0z_", r5);
        call(r6, "9T54");
        call(get(read(clip, "44{N"), "(K"), "-)OC{");
        set(this, "5h9i", true);
      } else if (r5 === 2) {
        r5 = get(r4, 2);
        r6 = get(this, ";]- R");
        if (!r2) {
          r6 = get(this, "1{NaE(");
        }
        r7 = 0;
        r8 = r5;
        while (amount(r7) < amount(r8)) {
          turn();
          r9 = r7;
          r7 = +amount(r7) + 1;
          call(this, "(Z5fM", call(this, "1kh6m", r6, r2), r2);
        }
      }
    });
    set(r1, "+Du}V", function f189() {
      set(get(this, "-iB="), "_visible", true);
      if (call(read(clip, "}-VbH"), "4mok0")) {
        call(this, "{+Sn=");
      } else {
        call(this, "2a[b;(");
      }
    });
    set(r1, "4fHu{", function f190() {
      let t1, s0;
      t1 = call(read(clip, "}-VbH"), "4mok0");
      s0 = t1;
      if (t1) {
        s0 = get(this, "8)yt") != null;
      }
      if (s0) {
        call(this, "{+Sn=");
      }
    });
    set(r1, "8Z[e,(", function f191(r2) {
      set(this, "=x)Zk", 50);
    });
    set(r1, "1{NaE(", null);
    set(r1, "9]POE(", null);
    set(r1, "+LT;C(", null);
    set(r1, " ;1ky", null);
    set(r1, "4p+oN", function f192(r2, r3, r4) {
      let r5, r6, r7;
      r5 = get(get(this, "+[5u5"), r3);
      set(this, ";20)y", get(r5, ",D 7"));
      r6 = r2;
      r7 = get(r6, 1);
      if (r7 === 11) {
        r7 = get(r6, 2);
        call(r5, "}SC6", r7);
      } else if (r7 === 13) {
        r7 = get(r6, 2);
        call(this, "5acRP", r7, r4);
      } else if (r7 === 12) {
        r7 = get(r6, 2);
        call(r5, "8VYz+", r7);
      } else if (r7 === 1) {
        call(r5, "}SC6", 0);
      } else if (r7 === 3) {
        call(r5, "}SC6", 1);
      } else if (r7 === 0) {
        call(r5, "}SC6", 2);
      } else if (r7 === 2) {
        call(r5, "}SC6", 3);
      } else if (r7 === 4) {
        create(get(read(clip, "+}B("), "[Ygl7"), r5);
      } else if (r7 === 5) {
        create(get(read(clip, "+}B("), "6uSRG"), r5);
      } else if (r7 === 6) {
        call(r5, ";iAR6(", true);
      } else if (r7 === 8) {
        call(this, "5acRP", 0, r4);
      } else if (r7 === 10) {
        call(this, "5acRP", 1, r4);
      } else if (r7 === 7) {
        call(this, "5acRP", 2, r4);
      } else if (r7 === 9) {
        call(this, "5acRP", 3, r4);
      } else if (r7 === 14) {
        call(r5, "5tN[C");
      } else if (r7 === 15) {
        call(r5, "59)Y_", true);
      } else if (r7 === 16) {
        call(r5, "-sS*J(");
      } else if (r7 === 17) {
        create(get(read(clip, "+}B("), "2F+J"), r5);
      }
    });
    set(r1, "2a[b;(", function f193() {
      let r2, r3;
      r2 = call(get(this, ",X2))"), "iterator");
      while (call(r2, "1ll a")) {
        turn();
        r3 = call(r2, "7Y-7");
        if (get(r3, "(-1u")) {
          call(r3, "]R3J3");
        }
      }
      r2 = call(get(this, "+[5u5"), "iterator");
      while (call(r2, "1ll a")) {
        turn();
        r3 = call(r2, "7Y-7");
        if (get(r3, "5q6i")) {
          call(r3, "]R3J3");
          call(r3, "(yH5D(");
        }
      }
    });
    set(r1, "+*Atn", function f194(r2) {
      call(get(this, "0ACp1"), "remove", r2);
      call(r2, "removeMovieClip");
    });
    set(r1, "+[5u5", null);
    set(r1, "-iB=", null);
    set(r1, ")}fE5", null);
    set(r1, ")LJ", null);
    set(r1, "+*[ W", function f195(r2, r3) {
      if (r3) {
        set(this, "}_]A2", r2);
      }
      call(read(clip, "}-VbH"), "+*[ W", r2);
    });
    set(r1, "*vjZD(", function f196(r2) {
      let r3, r4, r5, r6;
      set(this, "1{aTV", r2);
      call(this, "-)OC{");
      r3 = 1;
      r4 = get(read(clip, "]CX"), "] (");
      if (get(this, "1{aTV") == 0) {
        r3 = 1.2;
        r4 = 0;
      }
      r5 = (amount(get(read(clip, "*r"), "=OA")) - amount(get(read(clip, "*r"), "-Wa[")) * amount(get(read(clip, "*r"), "+9fc")) * amount(r3)) * 0.5;
      r6 = (amount(get(read(clip, "*r"), "*OA")) - amount(add(amount(get(read(clip, "*r"), "-Wa[")) * amount(get(read(clip, "*r"), "70fd")) * amount(r3), r4))) * 0.5;
      set(get(this, "(KA"), "}CL", { "((": r5, ")(": r6, "-X": r3 });
      if (get(this, "1{aTV") == -1) {
        set(get(get(this, "(KA"), "}CL"), ")(", add(get(get(get(this, "(KA"), "}CL"), ")("), r4));
      }
    });
    set(r1, "})DuA", function f197(r2) {
      let r3, r4, t1, s0;
      label1: {
        if (r2 != get(this, "=n-((")) {
          set(this, "=n-((", r2);
          r3 = call(get(this, ",X2))"), "iterator");
          for (;;) {
            turn();
            if (call(r3, "1ll a")) {
              r4 = call(r3, "7Y-7");
              if (!get(r4, "(-1u")) {
                t1 = get(this, "=n-((");
                s0 = t1;
                if (t1) {
                  s0 = call(read(clip, "}-VbH"), "+4Z+[");
                }
                if (s0) {
                  call(r4, ",93A");
                } else {
                  call(r4, "1]51");
                }
              }
            } else {
              break label1;
            }
          }
        }
      }
    });
    set(r1, "4z}hE(", function f198() {
      call(this, "2a[b;(");
      call(this, ";ptpb");
    });
    set(r1, "}_]A2", null);
    set(r1, "=,d*h", null);
    set(r1, "=2RP}", function f199() {
      let r2, r3, r4;
      if (get(get(this, "9P-r"), "length") != 0) {
        r2 = [];
        r3 = call(get(this, "9P-r"), "iterator");
        while (call(r3, "1ll a")) {
          turn();
          r4 = call(r3, "7Y-7");
          call(r4, "87vE7(");
          if (get(r4, "0nE{")) {
            break;
          }
        }
      } else {
        call(this, "]DlZb");
        return undefined;
      }
    });
    set(r1, "-)OC{", function f200() {
      let r2, r3, r4, s0, t1, t2, r5, r6, r7;
      r2 = [0, 0, 0];
      r3 = 0;
      r4 = call(get(this, ",X2))"), "iterator");
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
        r6 = -1;
        if (get(r5, "(-1u")) {
          r6 = 1;
          r3 = +amount(r3) + 1;
        }
        r7 = get(r2, add(r6, 1));
        set(r2, add(r6, 1), +amount(get(r2, add(r6, 1))) + 1);
        set(r5, "}CL", { "((": call(read(clip, "]CX"), " B00", r7), ")(": call(read(clip, "]CX"), "(B00", r6), "-X": 100 });
      }
      s0 = amount(r3) < 6;
      if (amount(r3) < 6) {
        t2 = call(read(clip, "}-VbH"), "4mok0");
        s0 = t2;
        if (t2) {
          s0 = call(read(clip, "}-VbH"), "+4Z+[");
        }
      }
      r4 = s0;
      t1 = get(this, "+38S]") == null;
      s0 = t1;
      if (t1) {
        s0 = r4;
      }
      if (s0) {
        set(this, "+38S]", create(read(clip, "[l_TE("), call(get(this, "32"), "*=_p_", "mcNextTurn", get(read(clip, "44{N"), "=RMp1"))));
        set(get(this, "+38S]"), "((", call(read(clip, "]CX"), " B00", add(get(r2, 2), 1)));
        set(get(this, "+38S]"), ")(", call(read(clip, "]CX"), "(B00", 1));
      }
      if (get(this, "+38S]") != null) {
        if (r4) {
          set(get(this, "+38S]"), "}CL", { "((": call(read(clip, "]CX"), " B00", get(r2, 2)), ")(": call(read(clip, "]CX"), "(B00", 1), "-X": 100 });
          return;
        } else {
          call(get(this, "+38S]"), "9T54");
          set(this, "+38S]", null);
        }
      }
    });
    set(r1, "4GaS-", function f201() {
      let r2, r3, r4;
      r2 = call(get(this, " p[2,("), "copy");
      r3 = call(r2, "iterator");
      while (call(r3, "1ll a")) {
        turn();
        r4 = call(r3, "7Y-7");
        call(r4, "87vE7(");
      }
    });
    set(r1, "{kEdZ", function f202() {
      let r2, r3, r4, r5;
      if (get(get(this, "(KA"), "}CL") != null) {
        r2 = 0.5;
        r3 = amount(get(get(get(this, "(KA"), "}CL"), "((")) - amount(get(get(this, "(KA"), "_x"));
        r4 = amount(get(get(get(this, "(KA"), "}CL"), ")(")) - amount(get(get(this, "(KA"), "_y"));
        r5 = amount(get(get(get(this, "(KA"), "}CL"), "-X")) * 100 - amount(get(get(this, "(KA"), "_xscale"));
        set(get(this, "(KA"), "_x", add(get(get(this, "(KA"), "_x"), amount(r3) * amount(r2)));
        set(get(this, "(KA"), "_y", add(get(get(this, "(KA"), "_y"), amount(r4) * amount(r2)));
        set(get(this, "(KA"), "_xscale", add(get(get(this, "(KA"), "_xscale"), amount(r5) * amount(r2)));
        set(get(this, "(KA"), "_yscale", get(get(this, "(KA"), "_xscale"));
        if (amount(add(call(read(clip, "Math"), "abs", r3), call(read(clip, "Math"), "abs", r4))) < 1) {
          set(get(this, "(KA"), "}CL", null);
          return;
        }
      }
    });
    set(r1, "=M2-r", function f203() {
    });
    set(r1, "3tTGL", function f204() {
      let r2, r3, r4;
      r2 = call(get(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7("), "copy");
      r3 = call(r2, "iterator");
      while (call(r3, "1ll a")) {
        turn();
        r4 = call(r3, "7Y-7");
        call(r4, "87vE7(");
      }
    });
    set(r1, "2-IXC(", function f205() {
      let r2, r3, s0;
      r2 = 0;
      r3 = amount(get(read(clip, "]CX"), "] (")) * 0.3;
      if (call(read(clip, "}-VbH"), "4mok0")) {
        if (get(this, "8)yt")) {
          s0 = 1;
        } else {
          s0 = -1;
        }
        r2 = s0;
      } else if (get(this, "1{aTV") != 0) {
        r3 = add(get(read(clip, "]CX"), "] ("), 10);
      }
      if (amount(get(get(this, "-iB="), "_ymouse")) < amount(r3)) {
        r2 = -1;
      }
      if (amount(get(get(this, "-iB="), "_ymouse")) > amount(get(read(clip, "*r"), "*OA")) - amount(r3)) {
        r2 = 1;
      }
      if (get(this, "1{aTV") != r2) {
        call(this, "*vjZD(", r2);
      }
    });
    set(r1, "1{aTV", null);
    r0 = function f206(r3) {
      let t1;
      t1 = get(read(clip, "=i{J"), "0v60-");
      set(read(clip, "=i{J"), "0v60-", +amount(get(read(clip, "=i{J"), "0v60-")) + 1);
      set(this, "*B", t1);
      call(get(get(read(clip, "44{N"), "(K"), ",X2))"), "push", this);
      callSuper(f206, this, r3);
      set(this, "32", create(get(read(clip, "9K"), "+7U K"), get(this, "-iB=")));
      set(this, "9Egfb", false);
    };
    write(clip, "=i{J", r0);
    set(r0, "__name__", ["=i{J"]);
    set(r0, "__super__", read(clip, "]CX"));
    extend(r0, read(clip, "]CX"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "=l}UC", function f207(r2) {
      let r3, r4;
      r3 = r2;
      r4 = get(r3, 1);
      if (r4 === 1) {
        return 0;
      } else if (r4 === 3) {
        return 1;
      } else if (r4 === 0) {
        return 2;
      } else if (r4 === 2) {
        return 3;
      } else if (r4 === 4) {
        return 4;
      } else if (r4 === 5) {
        return 5;
      } else if (r4 === 6) {
        return 6;
      } else if (r4 === 8) {
        return 7;
      } else if (r4 === 10) {
        return 8;
      } else if (r4 === 7) {
        return 9;
      } else if (r4 === 9) {
        return 10;
      } else if (r4 === 11) {
        r4 = get(r3, 2);
        return 11;
      } else if (r4 === 13) {
        r4 = get(r3, 2);
        return 12;
      } else if (r4 === 12) {
        r4 = get(r3, 2);
        return 13;
      } else if (r4 === 14) {
        return 14;
      } else if (r4 === 15) {
        return 15;
      } else if (r4 === 16) {
        return 16;
      } else if (r4 === 17) {
        return 17;
      } else {
        return null;
      }
    });
    set(r0, "9ON2H(", function f208(r2, r3) {
      let r4, r5, r6;
      r4 = get(["la droite", "le bas", "la gauche", "le haut"], r3);
      r5 = r2;
      r6 = get(r5, 1);
      if (r6 === 1) {
        return null;
      } else if (r6 === 3) {
        return null;
      } else if (r6 === 0) {
        return null;
      } else if (r6 === 2) {
        return null;
      } else if (r6 === 4) {
        return "Tire un missiles congelé droit devant vous.";
      } else if (r6 === 5) {
        return "Tire un laser froid sur chaque cible disponible.";
      } else if (r6 === 6) {
        return "Protège votre blob contre les lasers et les missiles.";
      } else if (r6 === 8) {
        return null;
      } else if (r6 === 10) {
        return null;
      } else if (r6 === 7) {
        return null;
      } else if (r6 === 9) {
        return null;
      } else if (r6 === 11) {
        r6 = get(r5, 2);
        return "Déplace votre blob vers " + toText(r4) + ".";
      } else if (r6 === 13) {
        r6 = get(r5, 2);
        return "Déplace tous vos blobs vers " + toText(r4) + ".";
      } else if (r6 === 12) {
        r6 = get(r5, 2);
        return "Fait glisser votre blob vers " + toText(r4) + ".";
      } else if (r6 === 14) {
        return "Créé un monticule de pierre devant votre blob.\nPeut détruire un autre blob.";
      } else if (r6 === 15) {
        return "Permet de reperer les mines et de voir les cartes de votre adversaire si votre blob est face a lui.";
      } else if (r6 === 16) {
        return "Piège une zone au sol";
      } else if (r6 === 17) {
        return "Rayon de lumière tranversant toutes les pierres et les blobs non protégés";
      }
    });
    set(r0, "0coC-", function f209(r2) {
      let r3, r4;
      r3 = r2;
      r4 = get(r3, 1);
      if (r4 === 13) {
        r4 = get(r3, 2);
        return true;
      } else {
        return false;
      }
    });
    set(r1, ";8,PR", null);
    set(r1, "2ufmm", function f210(r2) {
      if (get(r2, "length") == 0) {
        r2 = null;
      }
      call(this, "{{)j[", callValue(read(clip, "]6=8H("), "+nM", this), r2);
      call(this, "{{)j[", callValue(read(clip, "]6=8H("), "=lOt6", this), r2, "onRollOver");
      call(this, "{{)j[", callValue(read(clip, "]6=8H("), "]]qrG(", this), r2, "onRollOut");
      call(this, "{{)j[", callValue(read(clip, "]6=8H("), "]]qrG(", this), r2, "onDragOut");
      call(this, "6dG_D(");
    });
    set(r1, "]R3J3", function f211() {
      call(this, "{{)j[", null);
      call(this, "6dG_D(");
    });
    set(r1, "*63vl", function f212(r2) {
      let t1, t2;
      t1 = call(read(clip, "[Zk"), "7{Yku", get(this, "*B"));
      t2 = read(clip, "}-VbH");
      call(t2, ",XIj,", t1);
      call(get(read(clip, "44{N"), "(K"), "2a[b;(");
    });
    set(r1, "32", null);
    set(r1, "(-1u", null);
    set(r1, "9Egfb", null);
    set(r1, "6y,{", null);
    set(r1, "1]51", function f213() {
      call(get(this, "-iB="), "gotoAndStop", 1);
    });
    set(r1, "]]qrG(", function f214(r2) {
      let r3, r4, r5;
      call(get(read(clip, "44{N"), "(K"), "+L=t1");
      if (call(read(clip, "=i{J"), "0coC-", get(this, ";8,PR"))) {
        r3 = call(get(read(clip, "44{N"), "(K"), "+CD21", get(this, "(-1u"));
        r4 = call(r3, "iterator");
        while (call(r4, "1ll a")) {
          turn();
          r5 = call(r4, "7Y-7");
          call(r5, "(yH5D(");
        }
        call(get(get(read(clip, "44{N"), "(K"), "5_9yW"), "==Uf7");
      }
    });
    set(r1, "*B", null);
    set(r1, "9T54", function f215() {
      call(get(get(read(clip, "44{N"), "(K"), ",X2))"), "remove", this);
      callSuperMethod(f215, this, "9T54");
    });
    set(r1, ";DY{J", null);
    set(r1, "9Qg}q", null);
    set(r1, "(8xOI(", function f216(r2) {
      set(this, ";8,PR", r2);
    });
    set(r1, "{{)j[", function f217(r2, r3, r4) {
      let t1, t2, t3, r5, r6, r7, r8, t4, t5;
      if (r4 == null) {
        r4 = "onPress";
      }
      label1: {
        if (r2 != null) {
          if (get(this, ";DY{J") == null) {
            set(this, ";DY{J", call(get(this, "32"), "*=_p_", "mcPress", 1));
          }
          if (r3 != null) {
            call(get(this, ";DY{J"), "gotoAndStop", 2);
            r5 = 0;
            r6 = 4;
            for (;;) {
              turn();
              if (amount(r5) < amount(r6)) {
                r7 = r5;
                r5 = +amount(r5) + 1;
                r8 = call(read(clip, "96nT}"), "+Da3+", get(this, ";DY{J"), "_dir" + toText(r7));
                if (get(r3, r7)) {
                  t4 = callValue(function f220(v4, v5_6) {
                    return function f221() {
                      return callValue(v4, v5_6);
                    };
                  }, r2, r7);
                  t5 = read(clip, "96nT}");
                  call(t5, ")BnwT", r8, r4, t4);
                  set(r8, "_visible", true);
                  set(r8, "useHandCursor", true);
                } else {
                  set(r8, "_visible", false);
                }
              } else {
                break label1;
              }
            }
          } else {
            call(get(this, ";DY{J"), "gotoAndStop", 1);
            t1 = callValue(function f218(v2, v3_6) {
              return function f219() {
                return callValue(v2, v3_6);
              };
            }, r2, null);
            t2 = get(get(this, ";DY{J"), "smc");
            t3 = read(clip, "96nT}");
            call(t3, ")BnwT", t2, r4, t1);
            set(get(get(this, ";DY{J"), "smc"), "useHandCursor", true);
          }
        } else if (get(this, ";DY{J") != null) {
          call(get(this, ";DY{J"), "removeMovieClip");
          set(this, ";DY{J", null);
        }
      }
    });
    set(r1, "}SYp5", function f222() {
      if (!get(this, "9Egfb")) {
        set(this, "9Egfb", true);
        set(this, "9Qg}q", call(get(this, "32"), "*=_p_", "mcRecycle", 0));
      }
    });
    set(r1, ",93A", function f223() {
      let t1, t2;
      t1 = add(call(read(clip, "=i{J"), "=l}UC", get(this, ";8,PR")), 2);
      t2 = get(this, "-iB=");
      call(t2, "gotoAndStop", t1);
    });
    set(r1, "=lOt6", function f224(r2) {
      let r3, r4, r5, r6;
      label3: {
        r3 = call(read(clip, "=i{J"), "9ON2H(", get(this, ";8,PR"), r2);
        call(get(read(clip, "44{N"), "(K"), "+*[ W", r3);
        if (call(read(clip, "=i{J"), "0coC-", get(this, ";8,PR"))) {
          r4 = call(get(read(clip, "44{N"), "(K"), "+CD21", get(this, "(-1u"));
          r5 = call(r4, "iterator");
          while (call(r5, "1ll a")) {
            turn();
            r6 = call(r5, "7Y-7");
            call(r6, "(yH5D(");
          }
          r5 = call(r4, "iterator");
          for (;;) {
            turn();
            if (call(r5, "1ll a")) {
              r6 = call(r5, "7Y-7");
              call(r6, "==Uf7");
            } else {
              break label3;
            }
          }
        }
      }
    });
    set(r1, "6dG_D(", function f225() {
      if (get(this, "9Egfb")) {
        set(this, "9Egfb", false);
        call(get(this, "9Qg}q"), "removeMovieClip");
      }
    });
    set(r1, "87vE7(", function f226() {
      callSuperMethod(f226, this, "87vE7(");
    });
    set(r1, "+nM", function f227(r2) {
      let t1, t2;
      t1 = call(read(clip, "[Zk"), "756X", get(this, "*B"), get(get(get(read(clip, "44{N"), "(K"), "5_9yW"), "*B"), r2);
      t2 = read(clip, "}-VbH");
      call(t2, ",XIj,", t1);
      call(get(read(clip, "44{N"), "(K"), "2a[b;(");
    });
    r0 = get(read(clip, "[8X6+"), "7]AJ");
    call(r0, "__init", clip);
    set(r0, "__res", {});
    try {
      set(read(clip, "[8X6+"), "MovieClip", get(read(clip, "_global"), "MovieClip"));
      set(read(clip, "[8X6+"), "TextField", get(read(clip, "_global"), "TextField"));
      set(get(read(clip, "[8X6+"), "text"), "StyleSheet", get(get(read(clip, "_global"), "TextField"), "StyleSheet"));
      write(clip, "__eval", function f228(r2) {
        return read(clip, r2);
      });
      set(read(clip, "[8X6+"), "Color", get(read(clip, "_global"), "Color"));
      set(read(clip, "[8X6+"), "TextFormat", get(read(clip, "_global"), "TextFormat"));
      set(read(clip, "[8X6+"), "Stage", get(read(clip, "_global"), "Stage"));
      set(read(clip, "[8X6+"), "TextSnapshot", get(read(clip, "_global"), "TextSnapshot"));
      set(read(clip, "[8X6+"), "Mouse", get(read(clip, "_global"), "Mouse"));
      call(get(read(clip, "[8X6+"), "Mouse"), "addListener", get(read(clip, "[8X6+"), "Mouse"));
      set(get(read(clip, "74"), "*DzW"), "2Sa,4(", 100);
      set(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7(", create(read(clip, "Array")));
      set(read(clip, "]CX"), "=P(", 41);
      set(read(clip, "]CX"), "] (", 56);
      set(read(clip, "*r"), "*e[", [[1, 0], [0, 1], [-1, 0], [0, -1]]);
      set(read(clip, "*r"), "=OA", 300);
      set(read(clip, "*r"), "*OA", 300);
      set(read(clip, "*r"), "-Wa[", 32);
      set(read(clip, "*r"), "+9fc", 9);
      set(read(clip, "*r"), "70fd", 9);
      set(read(clip, "*r"), ",rbG3", 6);
      set(read(clip, "*r"), "}6Hj=", 1);
      set(read(clip, "*r"), "]{6xG(", 3);
      set(read(clip, "*r"), "0)kU", 0);
      set(read(clip, "*r"), "-{,Bw", 1);
      set(read(clip, "*r"), "{N{oG", 2);
      set(read(clip, "*r"), ",DODC", 0);
      set(read(clip, "*r"), "[I6)L", 1);
      set(read(clip, "*r"), "]baBA", 2);
      set(read(clip, "*r"), "+fSN", 3);
      set(read(clip, "*r"), "7CsEA", [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 2, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 2, 0, 0, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 0, 2, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]]);
      t33 = read(clip, "*r");
      t34 = { "1)": get(read(clip, "0Uv4{"), " M2U"), " (": 30, "*": 2 };
      t35 = { "1)": get(read(clip, "0Uv4{"), "525w="), " (": 30, "*": 1 };
      t36 = { "1)": call(read(clip, "0Uv4{"), ")Hjy1", null), " (": 150, "*": 10 };
      t37 = { "1)": call(read(clip, "0Uv4{"), "-Y=U", null), " (": 150, "*": 10 };
      t38 = { "1)": get(read(clip, "0Uv4{"), "9S2;Y"), " (": 0, "*": 0 };
      t39 = { "1)": get(read(clip, "0Uv4{"), "]e7A="), " (": 0, "*": 0 };
      t40 = { "1)": get(read(clip, "0Uv4{"), "]zFo3("), " (": 0, "*": 0 };
      t41 = { "1)": get(read(clip, "0Uv4{"), "]9vFY"), " (": 0, "*": 0 };
      t42 = { "1)": get(read(clip, "0Uv4{"), "[u3Kg"), " (": 30, "*": 1 };
      t43 = { "1)": get(read(clip, "0Uv4{"), "6uSRG"), " (": 50, "*": 3 };
      t44 = { "1)": get(read(clip, "0Uv4{"), "[Ygl7"), " (": 70, "*": 4 };
      t45 = { "1)": get(read(clip, "0Uv4{"), "}]AL"), " (": 0, "*": 0 };
      t46 = { "1)": get(read(clip, "0Uv4{"), "{J("), " (": 0, "*": 0 };
      t47 = { "1)": get(read(clip, "0Uv4{"), "=im[K"), " (": 0, "*": 0 };
      t48 = { "1)": get(read(clip, "0Uv4{"), "*H*T"), " (": 0, "*": 0 };
      set(t33, "-RYhJ", [t48, t47, t46, t45, t44, t43, t42, t41, t40, t39, t38, t37, t36, t35, t34]);
      set(get(read(clip, "74"), ")KdMx"), "[c4gL", 10);
      set(read(clip, "44{N"), ")=R;3", true);
      set(read(clip, "44{N"), "4MvcB", 0);
      set(read(clip, "44{N"), "3O*F2", 1);
      set(read(clip, "44{N"), "=RMp1", 3);
      set(read(clip, "44{N"), "5;OW;", 4);
      set(read(clip, "44{N"), "(h4SU", 0);
      set(read(clip, "44{N"), "5NraA", 1);
      set(read(clip, "44{N"), ")lMLM", 2);
      set(read(clip, "44{N"), ",cnX", ["alex", "nicol", "mik", "greg", "darw", "oliv", "audr", "gan", "paul", "col", "max", "isab", "ald", "ben", "valer", "mirmel", "sebast", "est", "gromel", "jes", "romul", "rem", "thib", "mar", "stephan", "kar", "dav", "franc", "guill", "gabr", "kev", "Emil", "jess", "cather", "pasc", "birm", "oudin", "bast", "korm", "bert", "bas", "bill", "brend", "boub", "bric", "lil", "brun", "cam", "cesar", "celin", "carl", "obel", "aster", "car", "casp", "charl", "cedr", "celsest", "shakir", "clot", "christ", "claud", "curt", "cyr", "dav", "delph", "dam", "dan", "dar", "diet", "don", "doug", "dom", "dyl", "domin", "edm", "elli", "elb", "el", "edg", "emer", "erw", "esteb", "ern", "ernest", "eug", "erik", "fab", "fel", "fred", "far", "phil", "ferdin", "fabr", "flor", "fulb", "fost", "gabr", "gar", "germ", "gilb", "guenol", "gurv", "gret", "gwen", "glor", "grac", "gys", "helen", "hans", "harr", "hect", "honor", "heral", "hilar", "hug", "homer", "herv", "hub", "iren", "ich", "ind", "isid", "ivan", "ivel", "jacob", "jack", "jasp", "just", "joseph", "jun", "jud", "jov", "jeff", "joan", "jocelin", "jerom", "joach", "kalist", "kened", "ken", "kell", "kael", "kon", "kurt", "leon", "laur", "larr", "laz", "leop", "liber", "leandr", "luk", "lys", "ludov", "lyon", "malor", "man", "magn", "manuel", "marc", "marcel", "mart", "marv", "mauric", "merr", "mehd", "mavr", "mend", "meriad", "maxim", "mo", "miel", "sucr", "mod", "mich", "michel", "mick", "mikel", "moham", "morad", "mil", "moun", "morg", "mor", "nath", "nathan", "nazar", "napol", "nemes", "nest", "nic", "nolw", "nourd", "nil", "octav", "oct", "orph", "ors", "olymp", "ow", "orest", "ovid", "aurel", "ozz", "paol", "pel", "patr", "perc", "pasc", "pep", "pereg", "perik", "paulin", "polyc", "pierr", "prim", "quent", "ramir", "rachid", "rams", "rayn", "ramz", "ray", "reym", "roger", "rosel", "rodolf", "rud", "sanch", "salim", "saturn", "sahel", "sam", "sydn", "sylv", "seraf", "sincl", "sever", "socr", "sheld", "silver", "shun", "terenc", "theod", "terr", "ted", "thimot", "thom", "tiph", "tryst", "tys", "ulr", "valer", "vict", "frais", "winst", "wall", "wilfr", "wah", "xav", "yoland", "yvan", "ysol", "yan", "yasmin", "yoss", "zack", "zeph", "zek"]);
      set(read(clip, "44{N"), "5Hu", ["a", "an", "ia", "ian", "e", "ie", "en", "ene", "elle", "ël", "aël", "on", "anou", "ens", "ime", "andre", "aï", "ise", "us", "ica", "al", "ale", "ial", "ane", "iane", "os", "ard", "il", "is", "ix", "one", "ole", "ic", "ien", "or", "elin", "eline"]);
      set(read(clip, "44{N"), "-MiS0", ["a pulvérisé", "a détruit", "a explosé", "a eparpillé", "réduit en charpie", "a vaporisé", "a desintegré"]);
      set(read(clip, "44{N"), "-G[dy", ["dans la lave", "en enfer", "hors du ring", "au bord du gouffre", "vers la mort"]);
      set(read(clip, "=i{J"), "0v60-", 0);
    } catch (error) {
      r0 = caught(error);
      call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
    }
  },
];

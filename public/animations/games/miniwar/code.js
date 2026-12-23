// Généré depuis miniwar.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, argumentsOf, call, callSuper, callSuperMethod, callValue, caught, create, extend, get, implement, namesOf, read, remove, removeSprite, set, toText, turn, typeOf, write,
}) => [
  // sprite 3, frame 10
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 146, frame 30
  function (clip) {
    clip.gotoAndStop("$loop");
    clip.play();
  },
  // sprite 151, frame 12
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 168, frame 7
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 174, frame 12
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 207, frame 34
  function (clip) {
    call(read(clip, "+KD"), "9T54");
  },
  // sprite 217, frame 10
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 227, frame 7
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 230, frame 18
  function (clip) {
    removeSprite(clip, "");
    call(read(clip, "+KD"), "9T54");
  },
  // sprite 233, frame 6
  function (clip) {
    clip.stop();
  },
  // sprite 245, frame 7
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 280, frame 10
  function (clip) {
    clip.stop();
  },
  // sprite 299, frame 26
  function (clip) {
    call(read(clip, "+KD"), "9T54");
  },
  // sprite 307, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 307, frame 20
  function (clip) {
    clip.stop();
  },
  // sprite 320, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 329, frame 5
  function (clip) {
    clip.gotoAndStop(1);
    clip.play();
  },
  // sprite 340, frame 25
  function (clip) {
    clip.gotoAndStop(1);
    clip.play();
  },
  // sprite 378, frame 1
  function (clip) {
    clip.stop();
  },
  // main, frame 1
  function (clip) {
    let r0, r1, r2, t1, s0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17, t18, t19, t20, t21, t22, t23, t24, t25, t26, t27, t28, t29, t30, t31, t32, t33, t34, t35, t36, t37, t38, t39, t40, t41, t42, t43, t44, t45, t46, t47, t48, t49, t50, t51, t52;
    write(clip, ")PVyX", function f2() {
      return call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", this, "-g");
    });
    r0 = function f3(r2) {
      call(get(read(clip, "1*=U"), ",oD9t"), "9T54");
      set(read(clip, "1*=U"), ",oD9t", this);
      call(get(get(read(clip, "44{N"), "(K"), "8{B6"), "push", this);
      set(this, "+h29)", r2);
      call(this, "}-B2");
    };
    write(clip, "1*=U", r0);
    set(r0, "__name__", ["1*=U"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, ",oD9t", null);
    set(r1, "+h29)", null);
    set(r1, "2Gr]U", null);
    set(r1, " Ab=o", function f4() {
      return { "((": amount(get(get(get(this, "+h29)"), "-iB="), "_xmouse")) - amount(get(get(get(this, "+h29)"), "0Y-1"), "((")), ")(": amount(get(get(get(this, "+h29)"), "-iB="), "_ymouse")) - amount(get(get(get(this, "+h29)"), "0Y-1"), ")(")) };
    });
    set(r1, "}-B2", function f5() {
    });
    set(r1, "9T54", function f6() {
      set(get(this, "+h29)"), "=sQvY", true);
      call(this, "0ENPA");
      set(this, "2Gr]U", true);
      call(get(get(read(clip, "44{N"), "(K"), "8{B6"), "remove", this);
    });
    set(r1, "0ENPA", function f7() {
    });
    set(r1, "87vE7(", function f8() {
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
    write(clip, "6lA", r1);
    r2 = get(read(clip, "_global"), "6lA");
    t4 = namesOf(r2);
    s0 = t4;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f9(r3) {
      callSuper(f9, this, r3);
      call(get(read(clip, "44{N"), "(K"), "*L6o7", "Tour de votre adversaire...");
    };
    set(read(clip, "6lA"), "90eqN", r0);
    set(r0, "__name__", ["6lA", "90eqN"]);
    set(r0, "__super__", read(clip, "1*=U"));
    extend(r0, read(clip, "1*=U"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "9T54", function f10() {
      call(get(read(clip, "44{N"), "(K"), "*L6o7");
      callSuperMethod(f10, this, "9T54");
    });
    set(r1, "87vE7(", function f11() {
      let r3, r4, r5, r6, r7, r8, r9, r10, r11;
      callSuperMethod(f11, this, "87vE7(");
      if (amount(get(get(get(read(clip, "44{N"), "(K"), ";Zs_b"), "length")) > 0) {
        r3 = call(get(get(read(clip, "44{N"), "(K"), ";Zs_b"), "shift");
        r4 = r3;
        if (r4 == -1) {
          call(get(this, "+h29)"), "+A}D", r3);
        } else if (r4 == 1) {
          call(get(this, "+h29)"), "+A}D", r3);
        } else if (r4 == 2) {
          r5 = get(get(read(clip, "44{N"), "(K"), ";Zs_b");
          r6 = call(r5, "shift");
          r7 = call(r5, "shift");
          r8 = call(r5, "shift");
          call(get(this, "+h29)"), "12D0", r6, r7, r8);
          set(get(this, "+h29)"), "68", call(get(this, "+h29)"), "}Q)0u"));
          r9 = 0;
          r10 = get(get(this, "+h29)"), "}aB9");
          while (amount(r9) < amount(get(r10, "length"))) {
            turn();
            r11 = get(r10, r9);
            r9 = +amount(r9) + 1;
            set(r11, "60-", call(r5, "shift"));
            set(r11, ";d3", call(r5, "shift"));
            set(r11, "((", call(r5, "shift"));
            set(r11, ")(", call(r5, "shift"));
            set(r11, "+}B(", null);
            set(r11, "_x", amount(get(r11, "((")) - amount(get(get(this, "+h29)"), "((")));
            set(r11, "_y", amount(get(r11, ")(")) - amount(get(get(this, "+h29)"), ")(")));
            set(r11, "_rotation", amount(call(get(this, "+h29)"), "}Q)0u", r11)) / 0.0174);
          }
          call(get(this, "+h29)"), "4u=dZ");
          set(get(get(this, "+h29)"), "0Y-1"), "((", get(get(get(this, "+h29)"), "0Y-1"), "2["));
          set(get(get(this, "+h29)"), "0Y-1"), ")(", get(get(get(this, "+h29)"), "0Y-1"), "3["));
          call(get(this, "+h29)"), "34A_S");
        }
        call(get(this, "+h29)"), "34A_S");
      }
    });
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
    r0 = function f12(r2) {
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
    set(r1, ")153L", function f13(r2) {
      let r3, r4;
      r3 = amount(get(r2, "((")) - amount(get(this, "(("));
      r4 = amount(get(r2, ")(")) - amount(get(this, ")("));
      return call(read(clip, "Math"), "atan2", r4, r3);
    });
    set(r1, "}1A{_", function f14(r2) {
      let r3, r4;
      r3 = amount(get(r2, "((")) - amount(get(this, "(("));
      r4 = amount(get(r2, ")(")) - amount(get(this, ")("));
      return call(read(clip, "Math"), "sqrt", amount(r3) * amount(r3) + amount(r4) * amount(r4));
    });
    set(r1, "9T54", function f15() {
      call(get(this, "-iB="), "removeMovieClip");
      call(get(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7("), "remove", this);
    });
    set(r1, "-iB=", null);
    set(r1, "5DZk5", null);
    set(r1, "3BjX_", function f16(r2) {
      set(this, "5DZk5", r2);
      set(get(this, "-iB="), "_xscale", r2);
      set(get(this, "-iB="), "_yscale", r2);
    });
    set(r1, "2sngh", function f17(r2, r3, r4) {
      let r5, r6;
      if (r4 == null) {
        r4 = 1 / 0;
      }
      r5 = amount(get(r2, "((")) - amount(get(this, "(("));
      r6 = amount(get(r2, ")(")) - amount(get(this, ")("));
      set(this, "((", add(get(this, "(("), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r5) * amount(r3), r4)));
      set(this, ")(", add(get(this, ")("), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r6) * amount(r3), r4)));
    });
    set(r1, "87vE7(", function f18() {
      set(get(this, "-iB="), "_x", get(this, "(("));
      set(get(this, "-iB="), "_y", get(this, ")("));
    });
    set(r1, "4u=dZ", function f19() {
      set(get(this, "-iB="), "_x", get(this, "(("));
      set(get(this, "-iB="), "_y", get(this, ")("));
    });
    set(r1, "((", null);
    set(r1, ")(", null);
    r0 = function f20(r2, r3) {
      call(get(get(read(clip, "44{N"), "(K"), "9P-r"), "push", this);
      set(this, "+h29)", r2);
      set(this, "6MQB", r3);
      set(this, "(2(1", [r2]);
    };
    write(clip, " qDWo", r0);
    set(r0, "__name__", [" qDWo"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "+h29)", null);
    set(r1, "(2(1", null);
    set(r1, "9T54", function f21() {
      call(get(this, "+h29)"), "=+)5((");
      call(get(get(read(clip, "44{N"), "(K"), "9P-r"), "remove", this);
    });
    set(r1, "[kBvL", null);
    set(r1, "6MQB", null);
    set(r1, "87vE7(", function f22() {
      let r2, r3;
      r2 = get(get(get(this, "+h29)"), "+R=v-"), "smc");
      set(r2, "_xscale", 100);
      set(r2, "_yscale", 100);
      call(r2, "nextFrame");
      r3 = get(this, "6MQB");
      if (r3 == 0) {
        call(this, "=VhBp", r2);
      } else if (r3 == 1) {
        call(this, "9rPWC(", r2);
      }
    });
    set(r1, "9rPWC(", function f23(r2) {
      let r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13, r14, r15, s0;
      if (get(r2, "_currentframe") == 6) {
        r3 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", add(get(get(this, "+h29)"), "68"), amount(get(get(this, "+h29)"), "6g,A")) * 1.57), 3.14);
        r4 = null;
        r5 = 40;
        r6 = call(get(get(read(clip, "44{N"), "(K"), "6UOsE("), "copy");
        r7 = 0;
        while (amount(r7) < amount(get(r6, "length"))) {
          turn();
          r8 = get(r6, r7);
          r7 = +amount(r7) + 1;
          if (r8 != get(this, "+h29)")) {
            r9 = amount(add(get(r8, "(("), get(get(r8, "0Y-1"), "(("))) - amount(add(get(get(this, "+h29)"), "(("), get(get(get(this, "+h29)"), "0Y-1"), "((")));
            r10 = amount(add(get(r8, ")("), get(get(r8, "0Y-1"), ")("))) - amount(add(get(get(this, "+h29)"), ")("), get(get(get(this, "+h29)"), "0Y-1"), ")(")));
            r11 = call(read(clip, "Math"), "sqrt", amount(r9) * amount(r9) + amount(r10) * amount(r10));
            if (amount(r11) < amount(r5)) {
              r12 = call(read(clip, "Math"), "atan2", r10, r9);
              r13 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r3) - amount(r12), 3.14);
              r14 = amount(call(read(clip, "Math"), "cos", r3)) * amount(r9) - amount(call(read(clip, "Math"), "sin", r3)) * amount(r10);
              r15 = amount(call(read(clip, "Math"), "cos", r3)) * amount(r10) - amount(call(read(clip, "Math"), "sin", r3)) * amount(r9);
              s0 = amount(r14) > 0;
              if (amount(r14) > 0) {
                s0 = amount(call(read(clip, "Math"), "abs", r15)) < 10;
              }
              if (s0) {
                r5 = r11;
                r4 = r8;
              }
            }
          }
        }
        if (r4 != null) {
          call(r4, "8Y-1", 30);
          call(r4, "6Zhl_", get(read(clip, "1V,CZ"), "4{_"));
          set(r4, "[b", amount(call(read(clip, "Math"), "cos", r3)) * 2);
          set(r4, "]b", amount(call(read(clip, "Math"), "sin", r3)) * 2);
          call(r4, "08M8");
        }
      }
      if (get(r2, "_currentframe") == 20) {
        call(this, "9T54");
      }
    });
    set(r1, "=VhBp", function f24(r2) {
      let r3, r4, r5, r6, r7, r8, r9, r10, r11, s0;
      if (get(r2, "_currentframe") == 5) {
        r3 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcSlashAnim", get(read(clip, "44{N"), ";bM(2"));
        set(r3, "_x", add(get(get(this, "+h29)"), "(("), get(get(get(this, "+h29)"), "0Y-1"), "((")));
        set(r3, "_y", add(get(get(this, "+h29)"), ")("), get(get(get(this, "+h29)"), "0Y-1"), ")(")));
        set(r3, "_xscale", amount(get(get(this, "+h29)"), "6g,A")) * 100);
        set(r3, "_rotation", amount(add(get(get(this, "+h29)"), "68"), 1.57)) / 0.0174);
        set(this, "[kBvL", r3);
      }
      label1: {
        if (get(r2, "_currentframe") == 6) {
          r3 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", add(get(get(this, "+h29)"), "68"), amount(get(get(this, "+h29)"), "6g,A")) * 1.57), 3.14);
          r4 = call(get(get(read(clip, "44{N"), "(K"), "6UOsE("), "copy");
          r5 = 0;
          for (;;) {
            turn();
            if (amount(r5) < amount(get(r4, "length"))) {
              r6 = get(r4, r5);
              r5 = +amount(r5) + 1;
              if (r6 != get(this, "+h29)")) {
                r7 = amount(add(get(r6, "(("), get(get(r6, "0Y-1"), "(("))) - amount(add(get(get(this, "+h29)"), "(("), get(get(get(this, "+h29)"), "0Y-1"), "((")));
                r8 = amount(add(get(r6, ")("), get(get(r6, "0Y-1"), ")("))) - amount(add(get(get(this, "+h29)"), ")("), get(get(get(this, "+h29)"), "0Y-1"), ")(")));
                r9 = call(read(clip, "Math"), "sqrt", amount(r7) * amount(r7) + amount(r8) * amount(r8));
                if (amount(r9) < 40) {
                  r10 = call(read(clip, "Math"), "atan2", r8, r7);
                  r11 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r3) - amount(r10), 3.14);
                  s0 = amount(r11) > 0 - 0.5;
                  if (amount(r11) > 0 - 0.5) {
                    s0 = amount(r11) < 1.7;
                  }
                  if (s0) {
                    call(r6, "6Zhl_", get(read(clip, "1V,CZ"), "4{_"));
                    set(r6, "[b", amount(call(read(clip, "Math"), "cos", get(r6, "68"))) * 2);
                    set(r6, "]b", amount(call(read(clip, "Math"), "sin", get(r6, "68"))) * 2);
                    call(r6, " 5J9-", -40);
                  }
                }
              }
            } else {
              break label1;
            }
          }
        }
      }
      if (get(r2, "_currentframe") == 35) {
        call(this, "9T54");
      }
    });
    r0 = function f25(r3) {
      callSuper(f25, this, r3);
      set(this, ")FxRv", true);
    };
    set(read(clip, "6lA"), "0Uv4{", r0);
    set(r0, "__name__", ["6lA", "0Uv4{"]);
    set(r0, "__super__", read(clip, "1*=U"));
    extend(r0, read(clip, "1*=U"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, ")FxRv", null);
    set(r1, "23)u", null);
    set(r1, "87vE7(", function f26() {
      let r3, r4, r5, t1, s0, t2, r6, t3, t4;
      r3 = get(get(get(this, "+h29)"), "-iB="), "_xmouse");
      r4 = get(get(get(this, "+h29)"), "-iB="), "_ymouse");
      r5 = call(read(clip, "Math"), "sqrt", amount(r3) * amount(r3) + amount(r4) * amount(r4));
      t1 = !get(this, "23)u");
      s0 = t1;
      if (t1) {
        s0 = amount(r5) < 20;
        if (amount(r5) < 20) {
          s0 = get(this, ")FxRv");
        }
      }
      if (s0) {
        set(this, "23)u", true);
        call(this, "0ENPA");
        call(get(this, "+h29)"), "=zc0b");
      }
      t2 = get(this, "23)u");
      s0 = t2;
      if (t2) {
        s0 = amount(r5) > 60;
      }
      if (s0) {
        set(get(this, "+h29)"), "=sQvY", true);
        set(this, "23)u", false);
        call(get(this, "+h29)"), "506tn");
        call(this, "}-B2");
      }
      if (get(this, "23)u")) {
        r6 = call(this, " Ab=o");
        t3 = call(read(clip, "Math"), "atan2", get(r6, ")("), get(r6, "(("));
        t4 = get(this, "+h29)");
        call(t4, "}J6m", t3);
      }
      callSuperMethod(f26, this, "87vE7(");
    });
    t8 = read(clip, "6lA");
    r1 = create(read(clip, "Object"));
    set(t8, "1)", r1);
    r2 = get(get(read(clip, "_global"), "6lA"), "1)");
    t9 = namesOf(r2);
    s0 = t9;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f27(r3, r4, r5) {
      set(this, "6MQB", r4);
      set(this, ",vcDA", r5);
      callSuper(f27, this, r3);
    };
    set(get(read(clip, "6lA"), "1)"), "6qEL", r0);
    set(r0, "__name__", ["6lA", "1)", "6qEL"]);
    set(r0, "__super__", get(read(clip, "6lA"), "0Uv4{"));
    extend(r0, get(read(clip, "6lA"), "0Uv4{"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, ",vcDA", null);
    set(r1, "}-B2", function f28() {
      let t1, t2;
      call(get(this, "+h29)"), " T2U2", get(this, "6MQB"));
      t1 = call(read(clip, "[Zk"), "2wtph", get(this, "6MQB"), get(this, ",vcDA"));
      t2 = read(clip, "}-VbH");
      call(t2, "] r3c", t1);
    });
    set(r1, "[lg6b", function f29() {
      let t1, t2;
      set(get(read(clip, "44{N"), "(K"), "2f,*U", false);
      t1 = call(read(clip, "[Zk"), "5-p,9", get(this, "6MQB"), get(get(this, "+h29)"), "}t7C}"));
      t2 = read(clip, "}-VbH");
      call(t2, ",XIj,", t1);
      call(get(read(clip, "44{N"), "(K"), "*C6o7", get(read(clip, "[Qk"), "-Y=U"));
    });
    set(r1, "0ENPA", function f30() {
      call(get(this, "+h29)"), "=+)5((");
      call(read(clip, "}-VbH"), "] r3c", get(read(clip, "[Zk"), "]c]II"));
    });
    set(r1, "6MQB", null);
    set(r1, "87vE7(", function f31() {
      callSuperMethod(f31, this, "87vE7(");
      if (get(this, "23)u")) {
        return undefined;
      } else if (get(get(read(clip, "44{N"), "(K"), "2f,*U")) {
        call(this, "[lg6b");
      }
    });
    t10 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t10, "_MovieClip", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "_MovieClip");
    t11 = namesOf(r2);
    s0 = t11;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f32() {
    };
    write(clip, "96nT}", r0);
    set(r0, "__name__", ["96nT}"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "5sgUD(", function f33(r2, r3) {
      return call(get(this, "hasOwnProperty"), "call", r2, r3);
    });
    set(r0, "+Da3+", function f34(r2, r3) {
      return get(r2, r3);
    });
    set(r0, ")BnwT", function f35(r2, r3, r4) {
      set(r2, r3, r4);
    });
    set(r0, "8VmMl", function f36(r2, r3, r4) {
      return call(r3, "apply", r2, r4);
    });
    set(r0, "6cXX(", function f37(r2) {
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
    set(r0, ")otIJ", function f38(r2) {
      let s0;
      s0 = typeOf(r2) == "function";
      if (typeOf(r2) == "function") {
        s0 = get(r2, "__name__") == null;
      }
      return s0;
    });
    set(r0, "4-v40", function f39(r2, r3) {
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
    set(r0, ";VOZn", function f40(r2, r3) {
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
    set(r0, "+WZ;m", function f41(r2) {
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
    set(r0, "7t4B (", function f42(r2, r3) {
      if (call(get(this, "hasOwnProperty"), "call", r2, r3) == true) {
        remove(r2, r3);
        return true;
      } else {
        return false;
      }
    });
    set(r0, "+QD*", function f43(r2) {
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
    set(r0, "+okqK(", function f44(v1) {
      return function f45() {
        return callValue(v1, argumentsOf(arguments, f45));
      };
    });
    r0 = function f46(r2) {
      set(this, "-iB=", r2);
      set(this, "((", 0);
      set(this, ")(", 0);
    };
    write(clip, "8ko", r0);
    set(r0, "__name__", ["8ko"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "5_BX_", function f47(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10;
      r4 = call(read(clip, "*r"), ";N93L", amount(get(r2, ";d3")) - amount(r3));
      r5 = get(get(read(clip, "*r"), "*e["), r4);
      r6 = get(get(read(clip, "*r"), "*e["), get(r2, ";d3"));
      r7 = add(get(r2, "(("), get(r5, 0));
      r8 = add(get(r2, ")("), get(r5, 1));
      if (call(get(read(clip, "44{N"), "(K"), "77ldJ(", r7, r8)) {
        r9 = add(r7, get(r6, 0));
        r10 = add(r8, get(r6, 1));
        if (call(get(read(clip, "44{N"), "(K"), "77ldJ(", r9, r10)) {
          set(r2, "((", r9);
          set(r2, ")(", r10);
          set(r2, ";d3", call(read(clip, "*r"), ";N93L", add(get(r2, ";d3"), r3)));
        } else {
          set(r2, "((", r7);
          set(r2, ")(", r8);
        }
      } else {
        set(r2, ";d3", r4);
        call(read(clip, "8ko"), "5_BX_", r2, r3);
      }
    });
    set(r1, "}Q)0u", function f48(r2, r3) {
      let r4, r5, r6, r7, t1, t2, r8, r9, t3, t4, r10;
      if (r2 == null) {
        r2 = this;
      }
      if (r3 == null) {
        r3 = 3;
      }
      r4 = [];
      r5 = 0;
      while (amount(r5) < 2) {
        turn();
        t3 = r5;
        r5 = +amount(r5) + 1;
        r6 = t3;
        r7 = amount(r6) * 2 - 1;
        r8 = { "((": get(r2, "(("), ")(": get(r2, ")("), ";d3": get(r2, ";d3") };
        r9 = 0;
        while (amount(r9) < amount(r3)) {
          turn();
          t4 = r9;
          r9 = +amount(r9) + 1;
          r10 = t4;
          call(read(clip, "8ko"), "5_BX_", r8, r7);
          call(r4, "push", get(r8, ";d3"));
        }
      }
      r5 = 0;
      r6 = 0;
      r7 = 0;
      while (amount(r7) < amount(get(r4, "length"))) {
        turn();
        r8 = get(r4, r7);
        r7 = +amount(r7) + 1;
        r9 = get(get(read(clip, "*r"), "*e["), r8);
        r5 = add(r5, get(r9, 0));
        r6 = add(r6, get(r9, 1));
      }
      t1 = add(call(read(clip, "Math"), "atan2", r6, r5), 3.14);
      t2 = get(get(read(clip, "9K"), "53kZ-("), "73m");
      return call(t2, "0Yj1", t1, 3.14);
    });
    set(r1, ";d3", null);
    set(r1, "2GXX1(", function f49(r2) {
      call(read(clip, "8ko"), "5_BX_", this, r2);
      call(this, "4u=dZ");
    });
    set(r1, "9T54", function f50() {
      call(get(this, "-iB="), "removeMovieClip");
    });
    set(r1, "8)w(,(", null);
    set(r1, "]RtXA", null);
    set(r1, "-iB=", null);
    set(r1, "0emC9(", function f51(r2, r3, r4) {
      let r5, r6, t1, r7, r8, r9;
      if (r4 == null) {
        r4 = 100;
      }
      r5 = get(get(read(clip, "*r"), "*e["), r2);
      r6 = 1;
      while (amount(r6) < amount(r4)) {
        turn();
        t1 = r6;
        r6 = +amount(r6) + 1;
        r7 = t1;
        r8 = add(get(this, "(("), amount(get(r5, 0)) * amount(r7));
        r9 = add(get(this, ")("), amount(get(r5, 1)) * amount(r7));
        if (call(get(read(clip, "44{N"), "(K"), "77ldJ(", r8, r9) != r3) {
          return r7;
        }
      }
      return null;
    });
    set(r1, "]+4V}", function f52(r2) {
      if (get(this, ";d3") != null) {
        if (get(this, "8)w(,(") == null) {
          set(this, "8)w(,(", call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcNormal", get(read(clip, "44{N"), "5;OW;")));
        }
        set(get(this, "8)w(,("), "_x", get(get(this, "-iB="), "_x"));
        set(get(this, "8)w(,("), "_y", get(get(this, "-iB="), "_y"));
        set(get(this, "8)w(,("), "_rotation", amount(r2) / 0.0174);
      } else {
        return undefined;
      }
    });
    set(r1, "]NLu*", function f53() {
      if (get(this, "]RtXA") == null) {
        set(this, "]RtXA", call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcRedPix", get(read(clip, "44{N"), "5;OW;")));
      }
      set(get(this, "]RtXA"), "_x", get(this, "(("));
      set(get(this, "]RtXA"), "_y", get(this, ")("));
    });
    set(r1, "4u=dZ", function f54() {
      set(get(this, "-iB="), "_x", get(this, "(("));
      set(get(this, "-iB="), "_y", get(this, ")("));
    });
    set(r1, "((", null);
    set(r1, ")(", null);
    r1 = create(read(clip, "Object"));
    write(clip, "2-F", r1);
    r2 = get(read(clip, "_global"), "2-F");
    t12 = namesOf(r2);
    s0 = t12;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f55(r3) {
      callSuper(f55, this, r3);
      set(this, "0P", 0.5);
      set(this, "1P", 0.5);
      set(this, "[b", 0);
      set(this, "]b", 0);
      set(this, "+y2a0(", 1);
    };
    set(read(clip, "2-F"), ",v0X", r0);
    set(r0, "__name__", ["2-F", ",v0X"]);
    set(r0, "__super__", read(clip, "8ko"));
    extend(r0, read(clip, "8ko"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "+y2a0(", null);
    set(r1, "9(vs0", null);
    set(r1, "4mAGJ", null);
    set(r1, ",D2", function f56() {
      let r2, r3, r4, r5, r6, r7, r8;
      if (get(this, "+{eA+") != null) {
        set(this, "[b", amount(get(this, "[b")) * amount(get(this, "+{eA+")));
        set(this, "]b", amount(get(this, "]b")) * amount(get(this, "+{eA+")));
      }
      if (get(this, "(KpGn") != null) {
        set(this, "]b", add(get(this, "]b"), get(this, "(KpGn")));
      }
      set(this, ")9 9", 1);
      r2 = 0;
      set(this, ";KO", get(this, "[b"));
      set(this, "=KO", get(this, "]b"));
      while (amount(get(this, ")9 9")) > 0) {
        turn();
        r3 = null;
        r4 = null;
        if (amount(get(this, ";KO")) > 0) {
          r3 = (amount(get(read(clip, "*r"), "5Bh_")) - amount(get(this, "0P"))) / amount(get(this, ";KO"));
        } else if (amount(get(this, ";KO")) < 0) {
          r3 = amount(get(this, "0P")) / amount(get(this, ";KO"));
        } else {
          r3 = 1 / 0;
        }
        if (amount(get(this, "=KO")) > 0) {
          r4 = (amount(get(read(clip, "*r"), "5Bh_")) - amount(get(this, "1P"))) / amount(get(this, "=KO"));
        } else if (amount(get(this, "=KO")) < 0) {
          r4 = amount(get(this, "1P")) / amount(get(this, "=KO"));
        } else {
          r4 = 1 / 0;
        }
        r5 = null;
        r6 = null;
        r7 = null;
        if (amount(call(read(clip, "Math"), "abs", r3)) < amount(call(read(clip, "Math"), "abs", r4))) {
          r5 = call(read(clip, "Math"), "abs", r3);
          r6 = call(read(clip, "3Wt"), "9n6", amount(r3) / amount(r5));
          if (r5 == 0) {
            r6 = -1;
          }
        } else {
          r5 = call(read(clip, "Math"), "abs", r4);
          r7 = call(read(clip, "3Wt"), "9n6", amount(r4) / amount(r5));
          if (r5 == 0) {
            r7 = -1;
          }
        }
        r8 = true;
        if (amount(r5) > amount(get(this, ")9 9"))) {
          r5 = get(this, ")9 9");
          r8 = false;
        }
        set(this, "0P", add(get(this, "0P"), amount(get(this, ";KO")) * amount(r5)));
        set(this, "1P", add(get(this, "1P"), amount(get(this, "=KO")) * amount(r5)));
        set(this, ")9 9", amount(get(this, ")9 9")) - amount(r5));
        if (r8) {
          if (r6 != null) {
            if (call(this, "77ldJ(", add(get(this, "(("), r6), get(this, ")("))) {
              set(this, "((", add(get(this, "(("), r6));
              set(this, "0P", amount(get(this, "0P")) - amount(r6) * amount(get(read(clip, "*r"), "5Bh_")));
            } else {
              call(this, "09uM1(", r6, 0);
            }
          }
          if (r7 != null) {
            if (call(this, "77ldJ(", get(this, "(("), add(get(this, ")("), r7))) {
              set(this, ")(", add(get(this, ")("), r7));
              set(this, "1P", amount(get(this, "1P")) - amount(r7) * amount(get(read(clip, "*r"), "5Bh_")));
            } else {
              call(this, "09uM1(", 0, r7);
            }
          }
        }
      }
      call(this, "4u=dZ");
    });
    set(r1, "+{eA+", null);
    set(r1, "]U)Fm", function f57(r2) {
      set(this, "[b", amount(get(this, "[b")) * amount(r2));
      set(this, "]b", amount(get(this, "]b")) * amount(r2));
      set(this, ";KO", amount(get(this, ";KO")) * amount(r2));
      set(this, "=KO", amount(get(this, "=KO")) * amount(r2));
    });
    set(r1, ";N93L", function f58(r2, r3) {
      let s0;
      s0 = r2 == 1;
      if (r2 == 1) {
        s0 = r3 == 0;
      }
      if (s0) {
        return 0;
      } else {
        s0 = r2 == 0;
        if (r2 == 0) {
          s0 = r3 == 1;
        }
        if (s0) {
          return 1;
        } else {
          s0 = r2 == -1;
          if (r2 == -1) {
            s0 = r3 == 0;
          }
          if (s0) {
            return 2;
          } else {
            s0 = r2 == 0;
            if (r2 == 0) {
              s0 = r3 == -1;
            }
            if (s0) {
              return 3;
            } else {
              call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "getDir Error", { "fileName": "Phys.hx", "lineNumber": 214, "className": "pix.Phys", "methodName": "getDir" });
              return null;
            }
          }
        }
      }
    });
    set(r1, "0DE(a", function f59(r2) {
      let r3, t1, t2, r4;
      r3 = 8;
      t1 = call(get(get(get(read(clip, "44{N"), "(K"), "-frm8("), "32"), "*=_p_", "partGlue", 0);
      t2 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
      r4 = create(t2, t1);
      set(r4, "((", add(get(this, "(("), amount(call(read(clip, "Math"), "cos", add(r2, 1.57))) * (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r3)));
      set(r4, ")(", add(get(this, ")("), amount(call(read(clip, "Math"), "sin", add(r2, 1.57))) * (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r3)));
      set(r4, "849kV", 0);
      set(r4, "(KpGn", 0.03 + amount(call(read(clip, "Math"), "random")) * 0.05);
      set(r4, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 15);
      call(r4, "3BjX_", 80 + amount(call(read(clip, "Math"), "random")) * 50);
      return r4;
    });
    set(r1, "*xMf7(", function f60(r2) {
      if (amount(get(get(get(read(clip, "44{N"), "(K"), "[y=P)"), "-X")) < 0.05) {
        return undefined;
      } else {
        set(this, "4(CsC(", call(get(get(get(read(clip, "44{N"), "(K"), "[y=P)"), "32"), "*=_p_", "mcMapPoint", 1));
        call(get(this, "4(CsC("), "gotoAndStop", r2);
        set(get(this, "4(CsC("), "_xscale", 100 / amount(get(get(get(read(clip, "44{N"), "(K"), "[y=P)"), "-X")));
        set(get(this, "4(CsC("), "_yscale", get(get(this, "4(CsC("), "_xscale"));
        set(get(this, "4(CsC("), "_x", get(this, "(("));
        set(get(this, "4(CsC("), "_y", get(this, ")("));
      }
    });
    set(r1, "77ldJ(", function f61(r2, r3) {
      let r4, r5, t1, s0;
      if (get(this, "9(vs0") == null) {
        return call(get(read(clip, "44{N"), "(K"), "77ldJ(", r2, r3);
      } else {
        r4 = call(get(get(this, "9(vs0"), "]bJiA"), "getPixel32", r2, r3);
        r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r4);
        t1 = amount(get(r5, "(")) < 50;
        s0 = t1;
        if (!t1) {
          s0 = amount(r3) > amount(get(get(read(clip, "44{N"), "(K"), "7WC+N"));
        }
        return s0;
      }
    });
    set(r1, "9T54", function f62() {
      if (get(this, "4(CsC(") != null) {
        call(get(this, "4(CsC("), "removeMovieClip");
      }
      callSuperMethod(f62, this, "9T54");
    });
    set(r1, "4(CsC(", null);
    set(r1, "09uM1(", function f63(r2, r3) {
      let r4, r5, r6, r7, r8;
      if (get(this, "4mAGJ")) {
        set(this, ";d3", call(this, ";N93L", r2, r3));
        r4 = call(this, "}Q)0u");
        r5 = add(call(read(clip, "Math"), "atan2", get(this, "]b"), get(this, "[b")), 3.14);
        r6 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r5) - amount(r4), 3.14);
        r7 = amount(call(read(clip, "Math"), "sqrt", amount(get(this, "[b")) * amount(get(this, "[b")) + amount(get(this, "]b")) * amount(get(this, "]b")))) * amount(get(this, "+y2a0("));
        r8 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r4) - amount(r6), 3.14);
        set(this, "[b", amount(call(read(clip, "Math"), "cos", r8)) * amount(r7));
        set(this, "]b", amount(call(read(clip, "Math"), "sin", r8)) * amount(r7));
        set(this, "0P", 0.5);
        set(this, "1P", 0.5);
        set(this, ")9 9", 0);
        return undefined;
      } else {
        if (r2 != 0) {
          set(this, ";KO", amount(get(this, ";KO")) * (0 - amount(get(this, "+y2a0("))));
          set(this, "[b", amount(get(this, "[b")) * (0 - amount(get(this, "+y2a0("))));
        }
        if (r3 != 0) {
          set(this, "=KO", amount(get(this, "=KO")) * (0 - amount(get(this, "+y2a0("))));
          set(this, "]b", amount(get(this, "]b")) * (0 - amount(get(this, "+y2a0("))));
        }
      }
    });
    set(r1, "0P", null);
    set(r1, "1P", null);
    set(r1, ")9 9", null);
    set(r1, "4u=dZ", function f64() {
      set(get(this, "-iB="), "_x", add(get(this, "(("), get(this, "0P")));
      set(get(this, "-iB="), "_y", add(get(this, ")("), get(this, "1P")));
      if (get(this, "4(CsC(") != null) {
        set(get(this, "4(CsC("), "_x", get(this, "(("));
        set(get(this, "4(CsC("), "_y", get(this, ")("));
      }
    });
    set(r1, ";KO", null);
    set(r1, "=KO", null);
    set(r1, "[b", null);
    set(r1, "]b", null);
    set(r1, "(KpGn", null);
    r0 = function f65(r3) {
      call(get(get(read(clip, "44{N"), "(K"), "}D4i3"), "push", this);
      callSuper(f65, this, r3);
      set(this, "5DZk5", 100);
    };
    set(read(clip, "2-F"), "*DzW", r0);
    set(r0, "__name__", ["2-F", "*DzW"]);
    set(r0, "__super__", get(read(clip, "2-F"), ",v0X"));
    extend(r0, get(read(clip, "2-F"), ",v0X"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "9T54", function f66() {
      call(get(get(read(clip, "44{N"), "(K"), "}D4i3"), "remove", this);
      callSuperMethod(f66, this, "9T54");
    });
    set(r1, "5DZk5", null);
    set(r1, "3BjX_", function f67(r2) {
      set(this, "5DZk5", r2);
      set(get(this, "-iB="), "_xscale", get(this, "5DZk5"));
      set(get(this, "-iB="), "_yscale", get(this, "5DZk5"));
    });
    set(r1, "2VhU6", null);
    set(r1, "87vE7(", function f68() {
      let r2;
      call(this, ",D2");
      if (get(this, "2VhU6") != null) {
        set(this, "2VhU6", amount(get(this, "2VhU6")) - amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
        if (amount(get(this, "2VhU6")) < 10) {
          r2 = amount(get(this, "2VhU6")) / 10;
          set(get(this, "-iB="), "_xscale", amount(r2) * amount(get(this, "5DZk5")));
          set(get(this, "-iB="), "_yscale", amount(r2) * amount(get(this, "5DZk5")));
          if (amount(get(this, "2VhU6")) < 0) {
            call(this, "9T54");
            return;
          }
        }
      }
    });
    t13 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t13, "3[4k{", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "filters");
    t14 = namesOf(r2);
    s0 = t14;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r1 = create(read(clip, "Object"));
    write(clip, " D(1", r1);
    r2 = get(read(clip, "_global"), " D(1");
    t15 = namesOf(r2);
    s0 = t15;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t16 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t16, "text", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "text");
    t17 = namesOf(r2);
    s0 = t17;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f69(r3) {
      callSuper(f69, this, r3);
      set(this, ",2X}5", []);
      set(this, "+XMy3(", 0);
    };
    set(get(read(clip, "6lA"), "1)"), "-Y=U", r0);
    set(r0, "__name__", ["6lA", "1)", "-Y=U"]);
    set(r0, "__super__", get(read(clip, "6lA"), "0Uv4{"));
    extend(r0, get(read(clip, "6lA"), "0Uv4{"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1r0vG", null);
    set(r1, ";KDHA(", function f70() {
      let r2, r3, r4, r5;
      if (get(get(this, ",2X}5"), "length") != 0) {
        r2 = [2, get(get(this, "+h29)"), "(("), get(get(this, "+h29)"), ")("), get(get(this, "+h29)"), ";d3")];
        r3 = 0;
        r4 = get(get(this, "+h29)"), "}aB9");
        while (amount(r3) < amount(get(r4, "length"))) {
          turn();
          r5 = get(r4, r3);
          r3 = +amount(r3) + 1;
          call(r2, "push", get(r5, "60-"));
          call(r2, "push", get(r5, ";d3"));
          call(r2, "push", get(r5, "(("));
          call(r2, "push", get(r5, ")("));
        }
        r3 = call(get(this, ",2X}5"), "copy");
        set(this, ",2X}5", []);
        return r3;
      } else {
        return null;
      }
    });
    set(r1, "}-B2", function f71() {
      set(this, "6iyw=", call(get(get(this, "+h29)"), "32"), "*=_p_", "mcArrow", 0));
      call(get(this, "6iyw="), "stop");
      set(get(this, "+h29)"), "=sQvY", true);
    });
    set(r1, "9T54", function f72() {
      if (amount(get(get(this, ",2X}5"), "length")) > 0) {
        call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "mod.ac.Move Kill Error ! Stack not empty !", { "fileName": "Move.hx", "lineNumber": 181, "className": "mod.ac.Move", "methodName": "kill" });
      }
      callSuperMethod(f72, this, "9T54");
    });
    set(r1, "6iyw=", null);
    set(r1, "0ENPA", function f73() {
      call(get(read(clip, "44{N"), "(K"), "*L6o7");
      call(get(this, "6iyw="), "removeMovieClip");
      call(this, "3V(B[");
    });
    set(r1, "3V(B[", function f74() {
      let r2, t1, t2;
      r2 = call(this, ";KDHA(");
      if (r2 != null) {
        t1 = call(read(clip, "[Zk"), ",6=)M", r2);
        t2 = read(clip, "}-VbH");
        call(t2, "] r3c", t1);
      }
    });
    set(r1, ",2X}5", null);
    set(r1, "=gYXy", function f75(r2) {
      call(get(this, ",2X}5"), "push", r2);
      if (amount(get(get(this, ",2X}5"), "length")) > 100) {
        call(this, "3V(B[");
      }
    });
    set(r1, "87vE7(", function f76() {
      let r3, r4, r5, r6, r7, r8, r9, r10, s0, t1, t2, t3, t4, t5, t6, t7, t8, r11, r12;
      callSuperMethod(f76, this, "87vE7(");
      if (get(this, "23)u")) {
        return undefined;
      } else {
        r3 = call(this, " Ab=o");
        r4 = call(read(clip, "Math"), "sqrt", amount(get(r3, "((")) * amount(get(r3, "((")) + amount(get(r3, ")(")) * amount(get(r3, ")(")));
        r5 = call(read(clip, "Math"), "atan2", get(r3, ")("), get(r3, "(("));
        r6 = 24;
        set(get(this, "6iyw="), "_x", add(get(get(get(this, "+h29)"), "0Y-1"), "(("), amount(call(read(clip, "Math"), "cos", r5)) * amount(r6)));
        set(get(this, "6iyw="), "_y", add(get(get(get(this, "+h29)"), "0Y-1"), ")("), amount(call(read(clip, "Math"), "sin", r5)) * amount(r6)));
        set(get(this, "6iyw="), "_rotation", amount(r5) / 0.0174);
        r7 = null;
        r8 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r5) - amount(get(get(this, "+h29)"), "68")), 3.14);
        r9 = null;
        r10 = 0;
        while (amount(r10) < 2) {
          turn();
          t8 = r10;
          r10 = +amount(r10) + 1;
          r11 = t8;
          r12 = amount(r11) * 2 - 1;
          if (amount(call(read(clip, "Math"), "abs", amount(r8) - 1.57 * amount(r12))) < 0.8) {
            r7 = r12;
            r9 = 2;
          }
          if (amount(call(read(clip, "Math"), "abs", r8)) < 0.77) {
            r7 = 0;
            r9 = 3;
          }
        }
        if (r7 == null) {
          r9 = 1;
        }
        if (get(get(this, "6iyw="), "_currentframe") != r9) {
          call(get(this, "6iyw="), "gotoAndStop", r9);
          r10 = r9;
          if (r10 == 1) {
            call(get(read(clip, "44{N"), "(K"), "*L6o7", "Mouvement impossible");
          } else if (r10 == 2) {
            call(get(read(clip, "44{N"), "(K"), "*L6o7", "Cliquez pour avancer");
          } else if (r10 == 3) {
            call(get(read(clip, "44{N"), "(K"), "*L6o7", "Cliquez pour sauter");
          }
        }
        s0 = amount(r4) > 40;
        if (amount(r4) > 40) {
          s0 = r7 == -1;
          if (r7 != -1) {
            s0 = r7 == 1;
          }
          if (s0) {
            s0 = get(get(read(clip, "44{N"), "(K"), "2f,*U");
          }
        }
        if (s0) {
          call(this, "=gYXy", r7);
          call(get(this, "+h29)"), "+A}D", r7);
          if (call(get(this, "+h29)"), "=ZqB6(")) {
            if (call(get(this, "+h29)"), "34A_S")) {
              call(this, "3V(B[");
              set(get(read(clip, "44{N"), "(K"), "]DlZb", callValue(read(clip, "]6=8H("), " A 9", get(read(clip, "44{N"), "(K")));
              call(this, "9T54");
            }
          } else {
            call(this, "3V(B[");
            t6 = call(read(clip, "[Zk"), "{lX79", get(get(this, "+h29)"), "68"), 1.5);
            t7 = read(clip, "}-VbH");
            call(t7, "] r3c", t6);
            call(this, "9T54");
            return undefined;
          }
        }
        if (get(this, "2Gr]U")) {
          return undefined;
        } else {
          if (r7 == 0) {
            t5 = !get(this, "1r0vG");
            s0 = t5;
            if (t5) {
              s0 = !get(get(read(clip, "44{N"), "(K"), "2f,*U");
            }
            if (s0) {
              set(this, "1r0vG", true);
            }
          } else {
            set(this, "1r0vG", false);
          }
          t1 = get(this, "1r0vG");
          s0 = t1;
          if (t1) {
            t4 = get(get(read(clip, "44{N"), "(K"), "2f,*U");
            s0 = t4;
            if (t4) {
              s0 = r7 == 0;
            }
          }
          if (s0) {
            call(this, "3V(B[");
            t2 = call(read(clip, "[Zk"), "{lX79", r5, get(get(this, "+h29)"), "=YEsK("));
            t3 = read(clip, "}-VbH");
            call(t3, "] r3c", t2);
            call(this, "9T54");
          } else if (get(get(this, "+h29)"), "1]y5E(") == 0) {
            call(this, "3V(B[");
            call(get(this, "+h29)"), "+DJYd");
            call(this, "9T54");
          }
        }
      }
    });
    set(r1, "+XMy3(", null);
    r0 = create(read(clip, "Object"));
    write(clip, "[Zk", r0);
    set(r0, "__ename__", ["[Zk"]);
    set(r0, "__constructs__", ["-5;Q", "4ooDJ", " hs39", ",6=)M", "{lX79", "5-p,9", "{GGex", "2wtph", "]c]II", "0pOWG("]);
    set(r0, "{GGex", function f77(r2) {
      let t1;
      t1 = ["{GGex", 6, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    t18 = ["]c]II", 8];
    set(t18, "__enum__", r0);
    set(t18, "toString", read(clip, ")PVyX"));
    set(r0, "]c]II", t18);
    set(r0, "-5;Q", function f78(r2, r3) {
      let t1;
      t1 = ["-5;Q", 0, r2, r3];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "4ooDJ", function f79(r2, r3, r4) {
      let t1;
      t1 = ["4ooDJ", 1, r2, r3, r4];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "{lX79", function f80(r2, r3) {
      let t1;
      t1 = ["{lX79", 4, r2, r3];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, " hs39", function f81(r2) {
      let t1;
      t1 = [" hs39", 2, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "5-p,9", function f82(r2, r3, r4, r5) {
      let t1;
      t1 = ["5-p,9", 5, r2, r3, r4, r5];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, ",6=)M", function f83(r2) {
      let t1;
      t1 = [",6=)M", 3, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "2wtph", function f84(r2, r3) {
      let t1;
      t1 = ["2wtph", 7, r2, r3];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    t19 = ["0pOWG(", 9];
    set(t19, "__enum__", r0);
    set(t19, "toString", read(clip, ")PVyX"));
    set(r0, "0pOWG(", t19);
    r0 = create(read(clip, "Object"));
    write(clip, "1V,CZ", r0);
    set(r0, "__ename__", ["1V,CZ"]);
    set(r0, "__constructs__", ["4{_", ")GvR (", "*3R6X", "5)XVG"]);
    t20 = ["4{_", 0];
    set(t20, "__enum__", r0);
    set(t20, "toString", read(clip, ")PVyX"));
    set(r0, "4{_", t20);
    t21 = ["*3R6X", 2];
    set(t21, "__enum__", r0);
    set(t21, "toString", read(clip, ")PVyX"));
    set(r0, "*3R6X", t21);
    t22 = [")GvR (", 1];
    set(t22, "__enum__", r0);
    set(t22, "toString", read(clip, ")PVyX"));
    set(r0, ")GvR (", t22);
    t23 = ["5)XVG", 3];
    set(t23, "__enum__", r0);
    set(t23, "toString", read(clip, ")PVyX"));
    set(r0, "5)XVG", t23);
    r0 = create(read(clip, "Object"));
    write(clip, "4D-B1(", r0);
    set(r0, "__ename__", ["4D-B1("]);
    set(r0, "__constructs__", [";OSIY", "8_{E)(", "8ikSZ", ";+XB1(", "*9WSa", ",TNk_", "6RWI1("]);
    t24 = [";OSIY", 0];
    set(t24, "__enum__", r0);
    set(t24, "toString", read(clip, ")PVyX"));
    set(r0, ";OSIY", t24);
    t25 = ["6RWI1(", 6];
    set(t25, "__enum__", r0);
    set(t25, "toString", read(clip, ")PVyX"));
    set(r0, "6RWI1(", t25);
    t26 = ["*9WSa", 4];
    set(t26, "__enum__", r0);
    set(t26, "toString", read(clip, ")PVyX"));
    set(r0, "*9WSa", t26);
    t27 = [",TNk_", 5];
    set(t27, "__enum__", r0);
    set(t27, "toString", read(clip, ")PVyX"));
    set(r0, ",TNk_", t27);
    t28 = ["8ikSZ", 2];
    set(t28, "__enum__", r0);
    set(t28, "toString", read(clip, ")PVyX"));
    set(r0, "8ikSZ", t28);
    t29 = ["8_{E)(", 1];
    set(t29, "__enum__", r0);
    set(t29, "toString", read(clip, ")PVyX"));
    set(r0, "8_{E)(", t29);
    t30 = [";+XB1(", 3];
    set(t30, "__enum__", r0);
    set(t30, "toString", read(clip, ")PVyX"));
    set(r0, ";+XB1(", t30);
    r0 = create(read(clip, "Object"));
    write(clip, "[Qk", r0);
    set(r0, "__ename__", ["[Qk"]);
    set(r0, "__constructs__", ["1Q*U", "530R_", "]]=)M", "90eqN", "{GGex", "-Y=U", "0FzW", "7rzWv", "2{{V", "(j]Nr", " M2U", "(hb", "-cvRJ(", ",]rPL", "3D(98", ",4b", "{GD*t", "7Tr", "+q5g5", "1U9aA"]);
    t31 = ["-cvRJ(", 12];
    set(t31, "__enum__", r0);
    set(t31, "toString", read(clip, ")PVyX"));
    set(r0, "-cvRJ(", t31);
    t32 = ["7rzWv", 7];
    set(t32, "__enum__", r0);
    set(t32, "toString", read(clip, ")PVyX"));
    set(r0, "7rzWv", t32);
    t33 = ["1U9aA", 19];
    set(t33, "__enum__", r0);
    set(t33, "toString", read(clip, ")PVyX"));
    set(r0, "1U9aA", t33);
    t34 = ["{GGex", 4];
    set(t34, "__enum__", r0);
    set(t34, "toString", read(clip, ")PVyX"));
    set(r0, "{GGex", t34);
    t35 = [",4b", 15];
    set(t35, "__enum__", r0);
    set(t35, "toString", read(clip, ")PVyX"));
    set(r0, ",4b", t35);
    t36 = ["(j]Nr", 9];
    set(t36, "__enum__", r0);
    set(t36, "toString", read(clip, ")PVyX"));
    set(r0, "(j]Nr", t36);
    t37 = ["(hb", 11];
    set(t37, "__enum__", r0);
    set(t37, "toString", read(clip, ")PVyX"));
    set(r0, "(hb", t37);
    t38 = ["{GD*t", 16];
    set(t38, "__enum__", r0);
    set(t38, "toString", read(clip, ")PVyX"));
    set(r0, "{GD*t", t38);
    t39 = ["3D(98", 14];
    set(t39, "__enum__", r0);
    set(t39, "toString", read(clip, ")PVyX"));
    set(r0, "3D(98", t39);
    t40 = ["1Q*U", 0];
    set(t40, "__enum__", r0);
    set(t40, "toString", read(clip, ")PVyX"));
    set(r0, "1Q*U", t40);
    t41 = [" M2U", 10];
    set(t41, "__enum__", r0);
    set(t41, "toString", read(clip, ")PVyX"));
    set(r0, " M2U", t41);
    t42 = ["-Y=U", 5];
    set(t42, "__enum__", r0);
    set(t42, "toString", read(clip, ")PVyX"));
    set(r0, "-Y=U", t42);
    t43 = ["2{{V", 8];
    set(t43, "__enum__", r0);
    set(t43, "toString", read(clip, ")PVyX"));
    set(r0, "2{{V", t43);
    t44 = ["0FzW", 6];
    set(t44, "__enum__", r0);
    set(t44, "toString", read(clip, ")PVyX"));
    set(r0, "0FzW", t44);
    t45 = ["530R_", 1];
    set(t45, "__enum__", r0);
    set(t45, "toString", read(clip, ")PVyX"));
    set(r0, "530R_", t45);
    t46 = ["]]=)M", 2];
    set(t46, "__enum__", r0);
    set(t46, "toString", read(clip, ")PVyX"));
    set(r0, "]]=)M", t46);
    t47 = ["7Tr", 17];
    set(t47, "__enum__", r0);
    set(t47, "toString", read(clip, ")PVyX"));
    set(r0, "7Tr", t47);
    t48 = ["+q5g5", 18];
    set(t48, "__enum__", r0);
    set(t48, "toString", read(clip, ")PVyX"));
    set(r0, "+q5g5", t48);
    t49 = [",]rPL", 13];
    set(t49, "__enum__", r0);
    set(t49, "toString", read(clip, ")PVyX"));
    set(r0, ",]rPL", t49);
    t50 = ["90eqN", 3];
    set(t50, "__enum__", r0);
    set(t50, "toString", read(clip, ")PVyX"));
    set(r0, "90eqN", t50);
    r0 = function f85() {
    };
    write(clip, "*r", r0);
    set(r0, "__name__", ["*r"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, ";N93L", function f86(r2) {
      let t1, t2;
      if (r2 != null) {
        t1 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), ")GiA", r2, 4);
        t2 = read(clip, "3Wt");
        return call(t2, "9n6", t1);
      } else {
        call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "getDir error!", { "fileName": "Common.hx", "lineNumber": 137, "className": "Cs", "methodName": "getDir" });
        return null;
      }
    });
    set(r0, "(qrj+", function f87(r2, r3) {
      let r4, t1, r5, r6, t2, s0;
      r4 = 0;
      while (amount(r4) < 4) {
        turn();
        t1 = r4;
        r4 = +amount(r4) + 1;
        r5 = t1;
        r6 = get(get(read(clip, "*r"), "*e["), r5);
        t2 = r2 == get(r6, 0);
        s0 = t2;
        if (t2) {
          s0 = r3 == get(r6, 1);
        }
        if (s0) {
          return r5;
        }
      }
      return null;
    });
    set(r0, "(yjNE(", function f88(r2) {
      let r3, r4;
      r3 = r2;
      r4 = get(r3, 1);
      if (r4 === 5) {
        return 0;
      } else if (r4 === 6) {
        return 1;
      } else if (r4 === 7) {
        return 2;
      } else if (r4 === 10) {
        return 3;
      } else if (r4 === 11) {
        return 4;
      } else if (r4 === 9) {
        return 5;
      } else if (r4 === 8) {
        return 6;
      } else if (r4 === 12) {
        return 7;
      } else if (r4 === 13) {
        return 8;
      } else if (r4 === 14) {
        return 9;
      } else if (r4 === 15) {
        return 10;
      } else if (r4 === 16) {
        return 11;
      } else if (r4 === 17) {
        return 12;
      } else if (r4 === 18) {
        return 13;
      } else if (r4 === 19) {
        return 14;
      } else {
        return null;
      }
    });
    set(r0, "4;Gx_", function f89(r2) {
      let r3, r4;
      r3 = r2;
      r4 = get(r3, 1);
      if (r4 === 10) {
        return 2;
      } else if (r4 === 9) {
        return 2;
      } else if (r4 === 8) {
        return 1;
      } else if (r4 === 12) {
        return 1;
      } else if (r4 === 14) {
        return 2;
      } else if (r4 === 15) {
        return 1;
      } else if (r4 === 17) {
        return 1;
      } else if (r4 === 18) {
        return 2;
      } else {
        return null;
      }
    });
    set(r0, "8SYk-(", function f90(r2) {
      let r3, r4;
      r3 = r2;
      r4 = get(r3, 1);
      if (r4 === 1) {
        return 0;
      } else if (r4 === 2) {
        return 1;
      } else if (r4 === 3) {
        return 2;
      } else if (r4 === 4) {
        return 3;
      } else if (r4 === 5) {
        return 4;
      } else if (r4 === 6) {
        return 5;
      } else if (r4 === 0) {
        return 6;
      } else {
        return null;
      }
    });
    set(r0, "*390(", function f91(r2) {
      let r3;
      r3 = r2;
      if (r3 == 0) {
        return get(read(clip, "4D-B1("), "8_{E)(");
      } else if (r3 == 1) {
        return get(read(clip, "4D-B1("), "8ikSZ");
      } else if (r3 == 2) {
        return get(read(clip, "4D-B1("), ";+XB1(");
      } else if (r3 == 3) {
        return get(read(clip, "4D-B1("), "*9WSa");
      } else if (r3 == 4) {
        return get(read(clip, "4D-B1("), ",TNk_");
      } else if (r3 == 5) {
        return get(read(clip, "4D-B1("), "6RWI1(");
      } else if (r3 == 6) {
        return get(read(clip, "4D-B1("), ";OSIY");
      } else {
        return null;
      }
    });
    r0 = function f92() {
    };
    set(read(clip, " D(1"), "8D2UU", r0);
    set(r0, "__name__", [" D(1", "8D2UU"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    r0 = function f93() {
    };
    write(clip, "}]zS", r0);
    set(r0, "__name__", ["}]zS"]);
    set(r0, "__interfaces__", [get(read(clip, " D(1"), "8D2UU")]);
    implement(r0, get(read(clip, " D(1"), "8D2UU"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    t51 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t51, "0000", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "geom");
    t52 = namesOf(r2);
    s0 = t52;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f94(r3) {
      callSuper(f94, this, r3);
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
    set(r1, "9T54", function f95() {
      callSuperMethod(f95, this, "9T54");
    });
    set(r1, "4vK_Q", function f96(r2) {
      set(this, "6x9p", r2);
      set(get(this, "-iB="), "_alpha", get(this, "6x9p"));
    });
    set(r1, ";)bt5", null);
    set(r1, "2VhU6", null);
    set(r1, "+7{{r", function f97(r2, r3, r4) {
      let r5, r6;
      if (r4 == null) {
        r4 = 1 / 0;
      }
      r5 = amount(get(r2, "((")) - amount(get(this, "(("));
      r6 = amount(get(r2, ")(")) - amount(get(this, ")("));
      set(this, "[b", add(get(this, "[b"), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r5) * amount(r3), r4)));
      set(this, "]b", add(get(this, "]b"), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r6) * amount(r3), r4)));
    });
    set(r1, "87vE7(", function f98() {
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
        callSuperMethod(f98, this, "87vE7(");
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
    r0 = function f99(r2, r3) {
      set(this, "9]A", r2);
      set(this, "2KA", r3);
    };
    write(clip, "-UHXC", r0);
    set(r0, "__name__", ["-UHXC"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1ll a", function f100() {
      return amount(get(this, "9]A")) < amount(get(this, "2KA"));
    });
    set(r1, "2KA", null);
    set(r1, "9]A", null);
    set(r1, "7Y-7", function f101() {
      let t1;
      t1 = get(this, "9]A");
      set(this, "9]A", +amount(get(this, "9]A")) + 1);
      return t1;
    });
    r0 = function f102(r3, r4, r5) {
      let r6, r7, r8, r9, t1, t2;
      callSuper(f102, this, r3);
      set(this, "]oH", 7);
      set(this, "(KpGn", 0.5);
      set(this, "+{eA+", 0.98);
      set(this, "+y2a0(", 0.5);
      call(get(get(read(clip, "44{N"), "(K"), "6UOsE("), "push", this);
      set(this, "6g,A", 1);
      call(this, "8[kz=(", r4);
      set(this, "(-1u", r5);
      if (r5) {
        set(this, "{9,B", get(get(read(clip, "44{N"), "(K"), "=7c+G"));
      } else {
        set(this, "{9,B", get(get(read(clip, "44{N"), "(K"), "2cCh;("));
      }
      call(get(this, "{9,B"), "push", this);
      set(this, " iFR-", 0);
      r6 = r5;
      if (!get(get(read(clip, "44{N"), "(K"), "8)yt")) {
        r6 = !r6;
      }
      if (!r6) {
        set(this, " iFR-", add(get(this, " iFR-"), 1));
      }
      call(this, "5,l6b");
      set(this, "[N9Mh", []);
      r7 = get(get(read(clip, "*r"), ")lZw1"), call(read(clip, "*r"), "8SYk-(", r4));
      r8 = 0;
      while (amount(r8) < amount(get(r7, "length"))) {
        turn();
        r9 = get(r7, r8);
        r8 = +amount(r8) + 1;
        t1 = { "6lA": r9, "(_A(": call(read(clip, "*r"), "4;Gx_", r9) };
        t2 = get(this, "[N9Mh");
        call(t2, "push", t1);
      }
      call(this, "*xMf7(", add(get(this, " iFR-"), 1));
      set(this, "3=", get(this, " D3Z,"));
      set(get(this, "-iB="), "onRollOver", callValue(read(clip, "]6=8H("), "08M8", this));
      set(get(this, "-iB="), "useHandCursor", false);
    };
    set(read(clip, "2-F"), "9C5aA", r0);
    set(r0, "__name__", ["2-F", "9C5aA"]);
    set(r0, "__super__", get(read(clip, "2-F"), ",v0X"));
    extend(r0, get(read(clip, "2-F"), ",v0X"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "[N9Mh", null);
    set(r1, "}J6m", function f103(r2) {
      let r3, t1, t2, r4;
      set(this, "=sQvY", false);
      r3 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r2) - amount(get(this, "68")), 3.14);
      t1 = amount(r3) / amount(call(read(clip, "Math"), "abs", r3));
      t2 = read(clip, "3Wt");
      r4 = call(t2, "9n6", t1);
      call(this, "8D5}=(", r4);
      set(get(get(this, "0Y-1"), "-iB="), "_rotation", amount(r2) / 0.0174 + (0 - amount(r4) + 1) * 0.5 * 180);
    });
    set(r1, "34A_S", function f104() {
      let v2_def;
      v2_def = call(this, "+lqBD", true);
      if (v2_def == null) {
        return call(get(read(clip, "44{N"), "(K"), " XU0H", get(this, "(("), get(this, ")("));
      } else {
        call(get(v2_def, "*"), "*ofgA(", this);
        return true;
      }
    });
    set(r1, "{ *", null);
    set(r1, "-HI{4(", null);
    set(r1, "{7brF(", null);
    set(r1, "=ZqB6(", function f105() {
      let t1, t2, r2, r3, t3, s0;
      t1 = 0 - 1.57 - amount(call(this, "}Q)0u"));
      t2 = get(get(read(clip, "9K"), "53kZ-("), "73m");
      r2 = call(t2, "0Yj1", t1, 3.14);
      r3 = get(get(read(clip, "*r"), "*e["), get(this, ";d3"));
      t3 = amount(call(read(clip, "Math"), "abs", r2)) < 1.57;
      s0 = t3;
      if (!t3) {
        s0 = call(get(read(clip, "44{N"), "(K"), ",ktcJ(", add(get(this, "(("), get(r3, 0)), add(get(this, ")("), get(r3, 1)));
      }
      return s0;
    });
    set(r1, ";,48t", function f106(r2) {
      let r3, r4, r5, r6, r7, t1, t2;
      r3 = 6;
      r4 = 0;
      r5 = get(this, "}aB9");
      while (amount(r4) < amount(get(r5, "length"))) {
        turn();
        r6 = get(r5, r4);
        r4 = +amount(r4) + 1;
        set(r6, "60-", add(get(r6, "60-"), r2));
        r7 = amount(get(r6, "60-")) / amount(call(read(clip, "Math"), "abs", get(r6, "60-")));
        if (amount(call(read(clip, "Math"), "abs", get(r6, "60-"))) > amount(r3)) {
          set(r6, "60-", amount(get(r6, "60-")) - amount(call(read(clip, "3Wt"), "9n6", amount(r3) * 2 * amount(r7))));
          t1 = call(read(clip, "3Wt"), "9n6", r7);
          t2 = call(read(clip, "3Wt"), "9n6", amount(r3) * 2);
          call(this, "2cO}2", r6, t2, t1);
        }
      }
    });
    set(r1, "0T*jJ(", function f107() {
      call(this, "4u=dZ");
      set(get(this, "0Y-1"), "((", get(get(this, "0Y-1"), "2["));
      set(get(this, "0Y-1"), ")(", get(get(this, "0Y-1"), "3["));
      set(get(this, "0Y-1"), "[b", 0);
      set(get(this, "0Y-1"), "]b", 0);
      call(get(this, "0Y-1"), "4u=dZ");
    });
    set(r1, " iFR-", null);
    set(r1, "[y69)", function f108() {
      set(this, "-b4QE", get(get(read(clip, "2-F"), "9C5aA"), "7NOd4("));
      call(this, " T2U2", 11);
    });
    set(r1, "*ofgA(", function f109(r2) {
      let r3, r4, r5;
      call(get(read(clip, "44{N"), "(K"), "{DYA7");
      r3 = amount(add(get(r2, "(("), get(get(this, "0Y-1"), "(("))) - amount(add(get(this, "(("), get(get(this, "0Y-1"), "((")));
      r4 = amount(add(get(r2, ")("), get(get(this, "0Y-1"), ")("))) - amount(add(get(this, ")("), get(get(this, "0Y-1"), ")(")));
      r5 = call(read(clip, "Math"), "atan2", r4, r3);
      call(this, ")93A", 11, r5, null);
      call(get(read(clip, "44{N"), "(K"), "-Yov]", false);
      set(this, "-b4QE", null);
      set(get(this, "]Ds8K("), "=w -", 10);
      call(this, "=+)5((");
    });
    set(r1, "-F)74(", function f110(r2) {
      let r3;
      r3 = get(get(this, "[N9Mh"), r2);
      if (get(r3, "(_A(") != null) {
        set(r3, "(_A(", +amount(get(r3, "(_A(")) - 1);
      }
    });
    set(r1, "59-", function f111() {
      let t1, s0, t2, t3, r2;
      set(this, "2Gr]U", true);
      t1 = get(this, "2_Rdc");
      s0 = t1;
      if (t1) {
        s0 = get(this, "(-1u");
      }
      if (s0) {
        set(get(read(clip, "44{N"), "(K"), "]DlZb", callValue(read(clip, "]6=8H("), " A 9", get(read(clip, "44{N"), "(K")));
      }
      t2 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcGhost", get(read(clip, "44{N"), "5;OW;"));
      t3 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
      r2 = create(t3, t2);
      set(r2, "((", get(this, "(("));
      set(r2, ")(", get(this, ")("));
      set(r2, "2VhU6", 50);
      set(r2, "(KpGn", 0 - (0.05 + amount(call(read(clip, "Math"), "random")) * 0.5));
      set(r2, "+{eA+", 0.96);
      call(this, "9T54");
    });
    set(r1, "32", null);
    set(r1, "1]y5E(", null);
    set(r1, "2,YvM", null);
    set(r1, "=sQvY", null);
    set(r1, "2Gr]U", null);
    set(r1, "(AHr", null);
    set(r1, "(-1u", null);
    set(r1, "=c2cC(", null);
    set(r1, "2_Rdc", null);
    set(r1, "68", null);
    set(r1, "+lqBD", function f112(r2) {
      let r3, r4, r5, t1, s0, r6, r7, r8, t2, r9, r10, r11, r12, r13, t3, r14, r15, r16, t4;
      r3 = 0;
      r4 = get(get(read(clip, "44{N"), "(K"), "6UOsE(");
      while (amount(r3) < amount(get(r4, "length"))) {
        turn();
        r5 = get(r4, r3);
        r3 = +amount(r3) + 1;
        t1 = get(r5, "(-1u") != get(this, "(-1u");
        s0 = t1;
        if (t1) {
          t4 = get(r5, "-b4QE") != null;
          s0 = t4;
          if (!t4) {
            s0 = !r2;
          }
        }
        label1: {
          if (s0) {
            r6 = get(r5, "-b4QE");
            if (!r2) {
              r6 = get(get(read(clip, "2-F"), "9C5aA"), "7NOd4(");
            }
            r7 = amount(add(get(this, "(("), get(get(this, "0Y-1"), "(("))) - amount(add(get(r5, "(("), get(get(r5, "0Y-1"), "((")));
            r8 = amount(add(get(this, ")("), get(get(this, "0Y-1"), ")("))) - amount(add(get(r5, ")("), get(get(r5, "0Y-1"), ")(")));
            t2 = amount(call(read(clip, "Math"), "abs", r7)) < amount(r6);
            s0 = t2;
            if (t2) {
              s0 = amount(call(read(clip, "Math"), "abs", r8)) < amount(r6);
            }
            if (s0) {
              r9 = call(read(clip, "Math"), "atan2", r8, r7);
              r10 = call(read(clip, "Math"), "sqrt", amount(r7) * amount(r7) + amount(r8) * amount(r8));
              r11 = call(read(clip, "Math"), "cos", r9);
              r12 = call(read(clip, "Math"), "sin", r9);
              r13 = 0;
              for (;;) {
                turn();
                if (amount(r13) < amount(r6)) {
                  t3 = r13;
                  r13 = +amount(r13) + 1;
                  r14 = t3;
                  r15 = call(read(clip, "3Wt"), "9n6", add(add(get(r5, "(("), get(get(r5, "0Y-1"), "((")), amount(r11) * amount(r14)));
                  r16 = call(read(clip, "3Wt"), "9n6", add(add(get(r5, ")("), get(get(r5, "0Y-1"), ")(")), amount(r12) * amount(r14)));
                  if (call(get(read(clip, "44{N"), "(K"), "77ldJ(", r15, r16)) {
                    if (!(amount(r14) < amount(r10))) {
                      if (r2) {
                        call(r5, " TEDf", r15, r16, r9);
                      }
                      return { "*": r5, "(": r9 };
                    }
                  } else {
                    if (r2) {
                      call(r5, " TEDf", r15, r16, r9);
                    }
                    break label1;
                  }
                } else {
                  break label1;
                }
              }
            }
          }
        }
      }
      return null;
    });
    set(r1, "5o86a", function f113(r2) {
      let r3, r4;
      r3 = null;
      r4 = r2;
      if (r4 == 0) {
        r3 = create(get(read(clip, "2-F"), "[Ygl7"), 0);
        set(r3, "*]Q5}", 50);
        set(r3, ")DsE9(", 40);
        set(r3, "5[IS9(", 50);
        set(r3, "+dfR*", 15);
        set(r3, "(KpGn", 0.3);
        set(r3, "}Yax5", 30);
        set(r3, "]oH", 6);
        set(r3, "}T;p", true);
        set(r3, "39*", [0]);
        set(r3, "1y-)(", true);
      } else if (r4 == 2) {
        r3 = create(get(read(clip, "2-F"), "[Ygl7"), 1);
        set(r3, "*]Q5}", 30);
        set(r3, ")DsE9(", 15);
        set(r3, "5[IS9(", 15);
        set(r3, "}Yax5", 500);
        set(r3, "2VhU6", 2);
        set(r3, "[hE{6", true);
        set(r3, ";Sxys", this);
        set(r3, "39*", [4]);
      } else if (r4 == 3) {
        r3 = create(get(read(clip, "2-F"), "[Ygl7"), 2);
        set(r3, "*]Q5}", 60);
        set(r3, ")DsE9(", 60);
        set(r3, "5[IS9(", 75);
        set(r3, "+dfR*", 15);
        set(r3, "(KpGn", 0.3);
        set(r3, "}T;p", true);
        call(get(get(r3, "-iB="), "smc"), "stop");
        call(get(r3, "-iB="), "stop");
        set(r3, "}Yax5", 20);
        set(r3, "2VhU6", 100);
        set(r3, "{SxlZ", true);
        set(r3, "4mAGJ", true);
        set(r3, "7F3{;(", true);
        set(r3, "-fRSr", false);
        set(r3, "+y2a0(", 0.7);
        call(r3, " -y{=(", 15);
        set(r3, "39*", [6]);
      } else if (r4 == 4) {
        r3 = create(get(read(clip, "2-F"), "[Ygl7"), 3);
        set(r3, "*]Q5}", 75);
        set(r3, ")DsE9(", 75);
        set(r3, "5[IS9(", 80);
        set(r3, "+dfR*", 10);
        set(r3, "(KpGn", 0.3);
        set(r3, "}Yax5", 30);
        set(r3, "]oH", 6);
        set(r3, "}T;p", true);
        set(r3, "39*", [1]);
      } else if (r4 == 7) {
        r3 = create(get(read(clip, "2-F"), "[Ygl7"), 4);
        set(r3, "*]Q5}", 30);
        set(r3, "5[IS9(", 50);
        set(r3, "+dfR*", 0);
        set(r3, "(KpGn", 0.3);
        set(r3, "}Yax5", 30);
        set(r3, " F)p", true);
        set(r3, "]oH", 6);
        set(r3, "39*", [0]);
        call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(r3, "-iB="), 2, 4, 0);
      } else if (r4 == 8) {
        r3 = create(get(read(clip, "2-F"), "[Ygl7"), 5);
        set(r3, "+dfR*", 0);
        set(r3, "*]Q5}", 0);
        set(r3, ")DsE9(", 60);
        set(r3, "5[IS9(", 100);
        set(r3, "(KpGn", 0.3);
        set(r3, "2VhU6", 100);
        set(r3, "{SxlZ", true);
        set(r3, "4mAGJ", true);
        set(r3, "7F3{;(", true);
        set(r3, "-fRSr", false);
        set(r3, "+y2a0(", 0.7);
        call(r3, " -y{=(", 15);
        set(r3, "=c2cC(", true);
        set(r3, "39*", [3]);
        set(r3, "=FOGM", 60);
      } else if (r4 == 11) {
        r3 = create(get(read(clip, "2-F"), "[Ygl7"), 1);
        set(r3, "*]Q5}", 15);
        set(r3, ")DsE9(", 25);
        set(r3, "5[IS9(", 25);
        set(r3, "+dfR*", 2);
        set(r3, "}Yax5", 500);
        set(r3, "}T;p", true);
        set(r3, "2VhU6", 2);
        set(r3, "[hE{6", true);
        set(r3, ";Sxys", this);
        set(r3, "39*", [5]);
      } else {
        return create(get(read(clip, "2-F"), "[Ygl7"), r2);
      }
      return r3;
    });
    set(r1, " XkGG(", function f114() {
      let t1, s0, t2, r2;
      call(get(read(clip, "44{N"), "(K"), "*tj U", this);
      if (get(this, "+R=v-") != null) {
        call(this, "=+)5((");
      }
      set(this, "2_Rdc", false);
      t1 = !get(this, "(-1u");
      s0 = t1;
      if (!t1) {
        t2 = !call(read(clip, "}-VbH"), "+4Z+[");
        s0 = t2;
        if (!t2) {
          s0 = call(read(clip, "}-VbH"), "9UeAW");
        }
      }
      if (s0) {
        return undefined;
      } else {
        r2 = call(get(read(clip, "44{N"), "(K"), "*C6o7", get(read(clip, "[Qk"), "-Y=U"), this);
        if (get(this, "1]y5E(") != null) {
          set(r2, ")FxRv", false);
          if (get(this, "*X9DU") == null) {
            call(this, "-are,");
            return;
          }
        }
      }
    });
    set(r1, "*K8+E", null);
    set(r1, "12D0", function f115(r2, r3, r4) {
      set(this, "((", r2);
      set(this, ")(", r3);
      set(this, ";d3", r4);
    });
    set(r1, "-BH0", function f116(r2) {
      let r3, r4, r5, r6, r7, r8, r9, r10, t1;
      if (r2 == null) {
        r2 = 60;
      }
      r3 = null;
      r4 = null;
      r5 = r2;
      r6 = call(get(read(clip, "44{N"), "(K"), "77ldJ(", get(this, "(("), get(this, ")("));
      r7 = 0;
      while (amount(r7) < 4) {
        turn();
        t1 = r7;
        r7 = +amount(r7) + 1;
        r8 = t1;
        r9 = call(this, "0emC9(", r8, r6, r2);
        if (r9 != null) {
          if (amount(r9) < amount(r5)) {
            r5 = r9;
            r4 = r8;
          }
        }
      }
      if (r6) {
        r5 = +amount(r5) - 1;
      }
      if (r4 != null) {
        r7 = get(get(read(clip, "*r"), "*e["), r4);
        set(this, "((", add(get(this, "(("), amount(get(r7, 0)) * amount(r5)));
        set(this, ")(", add(get(this, ")("), amount(get(r7, 1)) * amount(r5)));
        if (!r6) {
          r4 = call(read(clip, "*r"), ";N93L", add(r4, 2));
        }
        set(this, ";d3", r4);
        set(this, "68", call(this, "}Q)0u"));
        call(this, "4u=dZ");
        r8 = get(get(read(clip, "*r"), "*e["), get(this, ";d3"));
        r9 = add(get(this, "(("), get(r8, 0));
        r10 = add(get(this, ")("), get(r8, 1));
        if (call(get(read(clip, "44{N"), "(K"), "77ldJ(", r9, r10)) {
          call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "groundError[" + toText(r9) + "," + toText(r10) + "] gid:" + toText(get(this, ";d3")), { "fileName": "Cosmo.hx", "lineNumber": 598, "className": "pix.Cosmo", "methodName": "grip" });
          return;
        }
      }
    });
    set(r1, "0Y-1", null);
    set(r1, "8Y-1", function f117(r2) {
      if (get(this, "=c2cC(")) {
        call(this, "15NH1", false);
      }
      call(this, " 5J9-", r2);
    });
    set(r1, "3=", null);
    set(r1, " D3Z,", null);
    set(r1, " 5J9-", function f118(r2) {
      let t1, t2, s0, t3;
      t1 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0, add(get(this, "3="), r2), get(this, " D3Z,"));
      t2 = read(clip, "3Wt");
      set(this, "3=", call(t2, "9n6", t1));
      if (get(this, "3=") == 0) {
        call(this, "59-");
      }
      s0 = amount(r2) < 0;
      if (amount(r2) < 0) {
        t3 = get(get(read(clip, "44{N"), "(K"), "06j}d") == this;
        s0 = t3;
        if (t3) {
          s0 = get(this, "(-1u");
        }
      }
      if (s0) {
        set(get(read(clip, "44{N"), "(K"), "]DlZb", callValue(read(clip, "]6=8H("), " A 9", get(read(clip, "44{N"), "(K")));
        set(this, "1]y5E(", null);
        set(this, "2_Rdc", false);
      }
      call(this, "[9VSV");
    });
    set(r1, "-are,", function f119() {
      set(this, "*X9DU", call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcEscape", get(read(clip, "44{N"), "[V{(6")));
      set(get(this, "*X9DU"), "_y", 10);
      set(get(get(this, "*X9DU"), "smc"), "_xscale", 100);
      set(get(this, "*X9DU"), "_xscale", get(read(clip, "*r"), "=OA"));
    });
    set(r1, ",e}2,", function f120() {
      call(get(read(clip, "44{N"), "(K"), "*tj U", this);
      set(this, "+87bD(", amount(call(read(clip, "Math"), "random")) * 628);
      set(this, " 3fgz", amount(call(read(clip, "Math"), "random")) * 628);
      set(this, "4[yyI(", 3);
      set(this, "(AHr", false);
      set(get(this, "0Y-1"), "2[", 0);
      set(get(this, "0Y-1"), "3[", 0);
      set(this, "{7brF(", 0);
      set(this, "0P", 0.5);
      set(this, "1P", 0.5);
      set(this, ";d3", null);
      call(get(get(read(clip, "44{N"), "(K"), "9P-r"), "push", this);
      call(get(read(clip, "44{N"), "(K"), "-Yov]", false);
    });
    set(r1, "-mi-b", function f121() {
      let r2;
      r2 = get(get(read(clip, "2-F"), "9C5aA"), "=LT1((");
      if (r2 == 0) {
        set(this, "*8oIC", call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcLife", get(read(clip, "44{N"), ";bM(2")));
        call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(this, "*8oIC"), 2, 8, get(get(get(read(clip, "2-F"), "9C5aA"), "1B)SZ"), get(this, " iFR-")));
      } else if (r2 == 1) {
        set(this, "*8oIC", call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcLifeBar", get(read(clip, "44{N"), ";bM(2")));
      }
      call(this, "[9VSV");
      set(get(this, "*8oIC"), "7Z(", 0);
    });
    set(r1, "=zc0b", function f122() {
      let r2, r3, t1, r4, r5, t2, s0, r6;
      if (call(read(clip, "}-VbH"), "+4Z+[")) {
        label1: {
          call(get(read(clip, "44{N"), "(K"), "*L6o7", "Choisissez une action");
          if (get(this, "(L-6") == null) {
            set(this, "(L-6", { " ]55": [], "6g,A": 1, "*": 0 });
            r2 = 0;
            r3 = get(get(this, "[N9Mh"), "length");
            for (;;) {
              turn();
              if (amount(r2) < amount(r3)) {
                t1 = r2;
                r2 = +amount(r2) + 1;
                r4 = t1;
                r5 = get(get(this, "[N9Mh"), r4);
                t2 = get(r5, "(_A(") == 0;
                s0 = t2;
                if (!t2) {
                  s0 = !call(this, ",a_dP", get(r5, "6lA"));
                }
                if (!s0) {
                  r6 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcMenuIcon", get(read(clip, "44{N"), "9LDib"));
                  call(r6, "gotoAndStop", add(call(read(clip, "*r"), "(yjNE(", get(r5, "6lA")), 1));
                  set(r6, "*B", r4);
                  call(get(get(this, "(L-6"), " ]55"), "push", r6);
                  set(r6, "onPress", callValue(function f123(v3, v4_6) {
                    return function f124() {
                      return callValue(v3, v4_6);
                    };
                  }, callValue(read(clip, "]6=8H("), ")G9S_", this), r6));
                  set(r6, "onRollOver", callValue(function f125(v5, v6_6) {
                    return function f126() {
                      return callValue(v5, v6_6);
                    };
                  }, callValue(read(clip, "]6=8H("), "]Odm-", this), r6));
                  set(r6, "onRollOut", callValue(function f127(v7, v8_6) {
                    return function f128() {
                      return callValue(v7, v8_6);
                    };
                  }, callValue(read(clip, "]6=8H("), "=icKK", this), r6));
                  set(r6, "onDragOut", callValue(function f129(v9, v10_6) {
                    return function f130() {
                      return callValue(v9, v10_6);
                    };
                  }, callValue(read(clip, "]6=8H("), "=icKK", this), r6));
                }
              } else {
                break label1;
              }
            }
          }
        }
        set(get(this, "(L-6"), "6g,A", 1);
        call(this, "(GrBX");
        call(this, "4u=dZ");
        call(this, "4u=dZ");
        call(this, "4u=dZ");
      } else {
        return undefined;
      }
    });
    set(r1, "5,l6b", function f131() {
      let t1, t2, t3, t4, r2, t5, r3, r4, r5;
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(this, "-iB="), 2, 4, 0);
      set(this, "32", create(get(read(clip, "9K"), "+7U K"), get(this, "-iB=")));
      t1 = call(get(this, "32"), "*=_p_", "mcHead", 1);
      t2 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
      set(this, "0Y-1", create(t2, t1));
      t3 = add(call(read(clip, "*r"), "8SYk-(", get(this, "6MQB")), 1);
      t4 = get(get(this, "0Y-1"), "-iB=");
      call(t4, "gotoAndStop", t3);
      call(get(get(get(this, "0Y-1"), "-iB="), "smc"), "gotoAndStop", add(get(this, " iFR-"), 1));
      set(get(this, "0Y-1"), "+{eA+", 0.8);
      set(this, "}aB9", []);
      r2 = 0;
      while (amount(r2) < 2) {
        turn();
        t5 = r2;
        r2 = +amount(r2) + 1;
        r3 = t5;
        r4 = call(get(this, "32"), "*=_p_", "mcPod", 1);
        if (r3 == 0) {
          call(get(this, "32"), "}oQA7", r4);
        }
        r5 = add(add(r3, 1), amount(get(this, " iFR-")) * 2);
        call(r4, "gotoAndStop", r5);
        call(get(this, "}aB9"), "push", r4);
      }
    });
    set(r1, "=0{7b", function f132() {
      set(this, "=sQvY", true);
      if (get(this, "+R=v-") != null) {
        call(this, "=+)5((");
      }
    });
    set(r1, " T2U2", function f133(r2) {
      let r0, t1;
      if (get(this, "+R=v-") == null) {
        set(this, "+R=v-", call(get(this, "32"), "*=_p_", "mcWeapon", 0));
        r0 = 0;
        t1 = get(get(this, "+R=v-"), "smc");
        set(get(get(this, "+R=v-"), "smc"), "_xscale", 0);
        set(t1, "_xscale", r0);
        set(get(this, "+R=v-"), "7b", 0);
      }
      call(get(this, "+R=v-"), "gotoAndStop", add(r2, 1));
      call(get(get(this, "+R=v-"), "smc"), "stop");
      set(get(this, "+R=v-"), "+[", 100);
      call(this, ")p5}4(");
    });
    set(r1, ",a_dP", function f134(r2) {
      let r3, r4, r5, r6, r7, r8, s0;
      r3 = r2;
      r4 = get(r3, 1);
      if (r4 === 10) {
        r4 = 0;
        r5 = get(get(read(clip, "44{N"), "(K"), "6UOsE(");
        while (amount(r4) < amount(get(r5, "length"))) {
          turn();
          r6 = get(r5, r4);
          r4 = +amount(r4) + 1;
          r7 = amount(get(r6, "((")) - amount(get(this, "(("));
          r8 = amount(get(r6, ")(")) - amount(get(this, ")("));
          s0 = r6 != this;
          if (r6 != this) {
            s0 = amount(call(read(clip, "Math"), "sqrt", amount(r7) * amount(r7) + amount(r8) * amount(r8))) < amount(get(read(clip, "*r"), "2jxO"));
          }
          if (s0) {
            return false;
          }
        }
        return true;
      } else if (r4 === 19) {
        r4 = call(this, "+lqBD", false);
        return r4 == null;
      } else {
        return true;
      }
    });
    set(r1, "9TL3", function f135(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10, t1, r11, r12, r13, t2, t3, r14, t4, t5;
      r4 = get(get(read(clip, "*r"), "*e["), get(this, ";d3"));
      r5 = call(get(get(read(clip, "44{N"), "(K"), "]bJiA"), "getPixel32", add(get(this, "(("), get(r4, 0)), add(get(this, ")("), get(r4, 1)));
      r6 = add(get(this, "68"), 1.57);
      r7 = amount(call(read(clip, "Math"), "cos", r6)) * 8;
      r8 = amount(call(read(clip, "Math"), "sin", r6)) * 8;
      r9 = call(read(clip, "3Wt"), "9n6", amount(r3) * 0.5);
      if (call(read(clip, "}-VbH"), "9UeAW")) {
        r9 = 0;
      }
      r10 = 0;
      while (amount(r10) < amount(r9)) {
        turn();
        t1 = r10;
        r10 = +amount(r10) + 1;
        r11 = t1;
        r12 = amount(call(read(clip, "Math"), "random")) * 2 - 1;
        r13 = 0.5 + amount(call(read(clip, "Math"), "random")) * amount(r3) * 0.5;
        t2 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "partHeal", get(read(clip, "44{N"), "5;OW;"));
        t3 = get(read(clip, "2-F"), "*DzW");
        r14 = create(t3, t2);
        set(r14, "((", call(read(clip, "3Wt"), "9n6", add(get(this, "(("), amount(r7) * amount(r12))));
        set(r14, ")(", call(read(clip, "3Wt"), "9n6", add(get(this, ")("), amount(r8) * amount(r12))));
        set(r14, "[b", amount(call(read(clip, "Math"), "cos", r2)) * amount(r13));
        set(r14, "]b", amount(call(read(clip, "Math"), "sin", r2)) * amount(r13));
        set(r14, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 15);
        call(r14, "3BjX_", 50 + amount(call(read(clip, "Math"), "random")) * 60);
        set(r14, "(KpGn", 0.05 + amount(call(read(clip, "Math"), "random")) * 0.1);
        t4 = call(read(clip, "3Wt"), "random", get(get(r14, "-iB="), "_totalframes"));
        t5 = get(r14, "-iB=");
        call(t5, "gotoAndPlay", t4);
      }
      call(this, "6Zhl_", get(read(clip, "1V,CZ"), "4{_"));
      set(this, "2_Rdc", true);
      set(this, "[b", amount(call(read(clip, "Math"), "cos", r2)) * amount(r3));
      set(this, "]b", amount(call(read(clip, "Math"), "sin", r2)) * amount(r3));
      set(this, "(AHr", true);
    });
    set(r1, "+87bD(", null);
    set(r1, " 3fgz", null);
    set(r1, "=YEsK(", null);
    set(r1, "4[yyI(", null);
    set(r1, "9T54", function f136() {
      call(get(this, "*X9DU"), "removeMovieClip");
      if (get(this, "8]X}5") == get(read(clip, "1V,CZ"), "4{_")) {
        call(get(get(read(clip, "44{N"), "(K"), "9P-r"), "remove", this);
      }
      call(get(get(read(clip, "44{N"), "(K"), "6UOsE("), "remove", this);
      call(get(this, "{9,B"), "remove", this);
      call(get(this, "*8oIC"), "removeMovieClip");
      callSuperMethod(f136, this, "9T54");
    });
    set(r1, "}t7C}", null);
    set(r1, "]Odm-", function f137(r2) {
      let r3, r4, r5, r0;
      if (amount(get(get(this, "(L-6"), "*")) < 1) {
        return undefined;
      } else {
        r3 = get(r2, "*B");
        r4 = get(get(this, "[N9Mh"), r3);
        r5 = call(read(clip, "*r"), "(yjNE(", get(r4, "6lA"));
        call(get(read(clip, "44{N"), "(K"), "8gn-E(", r5, get(r4, "(_A("));
        r0 = 120;
        set(r2, "_yscale", 120);
        set(r2, "_xscale", r0);
      }
    });
    set(r1, "0D 6", function f138() {
      let r2, r3;
      r2 = get(this, "8]X}5");
      r3 = get(r2, 1);
      if (r3 === 1) {
        call(this, "(iyBn");
      }
      call(this, "-ha}+");
      call(this, ")p5}4(");
      call(this, "(GrBX");
      call(this, ",boF9(");
      call(this, "3]v4n");
      call(this, "7Eq9n");
      call(this, "=ri5L");
    });
    set(r1, "*X9DU", null);
    set(r1, "*8oIC", null);
    set(r1, "]Ds8K(", null);
    set(r1, "+R=v-", null);
    set(r1, "(L-6", null);
    set(r1, "-ha}+", function f139() {
      let r2, r3, r4;
      r2 = amount(get(get(this, "0Y-1"), "2[")) - amount(get(get(this, "0Y-1"), "(("));
      r3 = amount(get(get(this, "0Y-1"), "3[")) - amount(get(get(this, "0Y-1"), ")("));
      set(get(this, "0Y-1"), "[b", add(get(get(this, "0Y-1"), "[b"), amount(r2) * 0.1));
      set(get(this, "0Y-1"), "]b", add(get(get(this, "0Y-1"), "]b"), amount(r3) * 0.1));
      r4 = amount(add(get(this, "68"), 1.57)) / 0.0174;
      if (get(this, "=sQvY")) {
        set(get(get(this, "0Y-1"), "-iB="), "_rotation", add(get(get(get(this, "0Y-1"), "-iB="), "_rotation"), amount(call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r4) - amount(get(get(get(this, "0Y-1"), "-iB="), "_rotation")), 180)) * 0.2));
      }
    });
    set(r1, "3mA", null);
    set(r1, "8A1T3(", function f140(r2, r3, r4) {
      let r5, r6, t1, t2, t3, t4, s0;
      if (r4 == null) {
        r4 = 1;
      }
      r5 = call(this, "5o86a", r2);
      r6 = add(add(get(this, "]oH"), get(r5, "]oH")), 1);
      t1 = add(add(get(this, "(("), get(get(this, "0Y-1"), "((")), amount(call(read(clip, "Math"), "cos", r3)) * amount(r6));
      t2 = read(clip, "3Wt");
      set(r5, "((", call(t2, "9n6", t1));
      t3 = add(add(get(this, ")("), get(get(this, "0Y-1"), ")(")), amount(call(read(clip, "Math"), "sin", r3)) * amount(r6));
      t4 = read(clip, "3Wt");
      set(r5, ")(", call(t4, "9n6", t3));
      s0 = r2 == 3;
      if (r2 == 3) {
        s0 = !call(get(read(clip, "44{N"), "(K"), "77ldJ(", get(r5, "(("), get(r5, ")("));
      }
      if (s0) {
        set(r5, "{SxlZ", false);
        set(r5, "4mAGJ", false);
      }
      call(r5, "5=6-", r3, r4);
      call(r5, "{BxJE(");
      call(r5, "4u=dZ");
      return r5;
    });
    set(r1, "7Y-7", function f141() {
      if (get(this, "(-1u")) {
        call(get(read(clip, "44{N"), "(K"), " A 9");
      } else {
        return undefined;
      }
    });
    set(r1, "09uM1(", function f142(r3, r4) {
      let r5, r6, r7, t1, s0, t2, r8, r9, t3, r10, t4, t5, r11, r12, r13, t6, t7, t8, t9, t10, t11, r14, r15, t12;
      callSuperMethod(f142, this, "09uM1(", r3, r4);
      r5 = call(read(clip, "Math"), "sqrt", amount(get(this, "[b")) * amount(get(this, "[b")) + amount(get(this, "]b")) * amount(get(this, "]b")));
      r6 = call(get(read(clip, "44{N"), "(K"), ",ktcJ(", add(get(this, "(("), r3), add(get(this, ")("), r4));
      r7 = false;
      t1 = amount(r5) < amount(get(this, ";+ {G"));
      s0 = t1;
      if (!t1) {
        t2 = get(this, "(AHr");
        s0 = t2;
        if (!t2) {
          s0 = r6;
          if (!r6) {
            s0 = amount(get(this, "{7brF(")) > amount(get(get(read(clip, "2-F"), "9C5aA"), "7ll[K"));
          }
        }
      }
      label1: {
        if (s0) {
          call(this, "-BH0");
          t6 = call(this, "=ZqB6(");
          s0 = t6;
          if (!t6) {
            s0 = amount(get(this, "{7brF(")) > amount(get(get(read(clip, "2-F"), "9C5aA"), "7ll[K"));
          }
          if (s0) {
            call(this, "6Zhl_", get(read(clip, "1V,CZ"), ")GvR ("));
            set(this, ")9 9", 0);
            call(this, "34A_S");
            t7 = call(read(clip, "Math"), "min", amount(r5) * 3, 12);
            t8 = read(clip, "3Wt");
            r8 = call(t8, "9n6", t7);
            r9 = call(read(clip, "Math"), "min", amount(r5) * 0.5, 3);
            if (call(read(clip, "}-VbH"), "9UeAW")) {
              r8 = 0;
            }
            if (r6) {
              r10 = 0;
              for (;;) {
                turn();
                if (amount(r10) < amount(r8)) {
                  t12 = r10;
                  r10 = +amount(r10) + 1;
                  r11 = t12;
                  r12 = call(this, "0DE(a", get(this, "68"));
                  r13 = add(get(this, "68"), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 1.57);
                  r14 = 0.2 + amount(call(read(clip, "Math"), "random")) * amount(r9);
                  set(r12, "[b", amount(call(read(clip, "Math"), "cos", r13)) * amount(r14));
                  set(r12, "]b", amount(call(read(clip, "Math"), "sin", r13)) * amount(r14));
                  set(r12, "(KpGn", amount(get(r12, "(KpGn")) * 1.2);
                  set(r12, "2VhU6", add(get(r12, "2VhU6"), 3));
                } else {
                  break label1;
                }
              }
            } else {
              r10 = 0;
              r11 = call(read(clip, "3Wt"), "9n6", amount(r8) * 0.5);
              while (amount(r10) < amount(r11)) {
                turn();
                t9 = r10;
                r10 = +amount(r10) + 1;
                r12 = t9;
                t10 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "partSmokeGround", get(read(clip, "44{N"), "5;OW;"));
                t11 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
                r13 = create(t11, t10);
                r14 = add(get(this, "68"), 1.57);
                r15 = (0.2 + amount(call(read(clip, "Math"), "random")) * 1.5) * (amount(call(read(clip, "Math"), "random")) * 2 - 1);
                set(r13, "((", get(this, "(("));
                set(r13, ")(", get(this, ")("));
                set(r13, "[b", amount(call(read(clip, "Math"), "cos", r14)) * amount(r15));
                set(r13, "]b", amount(call(read(clip, "Math"), "sin", r14)) * amount(r15));
                set(r13, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 10);
                set(get(r13, "-iB="), "_rotation", amount(get(this, "68")) / 0.0174);
                set(r13, "849kV", 0);
                call(r13, "3BjX_", 150 - amount(call(read(clip, "Math"), "abs", r15)) * 50);
              }
            }
          } else {
            set(this, ";d3", null);
            r7 = true;
          }
        } else {
          r7 = true;
        }
      }
      if (r7) {
        r8 = 3;
        if (call(read(clip, "}-VbH"), "9UeAW")) {
          r8 = 0;
        }
        r9 = 0;
        while (amount(r9) < amount(r8)) {
          turn();
          t3 = r9;
          r9 = +amount(r9) + 1;
          r10 = t3;
          t4 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "partSmokeGround", get(read(clip, "44{N"), "5;OW;"));
          t5 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
          r11 = create(t5, t4);
          r12 = add(get(this, "68"), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 1.57);
          r13 = (0.2 + amount(call(read(clip, "Math"), "random")) * 1.5) * (amount(call(read(clip, "Math"), "random")) * 2 - 1);
          set(r11, "((", get(this, "(("));
          set(r11, ")(", get(this, ")("));
          set(r11, "[b", amount(call(read(clip, "Math"), "cos", r12)) * amount(r13));
          set(r11, "]b", amount(call(read(clip, "Math"), "sin", r12)) * amount(r13));
          set(r11, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 10);
          set(get(r11, "-iB="), "_rotation", amount(call(read(clip, "Math"), "random")) * 360);
          set(r11, "849kV", 0);
          call(r11, "3BjX_", 100 + amount(call(read(clip, "Math"), "random")) * 50);
          set(r11, "6b", (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 8);
        }
        set(this, "{7brF(", +amount(get(this, "{7brF(")) + 1);
      }
    });
    set(r1, "08M8", function f143() {
      call(get(get(read(clip, "44{N"), "(K"), "6QA"), "08M8", get(this, "-iB="));
      call(this, "[9VSV");
    });
    set(r1, "}aB9", null);
    set(r1, "]oH", null);
    set(r1, ";8{V+(", function f144() {
      call(get(this, "*X9DU"), "removeMovieClip");
      set(this, "*X9DU", null);
    });
    set(r1, "506tn", function f145() {
      set(get(this, "(L-6"), "6g,A", -1);
    });
    set(r1, "=+)5((", function f146(r2) {
      set(get(this, "+R=v-"), "+[", 0);
      if (r2) {
        set(get(this, "+R=v-"), "_xscale", 0);
        set(get(this, "+R=v-"), "_yscale", 0);
      }
      set(this, "=sQvY", true);
    });
    set(r1, "==Uf7", function f147() {
      call(get(get(read(clip, "44{N"), "(K"), "6QA"), "08M8", get(this, "-iB="));
      set(this, "*K8+E", 0);
    });
    set(r1, "6g,A", null);
    set(r1, "}GDiY", function f148(r2) {
      set(this, "2,YvM", r2);
      set(this, "1]y5E(", r2);
    });
    set(r1, "9si_{", function f149(r3, r4) {
      set(this, "((", call(read(clip, "3Wt"), "9n6", r3));
      set(this, ")(", call(read(clip, "3Wt"), "9n6", r4));
      set(this, "0P", amount(r3) - amount(get(this, "((")));
      set(this, "1P", amount(r4) - amount(get(this, ")(")));
      callSuperMethod(f149, this, "4u=dZ");
    });
    set(r1, " TEDf", function f150(r2, r3, r4) {
      if (get(this, "]Ds8K(") == null) {
        set(this, "]Ds8K(", call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcMiniTarget", get(read(clip, "44{N"), "5;OW;")));
        call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(this, "]Ds8K("), 2, 4, 0);
      }
      set(get(this, "]Ds8K("), "=w -", 100);
      set(get(this, "]Ds8K("), "_x", r2);
      set(get(this, "]Ds8K("), "_y", r3);
      call(this, "}J6m", r4);
    });
    set(r1, "15NH1", function f151(r2) {
      set(this, "=c2cC(", r2);
      if (get(this, "=c2cC(")) {
        call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(get(this, "0Y-1"), "-iB="), 10, 1, 8913100, true);
      } else {
        set(get(get(this, "0Y-1"), "-iB="), "filters", []);
      }
    });
    set(r1, "8D5}=(", function f152(r2) {
      set(this, "6g,A", r2);
      set(get(get(this, "0Y-1"), "-iB="), "_xscale", amount(get(this, "6g,A")) * 100);
    });
    set(r1, "6Zhl_", function f153(r2) {
      let r3, r4, r5, r6, t1, r7, r8, r9;
      if (get(this, "8]X}5") == get(read(clip, "1V,CZ"), "4{_")) {
        call(get(get(read(clip, "44{N"), "(K"), "9P-r"), "remove", this);
      }
      set(this, "8]X}5", r2);
      r3 = get(this, "8]X}5");
      r4 = get(r3, 1);
      if (r4 === 0) {
        call(this, ",e}2,");
      } else if (r4 === 1) {
        set(this, "=sQvY", true);
        call(this, "-BH0");
        r4 = 3;
        r5 = 0;
        r6 = get(get(this, "}aB9"), "length");
        while (amount(r5) < amount(r6)) {
          turn();
          t1 = r5;
          r5 = +amount(r5) + 1;
          r7 = t1;
          r8 = call(read(clip, "3Wt"), "9n6", amount(r7) * 2 - 1);
          r9 = get(get(this, "}aB9"), r7);
          set(r9, "((", get(this, "(("));
          set(r9, ")(", get(this, ")("));
          set(r9, ";d3", get(this, ";d3"));
          set(r9, "60-", (0 - amount(r8)) * amount(r4));
          call(this, "2cO}2", r9, r4, r8);
        }
        set(this, "[b", 0);
        set(this, "]b", 0);
      } else if (r4 === 3) {
        if (get(this, "{ *") == null) {
          set(this, "{ *", 0);
        }
        if (get(this, "4V D") == null) {
          set(this, "4V D", 0);
        }
        set(get(this, "0Y-1"), "2[", 0);
        set(get(this, "0Y-1"), "3[", 0);
      }
    });
    set(r1, "8[kz=(", function f154(r2) {
      let r3, r4;
      set(this, "6MQB", r2);
      r3 = get(this, "6MQB");
      r4 = get(r3, 1);
      if (r4 === 0) {
        set(this, " D3Z,", 100);
        set(this, "=YEsK(", 20);
        set(this, ";+ {G", 100);
        set(this, "-HI{4(", 4);
        set(this, "=s}k]", 100);
      } else if (r4 === 2) {
        set(this, " D3Z,", 50);
        set(this, "=YEsK(", 16);
        set(this, ";+ {G", 6);
        set(this, "-HI{4(", 4);
        set(this, "=s}k]", 150);
      } else if (r4 === 1) {
        set(this, " D3Z,", 100);
        set(this, "=YEsK(", 12);
        set(this, ";+ {G", 3);
        set(this, "-HI{4(", 4);
        set(this, "=s}k]", 100);
      } else if (r4 === 3) {
        set(this, " D3Z,", 200);
        set(this, "=YEsK(", 6);
        set(this, ";+ {G", 2);
        set(this, "-HI{4(", 1.2);
        set(this, "=s}k]", 100);
      } else if (r4 === 4) {
        set(this, " D3Z,", 70);
        set(this, "=YEsK(", 10);
        set(this, ";+ {G", 3);
        set(this, "-HI{4(", 1.6);
        set(this, "=s}k]", 100);
      } else if (r4 === 5) {
        set(this, " D3Z,", 100);
        set(this, "=YEsK(", 20);
        set(this, ";+ {G", 10);
        set(this, "-HI{4(", 4);
        set(this, "=s}k]", 50);
      } else if (r4 === 6) {
        set(this, " D3Z,", 50);
        set(this, "=YEsK(", 10);
        set(this, ";+ {G", 3);
        set(this, "-HI{4(", 1.6);
        set(this, "=s}k]", 100);
      }
    });
    set(r1, ";+ {G", null);
    set(r1, ")93A", function f155(r2, r3, r4) {
      let r5, r6, t1, t2, t3, t4, t5;
      set(this, "2_Rdc", true);
      call(this, "}J6m", r3);
      r5 = r2;
      if (r5 == 0) {
        r6 = call(this, "8A1T3(", r2, r3, r4);
        call(this, "}GDiY", 0);
        call(get(read(clip, "44{N"), "(K"), "*tj U", r6);
      } else if (r5 == 1) {
        t1 = get(this, "(-1u");
        t2 = call(this, "}Q)0u");
        t3 = get(this, ")(");
        t4 = get(this, "((");
        t5 = get(read(clip, "44{N"), "(K");
        call(t5, "[v(YM", t4, t3, t2, t1);
      } else if (r5 == 2) {
        r6 = call(this, "8A1T3(", 2, r3);
        call(this, "}GDiY", 120);
      } else if (r5 == 3) {
        r6 = call(this, "8A1T3(", r2, r3, r4);
        call(this, "}GDiY", 80);
        call(get(read(clip, "44{N"), "(K"), "*tj U", r6);
        call(this, "=+)5((", true);
      } else if (r5 == 4) {
        r6 = call(this, "8A1T3(", r2, r3, r4);
        call(this, "}GDiY", 0);
        call(get(read(clip, "44{N"), "(K"), "*tj U", r6);
      } else if (r5 == 6) {
        set(this, "3VPpF", create(read(clip, " qDWo"), this, 0));
        call(this, "}GDiY", 0);
      } else if (r5 == 7) {
        r6 = call(this, "8A1T3(", r2, r3, r4);
        call(this, "}GDiY", 0);
        set(r6, "39*", [2]);
        call(get(read(clip, "44{N"), "(K"), "*tj U", r6);
      } else if (r5 == 8) {
        r6 = call(this, "8A1T3(", r2, r3, r4);
        call(this, "}GDiY", 0);
        call(get(read(clip, "44{N"), "(K"), "*tj U", r6);
        call(this, "=+)5((", true);
      } else if (r5 == 9) {
        set(this, "3VPpF", create(read(clip, " qDWo"), this, 1));
        call(this, "}GDiY", 0);
      } else if (r5 == 10) {
        create(read(clip, "7c{K"), this, r3);
        call(this, "}GDiY", 100);
        call(this, "=+)5((", true);
      } else if (r5 == 11) {
        r6 = call(this, "8A1T3(", 11, r3);
      }
    });
    set(r1, "-b4QE", null);
    set(r1, "2uu+_", function f156() {
      call(this, "-mi-b");
    });
    set(r1, "=s}k]", null);
    set(r1, "8]X}5", null);
    set(r1, "3VPpF", null);
    set(r1, "{9,B", null);
    set(r1, "+DJYd", function f157() {
      set(this, "1]y5E(", null);
      call(this, ";8{V+(");
      call(get(read(clip, "44{N"), "(K"), " A 9");
    });
    set(r1, "2cO}2", function f158(r2, r3, r4) {
      let r5, r6, r7, t1, r8;
      r5 = get(r2, "((");
      r6 = get(r2, ")(");
      r7 = 0;
      while (amount(r7) < amount(r3)) {
        turn();
        t1 = r7;
        r7 = +amount(r7) + 1;
        r8 = t1;
        call(read(clip, "8ko"), "5_BX_", r2, r4);
      }
      r7 = call(this, "}Q)0u", r2);
      set(r2, "+}B(", { "+Y": amount(r5) * 1, ",Y": amount(r6) * 1, "{X": get(r2, "_rotation"), "*5": amount(get(r2, "((")) * 1, "+5": amount(get(r2, ")(")) * 1, "]4": amount(r7) / 0.0174, "*": 0 });
    });
    set(r1, "6MQB", null);
    set(r1, "=icKK", function f159(r2) {
      let r3;
      r3 = get(r2, "*B");
      call(get(read(clip, "44{N"), "(K"), "[)(Nw");
    });
    set(r1, "(yH5D(", function f160() {
      set(get(this, "4(CsC("), "_visible", true);
      call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), ";CYOh", get(this, "-iB="), 0, 0);
      set(this, "*K8+E", null);
    });
    set(r1, "87vE7(", function f161() {
      call(this, ";rOdZ");
    });
    set(r1, ",boF9(", function f162() {
      let t1, s0;
      t1 = amount(get(this, "1]y5E(")) > 0;
      s0 = t1;
      if (t1) {
        s0 = get(this, "*X9DU") != null;
      }
      if (s0) {
        set(this, "1]y5E(", +amount(get(this, "1]y5E(")) - 1);
        set(get(get(this, "*X9DU"), "smc"), "_xscale", amount(get(this, "1]y5E(")) / amount(get(this, "2,YvM")) * 100);
      }
    });
    set(r1, ";rOdZ", function f163() {
      call(this, ",D2");
      if (amount(call(read(clip, "Math"), "abs", get(this, "[b"))) / amount(get(this, "[b")) != get(this, "6g,A")) {
        call(this, "8D5}=(", 0 - amount(get(this, "6g,A")));
      }
      if (amount(get(this, ")(")) > amount(add(get(get(read(clip, "44{N"), "(K"), "7WC+N"), 10))) {
        call(this, "59-");
      }
      call(this, "34A_S");
    });
    set(r1, "3]v4n", function f164() {
      let r2, t1, t2, t3;
      if (get(this, "*K8+E") != null) {
        set(this, "*K8+E", amount(add(get(this, "*K8+E"), 53)) % 628);
        r2 = 20;
        t1 = add(r2, amount(call(read(clip, "Math"), "cos", amount(get(this, "*K8+E")) * 0.01)) * amount(r2));
        t2 = get(this, "-iB=");
        t3 = get(get(read(clip, "9K"), "53kZ-("), "0[Y");
        call(t3, ";CYOh", t2, t1, 16777215);
        set(get(this, "4(CsC("), "_visible", amount(get(this, "*K8+E")) < 500);
      } else {
        return undefined;
      }
    });
    set(r1, "7Eq9n", function f165() {
      let r2, t1, t2, t3, t4, r3;
      set(get(this, "*8oIC"), "_x", add(get(get(this, "-iB="), "_x"), get(get(this, "0Y-1"), "((")));
      set(get(this, "*8oIC"), "_y", add(get(get(this, "-iB="), "_y"), get(get(this, "0Y-1"), ")(")));
      if (get(get(this, "*8oIC"), "7Z(") != get(this, "3=")) {
        r2 = 5;
        t1 = get(this, "*8oIC");
        t2 = get(get(this, "*8oIC"), "7Z(");
        t3 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r2), amount(get(this, "3=")) - amount(get(get(this, "*8oIC"), "7Z(")), r2);
        t4 = read(clip, "3Wt");
        set(t1, "7Z(", add(t2, call(t4, "9n6", t3)));
        r3 = get(get(read(clip, "2-F"), "9C5aA"), "=LT1((");
        if (r3 == 0) {
          set(get(get(this, "*8oIC"), "+Da3+"), "text", call(read(clip, "3Wt"), "+_PpF", get(get(this, "*8oIC"), "7Z(")));
        } else if (r3 == 1) {
          set(get(get(this, "*8oIC"), "+(*"), "_xscale", amount(get(get(this, "*8oIC"), "7Z(")) / amount(get(this, " D3Z,")) * 100);
          if (!(amount(get(this, "3=")) > 30)) {
            call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), ";CYOh", get(get(this, "*8oIC"), "+(*"), 100, 16711680);
          }
        }
      }
      if (amount(get(get(this, "*8oIC"), "2VhU6")) > 0) {
        set(get(this, "*8oIC"), "2VhU6", amount(get(get(this, "*8oIC"), "2VhU6")) - amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
      }
      if (amount(get(get(this, "*8oIC"), "2VhU6")) < 10) {
        set(get(this, "*8oIC"), "_alpha", amount(get(get(this, "*8oIC"), "2VhU6")) * 10);
      }
    });
    set(r1, "(GrBX", function f166() {
      let r2, r3, r4, r5, t1, s0, r6, r7, t2, r8;
      set(get(this, "(L-6"), "*", call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0, add(get(get(this, "(L-6"), "*"), 0.2 * amount(get(get(this, "(L-6"), "6g,A")) * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))), 1));
      r2 = get(get(get(this, "(L-6"), " ]55"), "length");
      r3 = call(read(clip, "Math"), "pow", get(get(this, "(L-6"), "*"), 0.3);
      r4 = 30 * amount(get(get(this, "(L-6"), "*"));
      r5 = 0;
      while (amount(r5) < amount(r2)) {
        turn();
        t2 = r5;
        r5 = +amount(r5) + 1;
        r6 = t2;
        r7 = get(get(get(this, "(L-6"), " ]55"), r6);
        r8 = (amount(r6) / amount(r2) + amount(r3) * 0.5) * 6.28;
        set(r7, "_x", add(add(get(this, "(("), amount(call(read(clip, "Math"), "cos", r8)) * amount(r4)), get(get(this, "0Y-1"), "2[")));
        set(r7, "_y", add(add(get(this, ")("), amount(call(read(clip, "Math"), "sin", r8)) * amount(r4)), get(get(this, "0Y-1"), "3[")));
        set(r7, "_xscale", 50 + amount(get(get(this, "(L-6"), "*")) * 50);
        set(r7, "_yscale", get(r7, "_xscale"));
      }
      t1 = get(get(this, "(L-6"), "6g,A") == -1;
      s0 = t1;
      if (t1) {
        s0 = get(get(this, "(L-6"), "*") == 0;
      }
      if (s0) {
        r5 = 0;
        r6 = get(get(this, "(L-6"), " ]55");
        while (amount(r5) < amount(get(r6, "length"))) {
          turn();
          r7 = get(r6, r5);
          r5 = +amount(r5) + 1;
          call(r7, "removeMovieClip");
        }
        set(this, "(L-6", null);
      }
    });
    set(r1, "=ri5L", function f167() {
      if (get(this, "]Ds8K(") != null) {
        set(get(this, "]Ds8K("), "=w -", +amount(get(get(this, "]Ds8K("), "=w -")) - 1);
        set(get(this, "]Ds8K("), "_xscale", call(read(clip, "Math"), "min", amount(get(get(this, "]Ds8K("), "=w -")) * 10, 100));
        set(get(this, "]Ds8K("), "_yscale", get(get(this, "]Ds8K("), "_xscale"));
        if (get(get(this, "]Ds8K("), "=w -") == 0) {
          call(get(this, "]Ds8K("), "removeMovieClip");
          set(this, "]Ds8K(", null);
        }
      } else {
        return undefined;
      }
    });
    set(r1, "63Oj(", function f168() {
      let r2, r3, r4, r5, r6;
      if (get(this, "3mA") != null) {
        if ((amount(get(this, "((")) - amount(get(this, "3mA"))) * amount(get(this, "6g,A")) > 0) {
          call(this, "8D5}=(", 0 - amount(get(this, "6g,A")));
        }
      }
      set(this, "((", call(read(clip, "3Wt"), "9n6", get(get(get(read(clip, "44{N"), "(K"), "(KA"), "_xmouse")));
      set(this, ")(", call(read(clip, "3Wt"), "9n6", amount(get(get(get(read(clip, "44{N"), "(K"), "(KA"), "_ymouse")) - 10));
      r2 = get(this, "((");
      r3 = get(this, ")(");
      r4 = get(this, ";d3");
      set(this, ";d3", null);
      call(this, "-BH0", 20);
      if (get(this, ";d3") != null) {
        r5 = call(this, "}Q)0u");
        r6 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", add(r5, 1.57), 3.14);
        if (call(this, "=ZqB6(")) {
          call(this, "6Zhl_", get(read(clip, "1V,CZ"), ")GvR ("));
        } else {
          set(this, "((", r2);
          set(this, ")(", r3);
          set(this, ";d3", null);
          call(this, "6Zhl_", get(read(clip, "1V,CZ"), "5)XVG"));
        }
      } else if (r4 != null) {
        call(this, "6Zhl_", get(read(clip, "1V,CZ"), "5)XVG"));
        set(this, "{ *", call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", (amount(r4) - 1) * 1.57, 3.14));
      }
      call(this, "4u=dZ");
      set(this, "3mA", get(this, "(("));
    });
    set(r1, "(iyBn", function f169() {
      let r2, r3, r4, r5, r6, r7, r8;
      r2 = 0;
      r3 = get(this, "}aB9");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        r5 = get(r4, "+}B(");
        if (r5 != null) {
          set(r5, "*", call(read(clip, "Math"), "min", add(get(r5, "*"), 0.26), 1));
          r6 = amount(call(read(clip, "Math"), "sin", amount(get(r5, "*")) * 3.14)) * amount(get(this, "]oH")) * 0.5;
          r7 = amount(call(read(clip, "Math"), "cos", get(this, "68"))) * amount(r6);
          r8 = amount(call(read(clip, "Math"), "sin", get(this, "68"))) * amount(r6);
          set(r4, "_x", add(add(add(0 - amount(get(this, "((")), get(r5, "+Y")), (amount(get(r5, "*5")) - amount(get(r5, "+Y"))) * amount(get(r5, "*"))), r7));
          set(r4, "_y", add(add(add(0 - amount(get(this, ")(")), get(r5, ",Y")), (amount(get(r5, "+5")) - amount(get(r5, ",Y"))) * amount(get(r5, "*"))), r8));
          set(r4, "_rotation", add(get(r5, "{X"), amount(call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(get(r5, "]4")) - amount(get(r5, "{X")), 180)) * amount(get(r5, "*"))));
          if (get(r5, "*") == 1) {
            set(r4, "+}B(", null);
          }
        }
      }
    });
    set(r1, "4u=dZ", function f170() {
      let r3, r4, r5, r6, t1, t2, r7, r8, r9, r10, r11, t3, t4, r12, r13, r14;
      callSuperMethod(f170, this, "4u=dZ");
      r3 = get(this, "8]X}5");
      r4 = get(r3, 1);
      if (r4 === 0) {
        set(get(this, "0Y-1"), "2[", 0);
        set(get(this, "0Y-1"), "3[", 0);
        set(this, "+87bD(", amount(add(add(get(this, "+87bD("), 33), amount(get(this, "4[yyI(")) * 2)) % 628);
        set(this, " 3fgz", amount(add(get(this, "+87bD("), 23)) % 628);
        r4 = amount(get(this, "]b")) * 6 * amount(get(this, "6g,A"));
        set(get(get(this, "0Y-1"), "-iB="), "_rotation", add(get(get(get(this, "0Y-1"), "-iB="), "_rotation"), amount(call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r4) - amount(get(get(get(this, "0Y-1"), "-iB="), "_rotation")), 180)) * 0.5));
        set(get(get(this, "0Y-1"), "-iB="), "_rotation", call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", -45, get(get(get(this, "0Y-1"), "-iB="), "_rotation"), 45));
        r5 = -1;
        t3 = call(read(clip, "Math"), "abs", amount(get(this, "]b")) * 0.1);
        t4 = get(get(read(clip, "9K"), "53kZ-("), "73m");
        r6 = add(call(t4, "2K", 0.2, t3, 0.7), amount(call(read(clip, "Math"), "cos", amount(get(this, " 3fgz")) * 0.01)) * 0.1);
        set(this, "4[yyI(", amount(get(this, "4[yyI(")) * 0.95);
        r7 = 10 + amount(call(read(clip, "Math"), "cos", amount(get(this, "+87bD(")) * 0.01)) * amount(get(this, "4[yyI("));
        r8 = 0;
        r9 = get(this, "}aB9");
        while (amount(r8) < amount(get(r9, "length"))) {
          turn();
          r10 = get(r9, r8);
          r8 = +amount(r8) + 1;
          r11 = call(read(clip, "Math"), "atan2", add(add(get(this, "]b"), 6), r5), get(this, "[b"));
          r12 = add(r11, amount(r5) * amount(r6));
          r13 = amount(call(read(clip, "Math"), "cos", r12)) * amount(r7);
          r14 = amount(call(read(clip, "Math"), "sin", r12)) * amount(r7);
          set(r10, "_x", add(get(r10, "_x"), (amount(r13) - amount(get(r10, "_x"))) * 0.5));
          set(r10, "_y", add(get(r10, "_y"), (amount(r14) - amount(get(r10, "_y"))) * 0.5));
          set(r10, "_rotation", amount(r12) / 0.0174 + 180);
          r5 = add(r5, 2);
        }
      } else if (r4 === 1) {
        r4 = add(get(this, "]oH"), 2);
        r5 = amount(call(read(clip, "Math"), "cos", get(this, "68"))) * amount(r4);
        r6 = amount(call(read(clip, "Math"), "sin", get(this, "68"))) * amount(r4);
        set(get(this, "0Y-1"), "2[", r5);
        set(get(this, "0Y-1"), "3[", r6);
      } else if (r4 === 3) {
        set(get(get(this, "0Y-1"), "-iB="), "_rotation", amount(get(get(get(this, "0Y-1"), "-iB="), "_rotation")) * 0.7);
        if (get(this, "3mA") != null) {
          set(this, "4V D", add(get(this, "4V D"), (amount(get(this, "3mA")) - amount(get(this, "(("))) * 0.01));
        }
        r4 = amount(call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", 0 - amount(get(this, "{ *")), 3.14)) * 0.2;
        set(this, "4V D", add(get(this, "4V D"), r4));
        set(this, "4V D", amount(get(this, "4V D")) * 0.9);
        set(this, "{ *", call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", add(get(this, "{ *"), get(this, "4V D")), 3.14));
        r5 = -1;
        r6 = add(get(this, "]oH"), 3);
        t1 = call(read(clip, "Math"), "abs", get(this, "4V D"));
        t2 = get(get(read(clip, "9K"), "53kZ-("), "73m");
        r7 = call(t2, "2K", 0.2, t1, 0.8);
        r8 = 0;
        r9 = get(this, "}aB9");
        while (amount(r8) < amount(get(r9, "length"))) {
          turn();
          r10 = get(r9, r8);
          r8 = +amount(r8) + 1;
          r11 = add(add(1.57, get(this, "{ *")), amount(r5) * amount(r7));
          set(r10, "_x", amount(call(read(clip, "Math"), "cos", r11)) * amount(r6));
          set(r10, "_y", amount(call(read(clip, "Math"), "sin", r11)) * amount(r6));
          set(r10, "_rotation", amount(r11) / 0.0174 + 180);
          r5 = add(r5, 2);
        }
      }
    });
    set(r1, ")p5}4(", function f171() {
      let r2, t1, s0;
      if (get(this, "+R=v-") != null) {
        set(get(this, "+R=v-"), "_x", get(get(this, "0Y-1"), "(("));
        set(get(this, "+R=v-"), "_y", get(get(this, "0Y-1"), ")("));
        set(get(this, "+R=v-"), "_xscale", get(get(get(this, "0Y-1"), "-iB="), "_xscale"));
        set(get(this, "+R=v-"), "_rotation", add(get(get(this, "+R=v-"), "_rotation"), amount(call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(get(get(get(this, "0Y-1"), "-iB="), "_rotation")) - amount(get(get(this, "+R=v-"), "_rotation")), 180)) * 0.5));
        r2 = amount(get(get(this, "+R=v-"), "+[")) - amount(get(get(get(this, "+R=v-"), "smc"), "_xscale"));
        set(get(this, "+R=v-"), "7b", add(get(get(this, "+R=v-"), "7b"), amount(r2) * 0.2));
        set(get(this, "+R=v-"), "7b", amount(get(get(this, "+R=v-"), "7b")) * 0.7);
        set(get(get(this, "+R=v-"), "smc"), "_xscale", add(get(get(get(this, "+R=v-"), "smc"), "_xscale"), get(get(this, "+R=v-"), "7b")));
        set(get(get(this, "+R=v-"), "smc"), "_yscale", get(get(get(this, "+R=v-"), "smc"), "_xscale"));
        t1 = !(amount(get(get(get(this, "+R=v-"), "smc"), "_xscale")) > 1);
        s0 = t1;
        if (t1) {
          s0 = get(get(this, "+R=v-"), "+[") == 0;
        }
        if (s0) {
          call(get(this, "+R=v-"), "removeMovieClip");
          set(this, "+R=v-", null);
        }
        if (amount(add(call(read(clip, "Math"), "abs", get(get(this, "+R=v-"), "7b")), call(read(clip, "Math"), "abs", r2))) < 1) {
          if (get(get(this, "+R=v-"), "+[") == 0) {
            call(get(this, "+R=v-"), "removeMovieClip");
            set(this, "+R=v-", null);
            return;
          }
        }
      } else {
        return undefined;
      }
    });
    set(r1, ")G9S_", function f172(r2) {
      let r3, r4;
      if (amount(get(get(this, "(L-6"), "*")) < 1) {
        return undefined;
      } else {
        r3 = get(r2, "*B");
        set(get(read(clip, "44{N"), "(K"), "2f,*U", false);
        r4 = get(get(get(this, "[N9Mh"), r3), "6lA");
        call(get(read(clip, "44{N"), "(K"), "*C6o7", r4, this);
        call(this, "506tn");
        set(this, "}t7C}", r3);
      }
    });
    set(r1, "4V D", null);
    set(r1, "[9VSV", function f173() {
      set(get(this, "*8oIC"), "_alpha", 100);
      set(get(this, "*8oIC"), "2VhU6", 60);
    });
    set(r1, "+A}D", function f174(r2) {
      let r3, r4, r5, r6, r7;
      if (get(this, "8]X}5") == get(read(clip, "1V,CZ"), ")GvR (")) {
        call(this, "8D5}=(", r2);
        r3 = get(this, "((");
        r4 = get(this, ")(");
        call(this, "2GXX1(", r2);
        r5 = 0;
        r6 = get(this, "}aB9");
        while (amount(r5) < amount(get(r6, "length"))) {
          turn();
          r7 = get(r6, r5);
          r5 = +amount(r5) + 1;
          set(r7, "_x", add(get(r7, "_x"), amount(r3) - amount(get(this, "(("))));
          set(r7, "_y", add(get(r7, "_y"), amount(r4) - amount(get(this, ")("))));
        }
        set(this, "68", call(this, "}Q)0u"));
        call(this, ";,48t", r2);
        r5 = get(get(read(clip, "*r"), "*e["), get(this, ";d3"));
        r6 = get(get(read(clip, "*r"), "*e["), amount(add(get(this, ";d3"), 1)) % 4);
        if (call(get(read(clip, "44{N"), "(K"), ",ktcJ(", add(get(this, "(("), get(r5, 0)), add(get(this, ")("), get(r5, 1)))) {
          r7 = call(this, "0DE(a", get(this, "68"));
          call(r7, "4u=dZ");
        }
      } else {
        return undefined;
      }
    });
    r0 = function f175(r3, r4, r5) {
      set(this, "6MQB", r4);
      set(this, ")tP_I(", r5);
      callSuper(f175, this, r3);
      set(this, "=kIA", 0);
      set(this, "]{1n", false);
    };
    set(get(read(clip, "6lA"), "1)"), "[Ygl7", r0);
    set(r0, "__name__", ["6lA", "1)", "[Ygl7"]);
    set(r0, "__super__", get(read(clip, "6lA"), "0Uv4{"));
    extend(r0, get(read(clip, "6lA"), "0Uv4{"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "9O*r", null);
    set(r1, ")tP_I(", null);
    set(r1, "]{1n", null);
    set(r1, "}-B2", function f176() {
      let t1, t2;
      set(get(read(clip, "44{N"), "(K"), "0MP3_", true);
      set(get(read(clip, "44{N"), "(K"), "=pSw=", 1);
      set(this, "6iyw=", call(get(get(this, "+h29)"), "32"), "*=_p_", "mcArrow", 0));
      call(get(this, "6iyw="), "gotoAndStop", 5);
      t1 = call(read(clip, "[Zk"), "2wtph", get(this, "6MQB"));
      t2 = read(clip, "}-VbH");
      call(t2, "] r3c", t1);
      if (get(this, ")tP_I(")) {
        call(get(read(clip, "44{N"), "(K"), "*L6o7", "Cliquez pour tirer");
      } else {
        call(get(read(clip, "44{N"), "(K"), "*L6o7", "Laissez le bouton appuyé pour charger");
      }
    });
    set(r1, "(d(qO", function f177() {
      set(this, ")FxRv", false);
      set(this, "=kIA", 1);
      set(this, "+h9w3", 0);
      set(this, "{ wxJ", call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcPower", get(read(clip, "44{N"), "[V{(6")));
      set(get(this, "{ wxJ"), "_y", 10);
      set(get(get(this, "{ wxJ"), "smc"), "_xscale", 0);
      set(get(this, "{ wxJ"), "_xscale", get(read(clip, "*r"), "=OA"));
      call(get(read(clip, "44{N"), "(K"), "*L6o7", "Relâchez le bouton pour tirer");
    });
    set(r1, "[lg6b", function f178() {
      call(this, "(d(qO");
    });
    set(r1, "6iyw=", null);
    set(r1, "{ wxJ", null);
    set(r1, "+h9w3", null);
    set(r1, "0ENPA", function f179() {
      set(get(read(clip, "44{N"), "(K"), "0MP3_", false);
      call(get(this, "6iyw="), "removeMovieClip");
      if (!get(this, "]{1n")) {
        call(read(clip, "}-VbH"), "] r3c", get(read(clip, "[Zk"), "]c]II"));
      }
    });
    set(r1, ")93A", function f180() {
      let t1, t2;
      set(get(read(clip, "44{N"), "(K"), "2f,*U", false);
      t1 = call(read(clip, "[Zk"), "5-p,9", get(this, "6MQB"), get(get(this, "+h29)"), "}t7C}"), get(this, "9O*r"), get(this, "+h9w3"));
      t2 = read(clip, "}-VbH");
      call(t2, ",XIj,", t1);
      set(this, "]{1n", true);
      call(get(read(clip, "44{N"), "(K"), "*L6o7", "");
      call(this, "9T54");
    });
    set(r1, "=kIA", null);
    set(r1, "6MQB", null);
    set(r1, "87vE7(", function f181() {
      let r3, r4, r5, r6, r7, t1, s0, t2;
      callSuperMethod(f181, this, "87vE7(");
      if (get(this, "23)u")) {
        return undefined;
      } else {
        r3 = get(this, "=kIA");
        if (r3 == 0) {
          r4 = call(this, " Ab=o");
          set(this, "9O*r", call(read(clip, "Math"), "atan2", get(r4, ")("), get(r4, "((")));
          r5 = call(read(clip, "Math"), "cos", get(this, "9O*r"));
          r6 = call(read(clip, "Math"), "sin", get(this, "9O*r"));
          r7 = 32;
          set(get(this, "6iyw="), "_x", add(get(get(get(this, "+h29)"), "0Y-1"), "(("), amount(r5) * amount(r7)));
          set(get(this, "6iyw="), "_y", add(get(get(get(this, "+h29)"), "0Y-1"), ")("), amount(r6) * amount(r7)));
          call(get(this, "+h29)"), "}J6m", get(this, "9O*r"));
          t1 = get(get(read(clip, "44{N"), "(K"), "2f,*U");
          s0 = t1;
          if (t1) {
            t2 = !get(get(read(clip, "44{N"), "(K"), "[oNZ+(");
            s0 = t2;
            if (t2) {
              s0 = call(read(clip, "}-VbH"), "4mok0");
            }
          }
          if (s0) {
            if (get(this, ")tP_I(")) {
              call(this, ")93A");
            } else {
              call(this, "[lg6b");
            }
          }
        } else if (r3 == 1) {
          call(this, "(c(aZ");
        }
      }
    });
    set(r1, "(c(aZ", function f182() {
      set(this, "+h9w3", call(read(clip, "Math"), "min", add(get(this, "+h9w3"), 0.02 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))), 1));
      set(get(get(this, "{ wxJ"), "smc"), "_xscale", amount(get(this, "+h9w3")) * 100);
      if (!get(get(read(clip, "44{N"), "(K"), "2f,*U")) {
        call(get(this, "{ wxJ"), "removeMovieClip");
        call(this, ")93A");
      }
    });
    r0 = function f183() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "73m", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "73m"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "2K", function f184(r2, r3, r4) {
      let t1, t2;
      t1 = call(read(clip, "Math"), "max", r2, r3);
      t2 = read(clip, "Math");
      return call(t2, "min", t1, r4);
    });
    set(r0, ")GiA", function f185(r2, r3) {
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
    set(r0, "0Yj1", function f186(r2, r3) {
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
    set(r0, "=7I", function f187(r2, r3) {
      let t1, t2, t3, t4;
      t1 = call(read(clip, "Math"), "random");
      t2 = read(clip, "Math");
      t3 = amount(call(t2, "pow", t1, r3)) * amount(r2);
      t4 = read(clip, "3Wt");
      return call(t4, "9n6", t3);
    });
    r0 = function f188() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "75+O", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "75+O"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "}1A{_", function f189(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "sqrt", amount(r4) * amount(r4) + amount(r5) * amount(r5));
    });
    set(r0, ")153L", function f190(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "atan2", r5, r4);
    });
    set(r0, "=0rPi", function f191(r2, r3) {
      let r4, r5, r6, r7, r8, r9, s0, t1;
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
          t1 = r5;
          r5 = +amount(r5) + 1;
          if (amount(t1) > 20) {
            call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "GET PARENT COORD ERROR", { "fileName": "Lib.hx", "lineNumber": 73, "className": "mt.bumdum.Geom", "methodName": "getParentCoord" });
            break;
          }
        }
      }
      return null;
    });
    r0 = function f192() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "0[Y", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "0[Y"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "{SXC{", function f193(r2) {
      return { "=": r2 >> 16, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "4bfMH(", function f194(r2) {
      return get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, "2ya 0(", function f195(r2) {
      return { "(": r2 >>> 24, "=": r2 >> 16 & 255, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "{mMU7(", function f196(r2) {
      return get(r2, "(") << 24 | get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, ";CYOh", function f197(r2, r3, r4, r5) {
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
    set(r0, "(H5 S", function f198(r2, r3, r4) {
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
    set(r0, "+Dqv=(", function f199(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r7);
    });
    set(r0, "}*Hki", function f200(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))), "(": call(read(clip, "3Wt"), "9n6", amount(get(r5, "(")) * amount(r4) + amount(get(r6, "(")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r7);
    });
    set(r0, "82z7S", function f201(r2) {
      let r3, r4, r5, r6, t1, r7, r8, r9, t2, t3;
      if (r2 == null) {
        r2 = call(read(clip, "Math"), "random");
      }
      r3 = 3;
      r4 = [0, 0, 0];
      r5 = 1 / amount(r3) * 2;
      r6 = 0;
      while (amount(r6) < amount(r3)) {
        turn();
        t1 = r6;
        r6 = +amount(r6) + 1;
        r7 = t1;
        r8 = add(r5, amount(r7) * 2 * amount(r5));
        r9 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r8) - amount(r2), 0.5);
        t2 = 1.5 - amount(call(read(clip, "Math"), "abs", r9)) * 3;
        t3 = read(clip, "Math");
        set(r4, r7, call(t3, "min", t2, 1));
      }
      return { "=": call(read(clip, "3Wt"), "9n6", amount(get(r4, 0)) * 255), "0": call(read(clip, "3Wt"), "9n6", amount(get(r4, 1)) * 255), ")": call(read(clip, "3Wt"), "9n6", amount(get(r4, 2)) * 255) };
    });
    set(r0, ",JBe0", function f202(r2, r3) {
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
    r0 = function f203() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "(Xt", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "(Xt"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(B+[0", function f204(r2, r3, r4) {
      return call(call(r2, "split", r3), "join", r4);
    });
    r0 = function f205() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "+43N", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "+43N"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "1U;0", function f206(r2, r3, r4, r5, r6) {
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
    set(r0, "-A=)", function f207(r2, r3, r4) {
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
    set(r0, "=4H0", function f208(r2, r3, r4, r5, r6) {
      let r7, r8, r9, r10, t1, r11;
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
        t1 = r9;
        r9 = +amount(r9) + 1;
        r11 = t1;
        set(r8, r11, amount(get(r7, r11)) * (1 - amount(r3)) + amount(get(r6, r11)) * amount(r3));
      }
      r9 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "ColorMatrixFilter"));
      set(r9, "matrix", r8);
      r10 = get(r2, "filters");
      call(r10, "push", r9);
      set(r2, "filters", r10);
    });
    r0 = function f209(r2, r3, r4, r5) {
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
    set(r1, "*QP3L", function f210(r2) {
      return { "((": amount(get(this, "+Y")) * (1 - amount(r2)) + amount(get(this, "*5")) * amount(r2), ")(": amount(get(this, ",Y")) * (1 - amount(r2)) + amount(get(this, "+5")) * amount(r2) };
    });
    set(r1, "+Y", null);
    set(r1, ",Y", null);
    r0 = function f211(r2) {
      let r3, t1, r4;
      if (r2 == null) {
        r2 = 0;
      }
      set(this, "9U6", 0);
      set(this, ")J}C", create(read(clip, "Array")));
      r3 = 0;
      while (amount(r3) < 55) {
        turn();
        t1 = r3;
        r3 = +amount(r3) + 1;
        r4 = t1;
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
    set(r1, "9n6", function f212() {
      let r2;
      set(this, "9U6", amount(add(get(this, "9U6"), 1)) % 55);
      r2 = add(get(get(this, ")J}C"), amount(add(get(this, "9U6"), 24)) % 55), get(this, "9U6")) & 1073741823;
      set(get(this, ")J}C"), get(this, "9U6"), r2);
      return r2;
    });
    set(r1, "*s};", function f213() {
      return amount(call(this, "9n6")) / 1073741824;
    });
    set(r1, "random", function f214(r2) {
      return amount(call(this, "9n6")) % amount(r2);
    });
    set(r1, ")J}C", null);
    r0 = function f215(r3) {
      callSuper(f215, this, r3);
      call(r3, "==Uf7");
      call(get(read(clip, "44{N"), "(K"), "*L6o7", "Approchez le curseur de votre cosmo");
    };
    set(read(clip, "6lA"), "22[ML", r0);
    set(r0, "__name__", ["6lA", "22[ML"]);
    set(r0, "__super__", get(read(clip, "6lA"), "0Uv4{"));
    extend(r0, get(read(clip, "6lA"), "0Uv4{"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "87vE7(", function f216() {
      callSuperMethod(f216, this, "87vE7(");
    });
    r0 = function f217(r2) {
      set(this, "-iB=", r2);
      set(read(clip, "44{N"), "(K", this);
      set(this, "32", create(get(read(clip, "9K"), "+7U K"), get(this, "-iB=")));
      call(get(this, "32"), "*=_p_", "mcBgBg", get(read(clip, "44{N"), "4MvcB"));
      set(this, ";+", call(get(this, "32"), "*=_p_", "mcBg", get(read(clip, "44{N"), "4MvcB")));
      set(get(this, ";+"), "cacheAsBitmap", true);
      set(this, "8+CR4", false);
      set(this, "0N*", get(read(clip, "*r"), "*OA"));
      set(this, "9P-r", []);
      set(this, "}D4i3", []);
      set(this, "8{B6", []);
      set(this, ")Mm}a", true);
      set(get(read(clip, "44{N"), "(K"), "[oNZ+(", false);
      call(this, "{pfzJ");
      call(read(clip, "}-VbH"), "5nwDR", false);
      call(this, "()Gin");
      call(this, "9t1r1");
    };
    write(clip, "44{N", r0);
    set(r0, "__name__", ["44{N"]);
    set(r0, "__interfaces__", [read(clip, "7Pm20(")]);
    implement(r0, read(clip, "7Pm20("));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(K", null);
    set(r1, "]a6lX", function f218() {
      let r2, r3, r4;
      r2 = 0;
      r3 = get(this, "0ACp1");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        set(r4, ",p]X)", true);
      }
    });
    set(r1, "[v(YM", function f219(r2, r3, r4, r5) {
      let r6;
      if (get(this, "0ACp1") == null) {
        set(this, "0ACp1", []);
      }
      r6 = call(get(this, "4{;"), "*=_p_", "mcMine", get(read(clip, "44{N"), "]6Ya8"));
      set(r6, "_x", r2);
      set(r6, "_y", r3);
      set(r6, "_rotation", amount(r4) / 0.0174);
      set(r6, "_visible", r5);
      set(r6, ",p]X)", false);
      call(get(this, "0ACp1"), "push", r6);
    });
    set(r1, "8PwKM", function f220(r2) {
      let r3, r4;
      r3 = get(get(this, "+rC_;"), get(r2, " iFR-"));
      r4 = call(get(r3, "32"), "*=_p_", "mcZoneRound", 0);
      set(r4, "_x", get(r2, "(("));
      set(r4, "_y", get(r2, ")("));
      set(r4, "_xscale", amount(get(r2, "=s}k]")) * 2);
      set(r4, "_yscale", get(r4, "_xscale"));
      call(r4, "gotoAndStop", add(get(r2, " iFR-"), 1));
    });
    set(r1, "9P-r", null);
    set(r1, ";+", null);
    set(r1, "0N*", null);
    set(r1, ";=X9H", null);
    set(r1, "+M -)", null);
    set(r1, " XU0H", function f221(r2, r3) {
      let r4, r5, r6;
      label1: {
        r4 = call(this, "*GU;C(", r2, r3);
        if (amount(get(r4, "length")) > 0) {
          r5 = 0;
          for (;;) {
            turn();
            if (amount(r5) < amount(get(r4, "length"))) {
              r6 = get(r4, r5);
              r5 = +amount(r5) + 1;
              call(this, "9=qwd", r6);
            } else {
              break label1;
            }
          }
        }
      }
      return amount(get(r4, "length")) > 0;
    });
    set(r1, "994N=(", function f222() {
      let t1, s0, t2, t3;
      t1 = get(get(this, "2cCh;("), "length") == 0;
      s0 = t1;
      if (t1) {
        s0 = amount(get(get(this, "=7c+G"), "length")) > 0;
      }
      if (s0) {
        call(read(clip, "}-VbH"), "4[K{k", true);
      }
      t2 = amount(get(get(this, "2cCh;("), "length")) > 0;
      s0 = t2;
      if (t2) {
        s0 = get(get(this, "=7c+G"), "length") == 0;
      }
      if (s0) {
        call(read(clip, "}-VbH"), "4[K{k", false);
      }
      t3 = get(get(this, "2cCh;("), "length") == 0;
      s0 = t3;
      if (t3) {
        s0 = get(get(this, "=7c+G"), "length") == 0;
      }
      if (s0) {
        call(read(clip, "}-VbH"), "4[K{k", null);
      }
    });
    set(r1, " iFR-", null);
    set(r1, "6UOsE(", null);
    set(r1, "06j}d", null);
    set(r1, "(5 +E(", function f223() {
      let r2, r3, r4;
      set(this, "2f,*U", false);
      set(this, "-O5AL", amount(add(get(this, "-O5AL"), 1)) % amount(get(get(read(clip, "*r"), "(o+od"), "length")));
      call(get(this, "[y=P)"), "removeMovieClip");
      call(this, "=C{N,");
      r2 = 0;
      r3 = get(this, "6UOsE(");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        call(r4, "*xMf7(", add(get(r4, " iFR-"), 1));
      }
    });
    set(r1, "--Ygw", null);
    set(r1, "32", null);
    set(r1, "1h,sZ", null);
    set(r1, "]DlZb", null);
    set(r1, "9=qwd", function f224(r2) {
      let r3;
      call(get(this, "0ACp1"), "remove", r2);
      r3 = call(this, "6sid1", get(r2, "_x"), get(r2, "_y"), 40, get(read(clip, "*r"), "1Ju-2"), amount(get(read(clip, "*r"), "1Ju-2")) * 0.5, 10);
      call(this, "7wWVC(", get(r2, "_x"), get(r2, "_y"), get(read(clip, "*r"), "1Ju-2"));
      call(this, "-Yov]", false);
      call(r2, "removeMovieClip");
    });
    set(r1, "2f,*U", null);
    set(r1, "*vYBP", null);
    set(r1, "8+CR4", null);
    set(r1, "8)yt", null);
    set(r1, "0MP3_", null);
    set(r1, ")Mm}a", null);
    set(r1, "[oNZ+(", null);
    set(r1, ",vZ9+", null);
    set(r1, "7ASSP", function f225(r2) {
      let r3, r4, r5, t1, r6, t2, t3, r7, t4, t5;
      if (call(read(clip, "}-VbH"), "9UeAW")) {
        return undefined;
      } else {
        r3 = 32;
        r4 = 10;
        r5 = 0;
        while (amount(r5) < amount(r3)) {
          turn();
          t1 = r5;
          r5 = +amount(r5) + 1;
          r6 = t1;
          t2 = call(get(this, "6QA"), "*=_p_", "partHeal", get(read(clip, "44{N"), "5;OW;"));
          t3 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
          r7 = create(t3, t2);
          set(r7, "((", add(get(r2, "(("), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r4)));
          set(r7, ")(", add(get(r2, ")("), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r4)));
          set(r7, "(KpGn", 0 - (0.1 + amount(call(read(clip, "Math"), "random")) * 0.1));
          t4 = add(call(read(clip, "3Wt"), "random", get(get(r7, "-iB="), "_totalframes")), 1);
          t5 = get(r7, "-iB=");
          call(t5, "gotoAndPlay", t4);
          set(r7, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 10);
        }
      }
    });
    set(r1, "5Aucj", function f226(r2, r3, r4, r5) {
      let r6, r0;
      if (call(read(clip, "}-VbH"), "9UeAW")) {
        return undefined;
      } else {
        if (r5 == null) {
          r5 = "mcSphereBlink";
        }
        r6 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", r5, get(read(clip, "44{N"), "5;OW;"));
        set(r6, "_x", r2);
        set(r6, "_y", r3);
        r0 = r4;
        set(r6, "_yscale", r0);
        set(r6, "_xscale", r0);
        call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", r6, 8, 2, 65535);
      }
    });
    set(r1, ";-A{_", function f227(r2, r3, r4) {
      let r5, t1, t2, t3, t4, t5, t6, t7, t8, t9, t10;
      if (r4 == null) {
        r4 = 3;
      }
      r5 = null;
      if (amount(call(read(clip, "3Wt"), "random", 3)) % amount(r4) == 0) {
        t6 = call(get(this, "6QA"), "*=_p_", "partDirt", get(read(clip, "44{N"), "5;OW;"));
        t7 = get(read(clip, "2-F"), "*DzW");
        r5 = create(t7, t6);
        set(r5, "((", r2);
        set(r5, ")(", r3);
        set(r5, "2VhU6", 50 + amount(call(read(clip, "Math"), "random")) * 20);
        set(r5, "(KpGn", 0.2 + amount(call(read(clip, "Math"), "random")) * 0.2);
        call(r5, "3BjX_", 50 + amount(get(r5, "(KpGn")) * 100);
        set(r5, "+y2a0(", 0.6);
        t8 = call(get(this, "]bJiA"), "getPixel32", r2, r3);
        t9 = get(r5, "-iB=");
        t10 = get(get(read(clip, "9K"), "53kZ-("), "0[Y");
        call(t10, "(H5 S", t9, t8);
        call(r5, "4u=dZ");
      } else {
        t1 = call(get(this, "6QA"), "*=_p_", "partDirt", get(read(clip, "44{N"), "5;OW;"));
        t2 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
        r5 = create(t2, t1);
        set(r5, "((", r2);
        set(r5, ")(", r3);
        set(r5, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 10);
        set(r5, "(KpGn", 0.2 + amount(call(read(clip, "Math"), "random")) * 0.2);
        call(r5, "3BjX_", 50 + amount(get(r5, "(KpGn")) * 100);
        set(r5, "849kV", 0);
        t3 = call(get(this, "]bJiA"), "getPixel32", r2, r3);
        t4 = get(r5, "-iB=");
        t5 = get(get(read(clip, "9K"), "53kZ-("), "0[Y");
        call(t5, "(H5 S", t4, t3);
        call(r5, "4u=dZ");
      }
      return r5;
    });
    set(r1, "*GU;C(", function f228(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10;
      r4 = [];
      r5 = 0;
      r6 = get(this, "0ACp1");
      while (amount(r5) < amount(get(r6, "length"))) {
        turn();
        r7 = get(r6, r5);
        r5 = +amount(r5) + 1;
        if (get(r7, ",p]X)")) {
          r8 = amount(r2) - amount(get(r7, "_x"));
          r9 = amount(r3) - amount(get(r7, "_y"));
          r10 = call(read(clip, "Math"), "sqrt", amount(r8) * amount(r8) + amount(r9) * amount(r9));
          if (amount(r10) < amount(get(read(clip, "*r"), "2jxO"))) {
            call(r4, "push", r7);
          }
        }
      }
      return r4;
    });
    set(r1, "-m]p{", null);
    set(r1, " Fj,M", function f229() {
      set(this, "2f,*U", false);
      call(get(this, "4EP2]"), "gotoAndStop", 2);
      set(get(get(this, "4EP2]"), "7]*A)"), "onPress", callValue(function f230(v11) {
        return function f231() {
          return callValue(v11);
        };
      }, callValue(read(clip, "]6=8H("), ",1B]t", this)));
      set(get(this, "*feM7("), "*I0}", false);
      set(get(get(this, "=X"), "data"), "*feM7(", get(this, "*feM7("));
      call(get(this, "=X"), "flush");
      set(this, "0N*", get(read(clip, "*r"), "*OA"));
      call(this, ";O6_O");
    });
    set(r1, "7)eza", function f232(r2) {
      let t1, t2, r3;
      t1 = call(get(this, "32"), "*=_p_", "partCellule", get(read(clip, "44{N"), "3O*F2"));
      t2 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
      r3 = create(t2, t1);
      set(r3, "((", amount(call(read(clip, "Math"), "random")) * amount(get(read(clip, "*r"), "=OA")));
      set(r3, ")(", amount(call(read(clip, "Math"), "random")) * amount(get(read(clip, "*r"), "*OA")));
      set(r3, "]b", (0 - amount(r2)) * 1);
      set(r3, "*", r2);
      call(r3, "3BjX_", 40 + amount(r2) * 120);
      set(get(r3, "-iB="), "_rotation", amount(call(read(clip, "Math"), "random")) * 360);
      call(get(this, "+M -)"), "push", r3);
      set(this, ";=X9H", 0);
      return r3;
    });
    set(r1, "{pfzJ", function f233() {
      set(this, "=X", call(get(read(clip, "[8X6+"), "SharedObject"), "getLocal", "fwanRace"));
      set(this, "*feM7(", get(get(get(this, "=X"), "data"), "*feM7("));
      if (get(this, "*feM7(") == null) {
        set(this, "*feM7(", { "*I0}": true });
        set(get(get(this, "=X"), "data"), "*feM7(", get(this, "*feM7("));
        call(get(this, "=X"), "flush");
      }
    });
    set(r1, "}+qA-(", function f234() {
      let r2, r3, r4, r5, t1, r6, r7, r8, r0, r9, r10, r11, t2, r12, r13;
      set(this, "77zJB(", call(get(this, "32"), "*=_p_", "mcCosmoBar", get(read(clip, "44{N"), "[V{(6")));
      call(get(get(this, "77zJB("), "smc"), "gotoAndStop", add(get(this, " iFR-"), 1));
      set(get(this, "77zJB("), "_y", -31);
      r2 = create(get(read(clip, "9K"), "+7U K"), get(this, "77zJB("));
      set(get(this, "77zJB("), "7diw+", call(r2, "18wU*", 1));
      r3 = create(get(read(clip, "9K"), "+7U K"), get(get(this, "77zJB("), "7diw+"));
      set(get(this, "77zJB("), " ]55", []);
      r4 = 0;
      r5 = get(read(clip, "*r"), "{l=R-");
      while (amount(r4) < amount(r5)) {
        turn();
        t1 = r4;
        r4 = +amount(r4) + 1;
        r6 = t1;
        r7 = call(r2, "*=_p_", "mcCosmoSlot", 0);
        set(r7, "_x", amount(add(r6, 0.5)) * (amount(get(read(clip, "*r"), "=OA")) / amount(get(read(clip, "*r"), "{l=R-"))));
        set(r7, "_y", 14);
        call(r7, "gotoAndStop", add(get(this, " iFR-"), 1));
        r8 = call(r3, "18wU*", 0);
        set(r8, "_x", get(r7, "_x"));
        set(r8, "_y", get(r7, "_y"));
        r0 = 140;
        set(r8, "_yscale", 140);
        set(r8, "_xscale", r0);
        call(get(get(this, "77zJB("), " ]55"), "push", r8);
        call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", r8, 2, 4, 0);
        r9 = create(get(read(clip, "9K"), "+7U K"), r8);
        r10 = call(r9, "*=_p_", "mcHead", 0);
        call(r10, "gotoAndStop", add(r6, 1));
        r11 = 0;
        while (amount(r11) < 2) {
          turn();
          t2 = r11;
          r11 = +amount(r11) + 1;
          r12 = t2;
          r13 = call(r9, "*=_p_", "mcPod", 0);
          call(r13, "gotoAndStop", add(add(amount(get(this, " iFR-")) * 2, r12), 1));
          set(r13, "_rotation", -90);
          set(r13, "_y", 8);
          set(r13, "_x", 3.5 * (amount(r12) * 2 - 1));
          if (r12 == 0) {
            call(r9, "08M8", r10);
          }
        }
      }
    });
    set(r1, ")3dvJ", function f235(r2) {
      let r3, r4, r5, r6, t1, r7, r8, r9;
      r3 = [get(read(clip, "4D-B1("), "8_{E)("), get(read(clip, "4D-B1("), ";+XB1("), get(read(clip, "4D-B1("), "8ikSZ")];
      r4 = [[47, 257], [79, 235], [130, 242], [463, 360], [425, 354], [388, 362]];
      r5 = get(r4, "length");
      r6 = 0;
      while (amount(r6) < amount(r5)) {
        turn();
        t1 = r6;
        r6 = +amount(r6) + 1;
        r7 = t1;
        r8 = get(r4, r7);
        r9 = amount(r7) < amount(r5) * 0.5;
        if (!get(this, "8)yt")) {
          r9 = !r9;
        }
        call(this, ",6izk", get(r8, 0), get(r8, 1), get(r3, amount(r7) % 3), r9);
      }
    });
    set(r1, "8vUc3(", function f236() {
      let t1, s0;
      set(this, "4EP2]", call(get(this, "32"), "*=_p_", "mcHelpBox", get(read(clip, "44{N"), "[V{(6")));
      set(get(this, "4EP2]"), "_y", get(read(clip, "*r"), "*OA"));
      set(get(this, "4EP2]"), "0f 5", "");
      t1 = get(get(this, "*feM7("), "*I0}");
      s0 = t1;
      if (t1) {
        s0 = call(read(clip, "}-VbH"), "+4Z+[");
      }
      if (s0) {
        call(this, ",1B]t");
      } else {
        call(this, " Fj,M");
      }
    });
    set(r1, "9t1r1", function f237() {
      let r2, r3;
      r2 = {};
      r3 = this;
      set(r2, "onKeyDown", callValue(read(clip, "]6=8H("), "[fu[B", this));
      set(r2, "onKeyUp", callValue(read(clip, "]6=8H("), ";Qkj (", this));
      call(get(read(clip, "[8X6+"), "Key"), "addListener", r2);
    });
    set(r1, "(l23,", function f238(r2) {
      let r3, r4, r5, r6, t1, t2, r7, t3, t4, r8, t5, t6, t7;
      r3 = 20;
      r4 = 18;
      if (get(read(clip, "44{N"), ")=R;3")) {
        r3 = 2;
        r4 = 1;
      }
      set(this, "+M -)", []);
      r5 = 0;
      while (amount(r5) < amount(r3)) {
        turn();
        t7 = r5;
        r5 = +amount(r5) + 1;
        r6 = t7;
        r7 = amount(r6) / amount(r4);
        if (r6 == r4) {
          set(this, "(KA", call(get(this, "32"), "18wU*", get(read(clip, "44{N"), "3O*F2")));
        } else {
          r8 = call(this, "7)eza", r7);
          if (amount(r6) > amount(r4)) {
            call(r8, "3BjX_", amount(get(r8, "5DZk5")) * 1.5);
          }
        }
      }
      set(this, "-]A", r2);
      set(this, "6QA", create(get(read(clip, "9K"), "+7U K"), get(this, "(KA")));
      set(this, "--Ygw", call(get(this, "6QA"), "18wU*", get(read(clip, "44{N"), "4z(X2")));
      r5 = get(get(read(clip, "*r"), "=+U{8("), r2);
      set(this, "37cRH(", get(r5, "}FGV8"));
      set(this, "7WC+N", get(r5, "9Cw4q"));
      set(this, "]RLMi", get(r5, "6MQB"));
      set(this, "]bJiA", create(get(get(read(clip, "[8X6+"), "}ZF-m"), "BitmapData"), get(this, "37cRH("), get(this, "7WC+N"), true, 0));
      r6 = call(get(this, "32"), "*=_p_", "mcLevel", 0);
      call(r6, "gotoAndStop", add(r2, 1));
      t1 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"));
      t2 = get(this, "]bJiA");
      call(t2, "draw", r6, t1);
      call(r6, "removeMovieClip");
      r7 = call(get(this, "6QA"), "18wU*", get(read(clip, "44{N"), "1Cnv7"));
      set(this, "4{;", create(get(read(clip, "9K"), "+7U K"), r7));
      t3 = get(this, "]bJiA");
      t4 = call(get(this, "4{;"), "18wU*", 1);
      call(t4, "attachBitmap", t3, 0);
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", r7, 2, 2, 0);
      set(this, "{sl3G", { "]bJiA": call(get(this, "]bJiA"), "clone") });
      set(this, "-m]p{", create(get(get(read(clip, "[8X6+"), "}ZF-m"), "BitmapData"), get(this, "37cRH("), get(this, "7WC+N"), true, 0));
      r8 = call(get(this, "32"), "*=_p_", "mcGlue", 0);
      call(r8, "gotoAndStop", add(r2, 1));
      t5 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"));
      t6 = get(this, "-m]p{");
      call(t6, "draw", r8, t5);
      call(r8, "removeMovieClip");
      set(this, "-frm8(", call(get(this, "6QA"), "18wU*", get(read(clip, "44{N"), "5;OW;")));
      set(get(this, "-frm8("), "32", create(get(read(clip, "9K"), "+7U K"), get(this, "-frm8(")));
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(this, "-frm8("), 5, 2, 16777062, true);
    });
    set(r1, "=C{N,", function f239() {
      let r2, r3, r4, r5, r6, r7, r8, r9, r10;
      if (get(this, "-O5AL") == null) {
        set(this, "-O5AL", 0);
      }
      r2 = get(get(read(clip, "*r"), "(o+od"), get(this, "-O5AL"));
      r3 = 3;
      set(this, "[y=P)", call(get(this, "32"), "18wU*", get(read(clip, "44{N"), "[V{(6")));
      r4 = create(get(read(clip, "9K"), "+7U K"), get(this, "[y=P)"));
      r5 = call(r4, "18wU*", 0);
      r6 = create(get(read(clip, "9K"), "+7U K"), r5);
      set(r5, "_xscale", 100 * amount(r2));
      set(r5, "_yscale", 100 * amount(r2));
      r7 = call(r4, "*=_p_", "mcWhiteSquare", 1);
      set(r7, "_xscale", amount(get(this, "37cRH(")) * amount(r2));
      set(r7, "_yscale", amount(get(this, "7WC+N")) * amount(r2));
      call(r5, "setMask", r7);
      r8 = call(r6, "*=_p_", "mcWhiteSquare", 0);
      set(r8, "_xscale", get(this, "37cRH("));
      set(r8, "_yscale", get(this, "7WC+N"));
      set(r8, "_alpha", 30);
      r9 = call(r6, "18wU*", 0);
      call(r9, "attachBitmap", get(this, "]bJiA"), 0);
      call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), ";CYOh", r9, 100, 16777215);
      set(r9, "_alpha", 70);
      r10 = call(r4, "*=_p_", "mcCadre", 1);
      set(r10, "_xscale", amount(get(this, "37cRH(")) * amount(r2));
      set(r10, "_yscale", amount(get(this, "7WC+N")) * amount(r2));
      set(r10, "_alpha", 100);
      set(get(this, "[y=P)"), "32", r6);
      set(get(this, "[y=P)"), "-X", r2);
      set(get(this, "[y=P)"), "]J", r3);
      call(this, ";O6_O");
    });
    set(r1, "()Gin", function f240() {
      let v12_K, r2;
      r2 = {};
      v12_K = this;
      set(r2, "onMouseDown", function f241() {
        set(v12_K, "2f,*U", true);
      });
      set(r2, "onMouseUp", function f242() {
        set(v12_K, "2f,*U", false);
      });
      call(get(read(clip, "[8X6+"), "Mouse"), "addListener", r2);
    });
    set(r1, "4PWD1(", function f243() {
      set(this, "0RNu3(", call(get(this, "32"), "*=_p_", "mcTracer", get(read(clip, "44{N"), "[V{(6")));
      set(get(this, "0RNu3("), "_x", get(read(clip, "*r"), "=OA"));
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(this, "0RNu3("), 2, 4, 0);
    });
    set(r1, "-QMJU", function f244() {
      let r2, t1, r3, r4;
      set(this, "+rC_;", []);
      r2 = 0;
      while (amount(r2) < 2) {
        turn();
        t1 = r2;
        r2 = +amount(r2) + 1;
        r3 = t1;
        r4 = call(get(this, "6QA"), "18wU*", get(read(clip, "44{N"), "]}1Yb"));
        set(r4, "blendMode", "layer");
        set(r4, "_alpha", 50);
        set(r4, "32", create(get(read(clip, "9K"), "+7U K"), r4));
        call(get(this, "+rC_;"), "push", r4);
        call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", r4, 4, 4, 16777215);
      }
    });
    set(r1, ";6aj0(", function f245() {
      let t1, t2, r2, r3, r4, r5, t3, t4, t5, t6, s0;
      t1 = call(read(clip, "}-VbH"), "3qzMs", false);
      t2 = call(read(clip, "}-VbH"), "3qzMs", true);
      r2 = [t2, t1];
      r3 = [];
      r4 = 0;
      while (amount(r4) < 10) {
        turn();
        t5 = r4;
        r4 = +amount(r4) + 1;
        r5 = t5;
        t6 = get(get(r2, 0), r5);
        s0 = t6;
        if (t6) {
          s0 = get(get(r2, 1), r5);
        }
        if (s0) {
          call(r3, "push", add(r5, 1));
        }
      }
      if (get(r3, "length") == 0) {
        r3 = [0];
      }
      r4 = get(r3, call(read(clip, "3Wt"), "random", get(r3, "length")));
      r5 = get(get(read(clip, "*r"), "=+U{8("), r4);
      t3 = call(read(clip, "3Wt"), "random", 1000);
      t4 = read(clip, "[Zk");
      return call(t4, "-5;Q", r4, t3);
    });
    set(r1, "77ldJ(", function f246(r2, r3) {
      let r4, r5, t1, s0;
      r4 = call(get(this, "]bJiA"), "getPixel32", r2, r3);
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r4);
      t1 = amount(get(r5, "(")) < 50;
      s0 = t1;
      if (!t1) {
        s0 = amount(r3) > amount(get(this, "7WC+N"));
      }
      return s0;
    });
    set(r1, ",ktcJ(", function f247(r2, r3) {
      let r4, r5;
      r4 = call(get(this, "-m]p{"), "getPixel32", r2, r3);
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r4);
      return amount(get(r5, "(")) > 0;
    });
    set(r1, "6JSP6", function f248() {
      let t1, s0;
      t1 = amount(get(get(this, ";Zs_b"), "length")) > 0;
      s0 = t1;
      if (!t1) {
        s0 = amount(get(get(this, "9P-r"), "length")) > 0;
      }
      if (s0) {
        return false;
      } else {
        return true;
      }
    });
    set(r1, "[fu[B", function f249() {
      let r2, r3;
      r2 = call(get(read(clip, "[8X6+"), "Key"), "getCode");
      r3 = r2;
      if (r3 == get(get(read(clip, "[8X6+"), "Key"), "SPACE")) {
        set(this, "[oNZ+(", true);
      }
    });
    set(r1, ";Qkj (", function f250() {
      set(this, "[oNZ+(", false);
    });
    set(r1, "-frm8(", null);
    set(r1, "4{;", null);
    set(r1, "4MC5", function f251() {
      let r2, r3, r4;
      set(get(read(clip, "9K"), "{-kxL"), "-V;B", 1);
      if (!get(this, ")Mm}a")) {
        if (call(this, "6JSP6")) {
          if (callValue(read(clip, "]6=8H("), "]DlZb", this) != null) {
            call(this, "]DlZb");
            set(this, "]DlZb", null);
          }
          if (get(get(this, "06j}d"), "2_Rdc")) {
            call(get(this, "06j}d"), " XkGG(");
          }
          call(this, "-Yov]", true);
        }
      }
      r2 = 0;
      r3 = get(this, "6UOsE(");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        call(r4, "0D 6");
      }
      if (!call(read(clip, "}-VbH"), "9UeAW")) {
        call(this, "3tTGL");
        call(this, "{kEdZ");
        call(this, "06BK9(");
        call(this, "06X;{");
      }
      call(this, "=2RP}");
      call(this, ";,z;n");
      call(read(clip, "}-VbH"), "1dlZ]");
    });
    set(r1, "0D 6", function f252() {
      let r2, r3, t1, r4;
      r2 = 1;
      if (call(read(clip, "}-VbH"), "9UeAW")) {
        r2 = 20;
      }
      r3 = 0;
      while (amount(r3) < amount(r2)) {
        turn();
        t1 = r3;
        r3 = +amount(r3) + 1;
        r4 = t1;
        call(this, "4MC5");
      }
    });
    set(r1, "7wWVC(", function f253(r2, r3, r4, r5) {
      let r6, t1, t2, r7, r8, r9, r10, r11, r12, r13, t3, r14, r15, r16, r17;
      if (r5 == null) {
        r5 = true;
      }
      r6 = [];
      t1 = amount(call(read(clip, "Math"), "pow", r4, 2)) * 0.02;
      t2 = read(clip, "3Wt");
      r7 = call(t2, "9n6", t1);
      if (call(read(clip, "}-VbH"), "9UeAW")) {
        r7 = 0;
      }
      r8 = 0;
      while (amount(r8) < amount(r7)) {
        turn();
        t3 = r8;
        r8 = +amount(r8) + 1;
        r9 = t3;
        r10 = amount(call(read(clip, "Math"), "random")) * 6.28;
        r11 = amount(call(read(clip, "Math"), "random")) * amount(r4);
        r12 = amount(call(read(clip, "Math"), "cos", r10)) * amount(r11);
        r13 = amount(call(read(clip, "Math"), "sin", r10)) * amount(r11);
        r14 = (1 - amount(r11) / amount(r4)) * 0.2;
        r15 = call(read(clip, "3Wt"), "9n6", add(r2, r12));
        r16 = call(read(clip, "3Wt"), "9n6", add(r3, r13));
        if (!call(this, "77ldJ(", r15, r16)) {
          r17 = call(this, ";-A{_", r15, r16);
          set(r17, "[b", amount(r12) * amount(r14));
          set(r17, "]b", amount(r13) * amount(r14) - (2 + amount(call(read(clip, "Math"), "random")) * 2));
        }
      }
      r8 = 0;
      r9 = get(this, "0ACp1");
      while (amount(r8) < amount(get(r9, "length"))) {
        turn();
        r10 = get(r9, r8);
        r8 = +amount(r8) + 1;
        r11 = amount(get(r10, "_x")) - amount(r2);
        r12 = amount(get(r10, "_y")) - amount(r3);
        r13 = call(read(clip, "Math"), "sqrt", amount(r11) * amount(r11) + amount(r12) * amount(r12));
        if (amount(r13) < amount(add(get(read(clip, "*r"), "2jxO"), r4))) {
          call(this, "9=qwd", r10);
        }
      }
      r8 = call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcHole", 0);
      r9 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"));
      r10 = amount(r4) * 2 / 100;
      call(r9, "scale", r10, r10);
      call(r9, "translate", r2, r3);
      call(get(get(read(clip, "44{N"), "(K"), "]bJiA"), "draw", r8, r9, null, "erase");
      call(r8, "removeMovieClip");
      if (r5) {
        call(this, "5Aucj", r2, r3, amount(r10) * 100 * 0.9);
      }
    });
    set(r1, "(KA", null);
    set(r1, "]bJiA", null);
    set(r1, "7WC+N", null);
    set(r1, "]RLMi", null);
    set(r1, "37cRH(", null);
    set(r1, "77zJB(", null);
    set(r1, "13iqn", null);
    set(r1, "*Z)6S", null);
    set(r1, "4EP2]", null);
    set(r1, "2Vlj1", null);
    set(r1, "3)ZMI", null);
    set(r1, "0RNu3(", null);
    set(r1, "(F]aU", null);
    set(r1, "6QA", null);
    set(r1, "-]A", null);
    set(r1, "0ACp1", null);
    set(r1, "[y=P)", null);
    set(r1, "-O5AL", null);
    set(r1, "{sl3G", null);
    set(r1, "8{B6", null);
    set(r1, " n9pD(", function f254() {
      let r2, r3, r4, r5, r6, r7, r8;
      r2 = 20;
      r3 = get(get(this, "-iB="), "_xmouse");
      r4 = get(get(this, "-iB="), "_ymouse");
      r5 = 40;
      r6 = 0;
      r7 = 0;
      if (amount(r3) < amount(r5)) {
        r6 = 1 - amount(r3) / amount(r5);
      }
      if (amount(r4) < amount(r5)) {
        r7 = 1 - amount(r4) / amount(r5);
      }
      if (amount(r3) > amount(get(read(clip, "*r"), "=OA")) - amount(r5)) {
        r6 = 0 - (1 - (amount(get(read(clip, "*r"), "=OA")) - amount(r3)) / amount(r5));
      }
      if (amount(r4) > amount(get(read(clip, "*r"), "*OA")) - amount(r5)) {
        r7 = 0 - (1 - (amount(get(read(clip, "*r"), "*OA")) - amount(r4)) / amount(r5));
      }
      r8 = 80;
      call(this, "3,W0", amount(r6) * amount(r2), amount(r7) * amount(r2));
    });
    set(r1, "=pSw=", null);
    set(r1, "3,W0", function f255(r2, r3) {
      let r4, r5, r6, t1, s0, r7, r8, r9, r10, r11;
      r4 = add(get(get(this, "(KA"), "_x"), r2);
      r5 = add(get(get(this, "(KA"), "_y"), r3);
      r6 = 150;
      if (get(this, "]RLMi") == 1) {
        r6 = 0;
      }
      t1 = !get(this, "8+CR4");
      s0 = t1;
      if (!t1) {
        s0 = get(this, "]RLMi") == 1;
      }
      if (s0) {
        r4 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", amount(get(read(clip, "*r"), "=OA")) - amount(add(get(this, "37cRH("), r6)), r4, r6);
        r5 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", amount(get(read(clip, "*r"), "*OA")) - amount(add(get(this, "7WC+N"), r6)), r5, r6);
        r2 = amount(r4) - amount(get(get(this, "(KA"), "_x"));
        r3 = amount(r5) - amount(get(get(this, "(KA"), "_y"));
      }
      r7 = 0.2;
      set(get(this, "(KA"), "_x", add(get(get(this, "(KA"), "_x"), r2));
      set(get(this, "(KA"), "_y", add(get(get(this, "(KA"), "_y"), r3));
      r8 = 0;
      r9 = get(this, "+M -)");
      while (amount(r8) < amount(get(r9, "length"))) {
        turn();
        r10 = get(r9, r8);
        r8 = +amount(r8) + 1;
        r11 = add(r7, amount(get(r10, "*")) * (1 - amount(r7)));
        set(r10, "((", add(get(r10, "(("), amount(r11) * amount(r2)));
        set(r10, ")(", add(get(r10, ")("), amount(r11) * amount(r3)));
      }
      set(get(this, ";+"), "_x", add(get(get(this, ";+"), "_x"), amount(r2) * amount(r7)));
      set(get(this, ";+"), "_y", add(get(get(this, ";+"), "_y"), amount(r3) * amount(r7)));
    });
    set(r1, ";Zs_b", null);
    set(r1, "=7c+G", null);
    set(r1, "+oD9l", function f256(r2, r3) {
      let r4, r5, r6, s0, r7, r8, t1, t2, t3, t4, t5, t6, t7, t8;
      r4 = r3;
      r5 = get(r4, 1);
      if (r5 === 0) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        set(this, "8)yt", r2);
        set(this, "*vYBP", true);
        set(this, " iFR-", 0);
        if (!get(this, "8)yt")) {
          set(this, " iFR-", 1);
        }
        set(this, "*s};", create(get(read(clip, "9K"), "6Nqp+("), r6));
        call(this, "(l23,", r5);
        call(this, "=C{N,");
        call(this, "8vUc3(");
        call(this, ",n-x=(");
        set(this, "6UOsE(", []);
        set(this, "=7c+G", []);
        set(this, "2cCh;(", []);
        call(this, "-QMJU");
        call(this, "}+qA-(");
        if (get(read(clip, "44{N"), "*QVI=")) {
          if (get(this, "8)yt")) {
            call(this, "*C6o7", get(read(clip, "[Qk"), "530R_"));
          } else {
            call(this, "*C6o7", get(read(clip, "[Qk"), "90eqN"), null);
          }
        } else {
          if (!get(this, "8)yt")) {
            t7 = call(read(clip, "[Zk"), " hs39");
            t8 = read(clip, "}-VbH");
            call(t8, ",XIj,", t7);
          }
          return undefined;
        }
      } else if (r5 === 1) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        r7 = get(r4, 4);
        t3 = call(read(clip, "*r"), "*390(", r5);
        t4 = call(get(this, "6QA"), "18wU*", get(read(clip, "44{N"), ";bM(2"));
        t5 = get(read(clip, "2-F"), "9C5aA");
        r8 = create(t5, t4, t3, r2);
        set(r8, "((", r6);
        set(r8, ")(", r7);
        call(r8, "6Zhl_", get(read(clip, "1V,CZ"), ")GvR ("));
        call(r8, "2uu+_");
        set(this, ",vZ9+", r8);
        call(this, "7ASSP", r8);
        call(get(this, "3)ZMI"), "removeMovieClip");
        set(this, "3)ZMI", null);
        t6 = get(get(this, "=7c+G"), "length") == get(read(clip, "*r"), "{KkT-(");
        s0 = t6;
        if (t6) {
          s0 = get(get(this, "2cCh;("), "length") == get(read(clip, "*r"), "{KkT-(");
        }
        if (s0) {
          return undefined;
        } else {
          call(this, "8PwKM", r8);
          if (r2) {
            if (amount(r5) > 1) {
              set(get(get(get(this, "77zJB("), " ]55"), r5), "_visible", false);
            }
            call(this, "*C6o7", get(read(clip, "[Qk"), "90eqN"), null);
          } else {
            call(this, "*C6o7", get(read(clip, "[Qk"), "530R_"));
          }
        }
      } else if (r5 === 2) {
        r5 = get(r4, 2);
        call(this, "-wzL7(");
        r6 = !r2;
        if (r5) {
          r6 = !r6;
        }
        if (r6) {
          s0 = get(this, "=7c+G");
        } else {
          s0 = get(this, "2cCh;(");
        }
        r7 = s0;
        call(get(this, "06j}d"), "(yH5D(");
        set(this, "06j}d", call(r7, "shift"));
        call(r7, "push", get(this, "06j}d"));
        call(this, "*tj U", get(this, "06j}d"));
        call(get(this, "06j}d"), "==Uf7");
        call(get(this, "06j}d"), "=0{7b");
        s0 = r6;
        if (r6) {
          t2 = call(read(clip, "}-VbH"), "+4Z+[");
          s0 = t2;
          if (t2) {
            s0 = !call(read(clip, "}-VbH"), "9UeAW");
          }
        }
        if (s0) {
          call(this, "*C6o7", get(read(clip, "[Qk"), "]]=)M"), get(this, "06j}d"));
        } else {
          call(this, "*C6o7", get(read(clip, "[Qk"), "90eqN"), get(this, "06j}d"));
        }
      } else if (r5 === 3) {
        r5 = get(r4, 2);
        s0 = !r2;
        if (r2) {
          t1 = call(read(clip, "}-VbH"), "9UeAW");
          s0 = t1;
          if (!t1) {
            s0 = !call(read(clip, "}-VbH"), "+4Z+[");
          }
        }
        if (s0) {
          call(this, "6lDQ[", r5);
        }
      } else if (r5 === 6) {
        r5 = get(r4, 2);
      } else if (r5 === 4) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        call(get(this, "06j}d"), "9TL3", r5, r6);
        call(this, "-Yov]", false);
      } else if (r5 === 5) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        r7 = get(r4, 4);
        r8 = get(r4, 5);
        call(this, "{DYA7");
        call(get(this, "06j}d"), ")93A", r5, r7, r8);
        call(get(this, "06j}d"), "-F)74(", r6);
        call(this, "-Yov]", false);
      } else if (r5 === 7) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        s0 = r6;
        if (r6) {
          s0 = !get(get(this, "06j}d"), "(-1u");
        }
        if (s0) {
          return undefined;
        } else {
          call(get(this, "06j}d"), " T2U2", r5);
        }
      } else if (r5 === 8) {
        call(get(this, "06j}d"), "=+)5((");
      } else if (r5 === 9) {
        call(get(this, "06j}d"), "[y69)");
      }
    });
    set(r1, "+Du}V", function f257() {
      let r2, r3, t1, s0, r4;
      r2 = 0;
      r3 = get(this, "6UOsE(");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        call(r4, "0T*jJ(");
      }
      t1 = call(this, "6JSP6");
      s0 = t1;
      if (t1) {
        s0 = get(get(this, "06j}d"), "(-1u");
      }
      if (s0) {
        if (get(get(this, "06j}d"), "1]y5E(") == null) {
          call(this, "*C6o7", get(read(clip, "[Qk"), "]]=)M"), get(this, "06j}d"));
          return;
        } else {
          call(get(this, "06j}d"), "+DJYd");
        }
      }
    });
    set(r1, "4fHu{", function f258() {
    });
    set(r1, "8Z[e,(", function f259(r2) {
      call(get(read(clip, "44{N"), "(K"), "*L6o7");
      call(read(clip, "}-VbH"), "7T4cF(");
    });
    set(r1, "2cCh;(", null);
    set(r1, "*feM7(", null);
    set(r1, "}D4i3", null);
    set(r1, " A 9", function f260() {
      let t1, t2;
      t1 = call(read(clip, "[Zk"), " hs39");
      t2 = read(clip, "}-VbH");
      call(t2, "] r3c", t1);
      call(read(clip, "}-VbH"), ";ptpb");
    });
    set(r1, "6lDQ[", function f261(r2) {
      if (r2 == null) {
        call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "playStack null!", { "fileName": "Game.hx", "lineNumber": 1073, "className": "Game", "methodName": "playStack" });
      }
      if (!call(this, "6JSP6")) {
        call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "PlayStack error", { "fileName": "Game.hx", "lineNumber": 1074, "className": "Game", "methodName": "playStack" });
      }
      set(this, ";Zs_b", r2);
      call(this, "-Yov]", false);
    });
    set(r1, "*s};", null);
    set(r1, "6sid1", function f262(r2, r3, r4, r5, r6, r7, r8) {
      let r9, t1, t2, r10, r11, r12, r13, r14, r15, r16, r17, r18, t3, s0, r19, r20, r21, r22;
      r9 = [];
      t1 = call(read(clip, "3Wt"), "9n6", add(r2, r3));
      t2 = get(read(clip, "9K"), "6Nqp+(");
      r10 = create(t2, t1);
      r11 = call(get(get(read(clip, "44{N"), "(K"), "6UOsE("), "copy");
      r12 = [];
      r13 = 0;
      while (amount(r13) < amount(get(r11, "length"))) {
        turn();
        r14 = get(r11, r13);
        r13 = +amount(r13) + 1;
        r15 = 2;
        r16 = amount(add(get(r14, "(("), amount(call(read(clip, "Math"), "cos", get(r14, "68"))) * amount(r15))) - amount(r2);
        r17 = amount(add(get(r14, ")("), amount(call(read(clip, "Math"), "sin", get(r14, "68"))) * amount(r15))) - amount(r3);
        r18 = add(r5, get(r14, "]oH"));
        t3 = amount(call(read(clip, "Math"), "abs", r16)) < amount(r18);
        s0 = t3;
        if (t3) {
          s0 = amount(call(read(clip, "Math"), "abs", r17)) < amount(r18);
        }
        if (s0) {
          r19 = call(read(clip, "Math"), "sqrt", amount(r16) * amount(r16) + amount(r17) * amount(r17));
          if (amount(r19) < amount(r5)) {
            r20 = call(read(clip, "Math"), "atan2", r17, r16);
            r20 = add(r20, (amount(call(r10, "*s};")) * 2 - 1) * 0.2);
            r21 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0, 1 - (amount(r19) - amount(r6)) / amount(r18), 1);
            if (amount(r7) > 0) {
              call(r14, "6Zhl_", get(read(clip, "1V,CZ"), "4{_"));
              set(r14, "[b", amount(call(read(clip, "Math"), "cos", r20)) * amount(r21) * amount(r7));
              set(r14, "]b", amount(call(read(clip, "Math"), "sin", r20)) * amount(r21) * amount(r7));
              call(r12, "push", r14);
            }
            r22 = call(read(clip, "3Wt"), "9n6", amount(r21) * amount(r4));
            if (r8) {
              call(r14, "8Y-1", r22);
            } else {
              call(r14, " 5J9-", 0 - amount(r22));
            }
          }
          call(r9, "push", r14);
        }
      }
      if (r12 != null) {
        set(this, "1h,sZ", r12);
      }
      return r9;
    });
    set(r1, "[)(Nw", function f263() {
      set(get(this, "(F]aU"), "2VhU6", 5);
    });
    set(r1, "-iB=", null);
    set(r1, "9rW)R", function f264(r2, r3) {
      if (get(this, "*Z)6S") == null) {
        set(this, "*Z)6S", call(get(this, "6QA"), "*=_p_", "mcDebugCursor", get(read(clip, "44{N"), "4z(X2")));
      }
      set(get(this, "*Z)6S"), "_x", r2);
      set(get(this, "*Z)6S"), "_y", r3);
    });
    set(r1, "*tj U", function f265(r2) {
      set(this, ",vZ9+", r2);
    });
    set(r1, "*C6o7", function f266(r2, r3) {
      let r4, r5;
      if (r3 == null) {
        r3 = get(this, "06j}d");
      }
      r4 = r2;
      r5 = get(r4, 1);
      if (r5 === 1) {
        return create(get(read(clip, "6lA"), "4ooDJ"));
      } else if (r5 === 2) {
        return create(get(read(clip, "6lA"), "22[ML"), r3);
      } else if (r5 === 3) {
        return create(get(read(clip, "6lA"), "90eqN"), r3);
      } else if (r5 === 5) {
        return create(get(get(read(clip, "6lA"), "1)"), "-Y=U"), r3);
      } else if (r5 === 7) {
        return create(get(get(read(clip, "6lA"), "1)"), "[Ygl7"), r3, 0);
      } else if (r5 === 9) {
        return create(get(get(read(clip, "6lA"), "1)"), "[Ygl7"), r3, 3);
      } else if (r5 === 8) {
        return create(get(get(read(clip, "6lA"), "1)"), "[Ygl7"), r3, 4);
      } else if (r5 === 14) {
        return create(get(get(read(clip, "6lA"), "1)"), "[Ygl7"), r3, 7);
      } else if (r5 === 15) {
        return create(get(get(read(clip, "6lA"), "1)"), "[Ygl7"), r3, 8);
      } else if (r5 === 16) {
        return create(get(get(read(clip, "6lA"), "1)"), "08t}="), r3, 9);
      } else if (r5 === 11) {
        return create(get(get(read(clip, "6lA"), "1)"), "[Ygl7"), r3, 2, true);
      } else if (r5 === 18) {
        return create(get(get(read(clip, "6lA"), "1)"), "[Ygl7"), r3, 11, true);
      } else if (r5 === 10) {
        return create(get(get(read(clip, "6lA"), "1)"), "6qEL"), r3, 1, true);
      } else if (r5 === 13) {
        return create(get(get(read(clip, "6lA"), "1)"), "08t}="), r3, 6);
      } else if (r5 === 17) {
        return create(get(get(read(clip, "6lA"), "1)"), "[Ygl7"), r3, 10, true);
      } else if (r5 === 6) {
        call(r3, "7Y-7");
        return null;
      } else if (r5 === 19) {
        call(read(clip, "}-VbH"), "] r3c", get(read(clip, "[Zk"), "0pOWG("));
        call(r3, "7Y-7");
        return null;
      } else {
        return null;
      }
    });
    set(r1, "*L6o7", function f267(r2) {
      if (r2 == null) {
        r2 = "";
      }
      set(get(get(this, "4EP2]"), "+Da3+"), "text", r2);
      set(get(this, "4EP2]"), "0f 5", r2);
    });
    set(r1, "-Yov]", function f268(r2) {
      set(this, ")Mm}a", r2);
      call(read(clip, "}-VbH"), "5nwDR", !get(this, ")Mm}a"));
    });
    set(r1, "8gn-E(", function f269(r2, r3) {
      let r4, r5, r6, r7;
      if (get(get(this, "*feM7("), "*I0}")) {
        r4 = call(get(get(read(clip, "}]zS"), "*A368("), r2), "toUpperCase");
        if (amount(r3) > 0) {
          r4 = toText(r4) + (" [" + toText(r3) + "]");
        }
        r5 = get(get(read(clip, "}]zS"), "1T;*8("), r2);
        if (get(this, "(F]aU") == null) {
          set(this, "(F]aU", call(get(this, "32"), "*=_p_", "mcWeaponTip", get(read(clip, "44{N"), "[V{(6")));
          set(get(this, "(F]aU"), "_y", -60);
          call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(get(this, "(F]aU"), "3_DN9"), 2, 4, get([16711680, 255], get(this, " iFR-")));
          r6 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "DropShadowFilter"));
          set(r6, "blurX", 0);
          set(r6, "blurY", 0);
          set(r6, "strength", 0.3);
          set(r6, "distance", 3);
          r7 = get(get(get(this, "(F]aU"), "3_DN9"), "filters");
          call(r7, "push", r6);
          set(get(get(this, "(F]aU"), "3_DN9"), "filters", r7);
          call(get(get(this, "(F]aU"), "smc"), "gotoAndStop", add(get(this, " iFR-"), 1));
        }
        set(get(this, "(F]aU"), "2VhU6", null);
        set(get(get(this, "(F]aU"), "3_DN9"), "text", r4);
        set(get(get(this, "(F]aU"), "8sKD9"), "text", r5);
        call(get(get(this, "(F]aU"), "(u*2"), "gotoAndStop", add(r2, 1));
        set(get(get(this, "(F]aU"), "8sKD9"), "_y", 38 - amount(call(read(clip, "3Wt"), "9n6", amount(get(get(get(this, "(F]aU"), "8sKD9"), "textHeight")) * 0.5)));
      } else {
        return undefined;
      }
    });
    set(r1, ",n-x=(", function f270() {
      set(this, " 94E", (amount(call(get(this, "*s};"), "*s};")) * 2 - 1) * 0.2);
    });
    set(r1, "]+4V}", function f271(r2, r3, r4, r5) {
      if (r5) {
        call(get(this, "13iqn"), "removeMovieClip");
      }
      set(this, "13iqn", call(get(this, "6QA"), "*=_p_", "mcDebugLine", get(read(clip, "44{N"), "4z(X2")));
      set(get(this, "13iqn"), "_x", r2);
      set(get(this, "13iqn"), "_y", r3);
      set(get(this, "13iqn"), "_rotation", amount(r4) / 0.0174);
    });
    set(r1, ",1B]t", function f272() {
      set(this, "2f,*U", false);
      call(get(this, "4EP2]"), "gotoAndStop", 1);
      call(get(get(this, "4EP2]"), "smc"), "gotoAndStop", add(get(this, " iFR-"), 1));
      set(get(get(this, "4EP2]"), "7]*A)"), "onPress", callValue(function f273(v13) {
        return function f274() {
          return callValue(v13);
        };
      }, callValue(read(clip, "]6=8H("), " Fj,M", this)));
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(get(this, "4EP2]"), "+Da3+"), 3, 4, get([2228224, 68], get(this, " iFR-")));
      set(get(this, "*feM7("), "*I0}", true);
      set(get(get(this, "=X"), "data"), "*feM7(", get(this, "*feM7("));
      call(get(this, "=X"), "flush");
      set(this, "0N*", amount(get(read(clip, "*r"), "*OA")) - 21);
      call(this, ";O6_O");
      call(this, "*L6o7", get(get(this, "4EP2]"), "0f 5"));
    });
    set(r1, "=X", null);
    set(r1, ",6izk", function f275(r2, r3, r4, r5) {
      let t1, t2, r6;
      if (r2 == null) {
        r2 = call(read(clip, "3Wt"), "9n6", get(get(this, "(KA"), "_xmouse"));
      }
      if (r3 == null) {
        r3 = call(read(clip, "3Wt"), "9n6", get(get(this, "(KA"), "_ymouse"));
      }
      if (r4 == null) {
        r4 = get(read(clip, "4D-B1("), "8_{E)(");
      }
      if (r5 == null) {
        r5 = true;
      }
      t1 = call(get(this, "6QA"), "18wU*", get(read(clip, "44{N"), ";bM(2"));
      t2 = get(read(clip, "2-F"), "9C5aA");
      r6 = create(t2, t1, r4, r5);
      set(r6, "((", r2);
      set(r6, ")(", r3);
      call(r6, "-BH0");
      if (get(r6, ";d3") == null) {
        if (call(this, "77ldJ(", get(r6, "(("), get(r6, ")("))) {
          call(r6, "6Zhl_", get(read(clip, "1V,CZ"), "4{_"));
        } else {
          call(r6, "9T54");
          return;
        }
      } else {
        call(r6, "6Zhl_", get(read(clip, "1V,CZ"), ")GvR ("));
      }
    });
    set(r1, "({wLH", function f276() {
      let r2, r3, r4, r5;
      r2 = null;
      if (call(get(read(clip, "[8X6+"), "Key"), "isDown", get(get(read(clip, "[8X6+"), "Key"), "LEFT"))) {
        r2 = 1;
      }
      if (call(get(read(clip, "[8X6+"), "Key"), "isDown", get(get(read(clip, "[8X6+"), "Key"), "RIGHT"))) {
        r2 = -1;
      }
      label1: {
        if (r2 != null) {
          r3 = 0;
          r4 = get(this, "6UOsE(");
          for (;;) {
            turn();
            if (amount(r3) < amount(get(r4, "length"))) {
              r5 = get(r4, r3);
              r3 = +amount(r3) + 1;
              call(r5, "+A}D", r2);
            } else {
              break label1;
            }
          }
        }
      }
    });
    set(r1, "{DYA7", function f277() {
      let r2, r3, r4, r5, r6, r7, r8;
      set(get(this, "{sl3G"), "]bJiA", call(get(this, "]bJiA"), "clone"));
      r2 = call(get(this, "32"), "*=_p_", "mcHole", 0);
      r3 = 0;
      r4 = 0;
      r5 = get(this, "6UOsE(");
      while (amount(r4) < amount(get(r5, "length"))) {
        turn();
        r6 = get(r5, r4);
        r4 = +amount(r4) + 1;
        call(r6, "0T*jJ(");
        r7 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"));
        r8 = amount(get(r6, "]oH")) * 2 / 100;
        call(r7, "scale", r8, r8);
        call(r7, "translate", add(get(r6, "(("), get(get(r6, "0Y-1"), "((")), add(get(r6, ")("), get(get(r6, "0Y-1"), ")(")));
        call(get(get(this, "{sl3G"), "]bJiA"), "draw", r2, r7);
        r3 = add(r3, add(add(add(get(r6, "(("), get(get(r6, "0Y-1"), "((")), get(r6, ")(")), get(get(r6, "0Y-1"), ")(")));
      }
      call(r2, "removeMovieClip");
    });
    set(r1, "=2RP}", function f278() {
      let r2, r3, r4;
      r2 = call(get(this, "9P-r"), "copy");
      r3 = 0;
      while (amount(r3) < amount(get(r2, "length"))) {
        turn();
        r4 = get(r2, r3);
        r3 = +amount(r3) + 1;
        call(r4, "87vE7(");
      }
    });
    set(r1, "06X;{", function f279() {
      let r2, r3, r4, r5;
      set(this, ";=X9H", amount(add(get(this, ";=X9H"), 3)) % 628);
      r2 = 0;
      r3 = get(this, "+M -)");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        set(r4, "((", add(get(r4, "(("), amount(get(r4, "*")) * amount(get(this, " 94E")) * 20));
        set(r4, ")(", add(get(r4, ")("), amount(call(read(clip, "Math"), "cos", amount(get(this, ";=X9H")) * 0.01)) * amount(get(r4, "*")) * 1.5));
        r5 = 20;
        if (amount(get(r4, "((")) < 0 - amount(r5)) {
          set(r4, "((", add(get(r4, "(("), add(get(read(clip, "*r"), "=OA"), 2 * amount(r5))));
        }
        if (amount(get(r4, "((")) > amount(add(get(read(clip, "*r"), "=OA"), r5))) {
          set(r4, "((", amount(get(r4, "((")) - amount(add(get(read(clip, "*r"), "=OA"), 2 * amount(r5))));
        }
        if (amount(get(r4, ")(")) < 0 - amount(r5)) {
          set(r4, ")(", add(get(r4, ")("), add(get(read(clip, "*r"), "*OA"), 2 * amount(r5))));
        }
        if (amount(get(r4, ")(")) > amount(add(get(read(clip, "*r"), "*OA"), r5))) {
          set(r4, ")(", amount(get(r4, ")(")) - amount(add(get(read(clip, "*r"), "*OA"), 2 * amount(r5))));
        }
      }
    });
    set(r1, "{kEdZ", function f280() {
      let r2, r3, r4;
      if (get(this, "[oNZ+(")) {
        r2 = 0.1;
        r3 = (amount(get(get(this, "-iB="), "_xmouse")) - amount(get(read(clip, "*r"), "=OA")) * 0.5) * amount(r2);
        r4 = (amount(get(get(this, "-iB="), "_ymouse")) - amount(get(read(clip, "*r"), "=OA")) * 0.5) * amount(r2);
        call(this, "3,W0", 0 - amount(r3), 0 - amount(r4));
        return undefined;
      } else if (get(this, ",vZ9+") != null) {
        r2 = amount(get(read(clip, "*r"), "=OA")) * 0.5 - amount(get(get(this, ",vZ9+"), "(("));
        r3 = amount(get(read(clip, "*r"), "*OA")) * 0.5 - amount(get(get(this, ",vZ9+"), ")("));
        r4 = 0.3;
        if (get(this, "=pSw=") != null) {
          r2 = amount(r2) - (amount(get(get(this, "-iB="), "_xmouse")) - amount(get(read(clip, "*r"), "=OA")) * 0.5) * amount(get(this, "=pSw="));
          r3 = amount(r3) - (amount(get(get(this, "-iB="), "_ymouse")) - amount(get(read(clip, "*r"), "*OA")) * 0.5) * amount(get(this, "=pSw="));
          if (!get(this, "0MP3_")) {
            set(this, "=pSw=", amount(get(this, "=pSw=")) * 0.8);
            if (amount(get(this, "=pSw=")) < 0.1) {
              set(this, "=pSw=", null);
            }
          }
        }
        call(this, "3,W0", (amount(r2) - amount(get(get(this, "(KA"), "_x"))) * amount(r4), (amount(r3) - amount(get(get(this, "(KA"), "_y"))) * amount(r4));
      } else {
        return undefined;
      }
    });
    set(r1, ";O6_O", function f281() {
      set(get(this, "[y=P)"), "_x", get(get(this, "[y=P)"), "]J"));
      set(get(this, "[y=P)"), "_y", amount(get(this, "0N*")) - amount(add(get(get(this, "[y=P)"), "]J"), amount(get(this, "7WC+N")) * amount(get(get(this, "[y=P)"), "-X")))));
      set(get(this, "[y=P)"), "onPress", callValue(function f282(v14) {
        return function f283() {
          return callValue(v14);
        };
      }, callValue(read(clip, "]6=8H("), "(5 +E(", this)));
    });
    set(r1, ";,z;n", function f284() {
      let r2, r3, r4;
      r2 = call(get(this, "8{B6"), "copy");
      r3 = 0;
      while (amount(r3) < amount(get(r2, "length"))) {
        turn();
        r4 = get(r2, r3);
        r3 = +amount(r3) + 1;
        call(r4, "87vE7(");
      }
    });
    set(r1, "3tTGL", function f285() {
      let r2, r3, r4, r5;
      r2 = call(get(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7("), "copy");
      r3 = 0;
      while (amount(r3) < amount(get(r2, "length"))) {
        turn();
        r4 = get(r2, r3);
        r3 = +amount(r3) + 1;
        call(r4, "87vE7(");
      }
      r3 = call(get(this, "}D4i3"), "copy");
      r4 = 0;
      while (amount(r4) < amount(get(r3, "length"))) {
        turn();
        r5 = get(r3, r4);
        r4 = +amount(r4) + 1;
        call(r5, "87vE7(");
      }
    });
    set(r1, "06BK9(", function f286() {
      let t1;
      if (get(this, "(F]aU") != null) {
        if (get(get(this, "(F]aU"), "2VhU6") != null) {
          t1 = get(get(this, "(F]aU"), "2VhU6");
          set(get(this, "(F]aU"), "2VhU6", +amount(get(get(this, "(F]aU"), "2VhU6")) - 1);
          if (amount(t1) < 0) {
            set(get(this, "(F]aU"), "_y", add(get(get(this, "(F]aU"), "_y"), amount(get(get(this, "(F]aU"), "_y")) - 1));
            if (amount(get(get(this, "(F]aU"), "_y")) < -60) {
              call(get(this, "(F]aU"), "removeMovieClip");
              set(this, "(F]aU", null);
            }
          }
        } else {
          set(get(this, "(F]aU"), "_y", amount(get(get(this, "(F]aU"), "_y")) * 0.5);
        }
        set(get(this, "(F]aU"), "_y", call(read(clip, "3Wt"), "9n6", get(get(this, "(F]aU"), "_y")));
      }
    });
    set(r1, "-wzL7(", function f287() {
      let r2, r3, r4;
      call(this, ",n-x=(");
      if (get(this, "*vYBP")) {
        call(get(this, "77zJB("), "removeMovieClip");
        while (amount(get(get(this, "+rC_;"), "length")) > 0) {
          turn();
          call(call(get(this, "+rC_;"), "pop"), "removeMovieClip");
        }
        set(this, "*vYBP", false);
      }
      call(this, "]a6lX");
      r2 = 0;
      r3 = get(this, "6UOsE(");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        if (get(r4, "=c2cC(")) {
          call(r4, " 5J9-", -5);
        }
      }
      call(this, "994N=(");
    });
    set(r1, " 94E", null);
    set(r1, "9nT", null);
    set(r1, "+rC_;", null);
    r0 = function f288(r3, r4) {
      set(this, "6MQB", r4);
      callSuper(f288, this, r3);
    };
    set(get(read(clip, "6lA"), "1)"), "08t}=", r0);
    set(r0, "__name__", ["6lA", "1)", "08t}="]);
    set(r0, "__super__", get(read(clip, "6lA"), "0Uv4{"));
    extend(r0, get(read(clip, "6lA"), "0Uv4{"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "9O*r", null);
    set(r1, "]{1n", null);
    set(r1, "}-B2", function f289() {
      let t1, t2;
      t1 = call(read(clip, "[Zk"), "2wtph", get(this, "6MQB"));
      t2 = read(clip, "}-VbH");
      call(t2, "] r3c", t1);
    });
    set(r1, "[lg6b", function f290() {
      let t1, t2;
      set(get(read(clip, "44{N"), "(K"), "2f,*U", false);
      t1 = call(read(clip, "[Zk"), "5-p,9", get(this, "6MQB"), get(get(this, "+h29)"), "}t7C}"), get(this, "9O*r"));
      t2 = read(clip, "}-VbH");
      call(t2, ",XIj,", t1);
      set(this, "]{1n", true);
      call(this, "9T54");
    });
    set(r1, "0ENPA", function f291() {
      if (!get(this, "]{1n")) {
        call(read(clip, "}-VbH"), "] r3c", get(read(clip, "[Zk"), "]c]II"));
      }
    });
    set(r1, "6MQB", null);
    set(r1, "87vE7(", function f292() {
      let r3, r4, r5, r6, t1, t2, r7;
      callSuperMethod(f292, this, "87vE7(");
      r3 = call(this, " Ab=o");
      set(this, "9O*r", call(read(clip, "Math"), "atan2", get(r3, ")("), get(r3, "((")));
      r4 = call(read(clip, "Math"), "cos", get(this, "9O*r"));
      r5 = call(read(clip, "Math"), "sin", get(this, "9O*r"));
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(get(get(this, "+h29)"), "68")) - amount(get(this, "9O*r")), 3.14);
      t1 = (0 - amount(r6)) / amount(call(read(clip, "Math"), "abs", r6));
      t2 = read(clip, "3Wt");
      r7 = call(t2, "9n6", t1);
      call(get(this, "+h29)"), "8D5}=(", r7);
      if (get(this, "23)u")) {
        return undefined;
      } else if (get(get(read(clip, "44{N"), "(K"), "2f,*U")) {
        call(this, "[lg6b");
      }
    });
    r0 = function f293(r2, r3) {
      let r0, t1;
      call(get(get(read(clip, "44{N"), "(K"), "9P-r"), "push", this);
      set(this, "+h29)", r2);
      set(this, "9O*r", r3);
      set(this, "2VhU6", 10);
      set(get(r2, "-iB="), "_visible", false);
      set(this, "*s};", create(get(read(clip, "9K"), "6Nqp+("), add(get(r2, "(("), get(r2, ")("))));
      set(this, ",G2h;(", call(get(get(read(clip, "44{N"), "(K"), "32"), "*=_p_", "mcDashHole", 0));
      set(get(this, ",G2h;("), "_visible", false);
      set(this, "]_wOC", call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcRoll", get(read(clip, "44{N"), ";bM(2")));
      call(get(this, "]_wOC"), "gotoAndStop", add(get(r2, " iFR-"), 1));
      r0 = 75;
      t1 = get(this, "]_wOC");
      set(get(this, "]_wOC"), "_yscale", 75);
      set(t1, "_xscale", r0);
    };
    write(clip, "7c{K", r0);
    set(r0, "__name__", ["7c{K"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "9O*r", null);
    set(r1, "+h29)", null);
    set(r1, ",G2h;(", null);
    set(r1, "9T54", function f294() {
      call(get(this, "]_wOC"), "removeMovieClip");
      set(get(get(this, "+h29)"), "-iB="), "_visible", true);
      call(get(this, ",G2h;("), "removeMovieClip");
      call(get(get(read(clip, "44{N"), "(K"), "9P-r"), "remove", this);
    });
    set(r1, "]_wOC", null);
    set(r1, "*s};", null);
    set(r1, "2VhU6", null);
    set(r1, "87vE7(", function f295() {
      let t1, t2, r2, t3, t4, r3, r4, r5, r6, r7, r8, t5, s0, r9, r10, r11, r12, r13;
      set(this, "2VhU6", +amount(get(this, "2VhU6")) - 1);
      t1 = amount(call(read(clip, "Math"), "cos", get(this, "9O*r"))) * amount(get(read(clip, "7c{K"), "[c4gL"));
      t2 = read(clip, "3Wt");
      r2 = call(t2, "9n6", t1);
      t3 = amount(call(read(clip, "Math"), "sin", get(this, "9O*r"))) * amount(get(read(clip, "7c{K"), "[c4gL"));
      t4 = read(clip, "3Wt");
      r3 = call(t4, "9n6", t3);
      set(get(this, "+h29)"), "((", add(get(get(this, "+h29)"), "(("), r2));
      set(get(this, "+h29)"), ")(", add(get(get(this, "+h29)"), ")("), r3));
      call(get(this, "+h29)"), "4u=dZ");
      r4 = 16;
      r5 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"));
      call(r5, "rotate", call(read(clip, "Math"), "atan2", r3, r2));
      call(r5, "translate", get(get(this, "+h29)"), "(("), get(get(this, "+h29)"), ")("));
      call(get(get(read(clip, "44{N"), "(K"), "]bJiA"), "draw", get(this, ",G2h;("), r5, null, "erase");
      set(get(this, "]_wOC"), "_x", get(get(this, "+h29)"), "(("));
      set(get(this, "]_wOC"), "_y", get(get(this, "+h29)"), ")("));
      set(get(this, "]_wOC"), "_rotation", call(read(clip, "3Wt"), "random", 360));
      r6 = call(get(get(read(clip, "44{N"), "(K"), "6UOsE("), "copy");
      r7 = 0;
      while (amount(r7) < amount(get(r6, "length"))) {
        turn();
        r8 = get(r6, r7);
        r7 = +amount(r7) + 1;
        t5 = r8 != get(this, "+h29)");
        s0 = t5;
        if (t5) {
          s0 = get(r8, "8]X}5") != get(read(clip, "1V,CZ"), "4{_");
        }
        if (s0) {
          r9 = amount(add(get(r8, "(("), get(get(r8, "0Y-1"), "(("))) - amount(get(get(this, "+h29)"), "(("));
          r10 = amount(add(get(r8, ")("), get(get(r8, "0Y-1"), ")("))) - amount(get(get(this, "+h29)"), ")("));
          r11 = call(read(clip, "Math"), "sqrt", amount(r9) * amount(r9) + amount(r10) * amount(r10));
          if (amount(r11) < amount(get(r8, "]oH")) * 2 + 5) {
            r12 = add(get(this, "9O*r"), (amount(call(get(this, "*s};"), "random", 2)) * 2 - 1) * (1.57 + (amount(call(get(this, "*s};"), "*s};")) * 2 - 1) * 0.3));
            call(r8, "6Zhl_", get(read(clip, "1V,CZ"), "4{_"));
            r13 = 10 + amount(call(get(this, "*s};"), "*s};")) * 10;
            set(r8, "[b", amount(call(read(clip, "Math"), "cos", r12)) * amount(r13));
            set(r8, "]b", amount(call(read(clip, "Math"), "sin", r12)) * amount(r13));
            call(r8, " 5J9-", -40);
          }
        }
      }
      if (get(this, "2VhU6") == 0) {
        call(get(this, "+h29)"), "6Zhl_", get(read(clip, "1V,CZ"), "4{_"));
        call(this, "9T54");
      }
    });
    r0 = function f296() {
      callSuper(f296, this);
      set(this, "}4vse", 0);
      if (get(get(get(read(clip, "44{N"), "(K"), "=7c+G"), "length") == 0) {
        call(this, "*GiQn");
        call(this, "5Hy6b", 0);
      } else {
        set(this, "2VhU6", 30);
      }
    };
    set(read(clip, "6lA"), "4ooDJ", r0);
    set(r0, "__name__", ["6lA", "4ooDJ"]);
    set(r0, "__super__", read(clip, "1*=U"));
    extend(r0, read(clip, "1*=U"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, ";tKJI(", function f297() {
      call(get(this, "+h29)"), "9T54");
      set(this, "+h29)", null);
      set(get(get(get(get(read(clip, "44{N"), "(K"), "77zJB("), " ]55"), get(this, "2h+")), "_visible", true);
      set(this, "2h+", null);
      call(this, "5Hy6b", 0);
    });
    set(r1, "2h+", null);
    set(r1, ")8]v3(", function f298() {
      let r2, r3, r4, r5, r6;
      r2 = 0;
      r3 = 0;
      r4 = 0;
      r5 = get(get(read(clip, "44{N"), "(K"), "=7c+G");
      while (amount(r4) < amount(get(r5, "length"))) {
        turn();
        r6 = get(r5, r4);
        r4 = +amount(r4) + 1;
        r2 = add(r2, get(r6, "(("));
        r3 = add(r3, get(r6, ")("));
      }
      r2 = amount(r2) / amount(get(get(get(read(clip, "44{N"), "(K"), "=7c+G"), "length"));
      r3 = amount(r3) / amount(get(get(get(read(clip, "44{N"), "(K"), "=7c+G"), "length"));
      call(get(read(clip, "44{N"), "(K"), "*tj U", { "((": r2, ")(": r3 });
    });
    set(r1, "4+v1]", function f299() {
      let t1, t2, t3;
      t1 = call(read(clip, "*r"), "*390(", get(this, "2h+"));
      t2 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "18wU*", get(read(clip, "44{N"), ";bM(2"));
      t3 = get(read(clip, "2-F"), "9C5aA");
      set(this, "+h29)", create(t3, t2, t1, true));
        get(get(read(clip, "44{N"), "(K"), "6UOsE(").forEach((cosmo) => set(get(cosmo, "-iB="), "enabled", false));
      call(get(this, "+h29)"), "6Zhl_", get(read(clip, "1V,CZ"), "5)XVG"));
      call(get(this, "+h29)"), "63Oj(");
      call(get(this, "+h29)"), "4u=dZ");
      call(get(read(clip, "44{N"), "(K"), "*tj U", null);
      call(get(read(clip, "44{N"), "(K"), "*L6o7", "Placez-le sur la carte dans la zone " + toText(get(["rouge", "bleue"], get(get(this, "+h29)"), " iFR-"))));
    });
    set(r1, "-aCc2(", function f300() {
      let r2, r3, t1, r4, r5;
      r2 = 0;
      r3 = get(read(clip, "*r"), "{l=R-");
      while (amount(r2) < amount(r3)) {
        turn();
        t1 = r2;
        r2 = +amount(r2) + 1;
        r4 = t1;
        r5 = get(get(get(get(read(clip, "44{N"), "(K"), "77zJB("), " ]55"), r4);
        if (get(r5, "_visible")) {
          set(r5, "onPress", callValue(function f301(v15, v16_6) {
            return function f302() {
              return callValue(v15, v16_6);
            };
          }, callValue(read(clip, "]6=8H("), "==Uf7", this), r4));
          set(r5, "useHandCursor", true);
        }
      }
      r2 = get(["premier", "second", "dernier"], get(get(get(read(clip, "44{N"), "(K"), "=7c+G"), "length"));
      call(get(read(clip, "44{N"), "(K"), "*L6o7", "Choisissez votre " + toText(r2) + " cosmo");
    });
    set(r1, "*GiQn", function f303() {
      let r2;
      r2 = get(get(get(get(read(clip, "*r"), "=+U{8("), get(get(read(clip, "44{N"), "(K"), "-]A")), "8Uuv"), get(get(read(clip, "44{N"), "(K"), " iFR-"));
      set(get(read(clip, "44{N"), "(K"), "3)ZMI", call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcStartPos", get(read(clip, "44{N"), "]}1Yb")));
      set(get(get(read(clip, "44{N"), "(K"), "3)ZMI"), "_x", get(r2, 0));
      set(get(get(read(clip, "44{N"), "(K"), "3)ZMI"), "_y", get(r2, 1));
      call(get(read(clip, "44{N"), "(K"), "*tj U", { "((": amount(get(r2, 0)) * 1, ")(": amount(get(r2, 1)) * 1 });
    });
    set(r1, "5Hy6b", function f304(r2) {
      let r3;
      r3 = get(this, "=kIA");
      if (r3 != 0) {
        if (r3 == 1) {
          call(read(clip, "96nT}"), "7t4B (", get(get(read(clip, "44{N"), "(K"), ";+"), "onPress");
          set(get(get(get(read(clip, "44{N"), "(K"), "77zJB("), "smc"), "onPress", null);
          set(get(get(get(read(clip, "44{N"), "(K"), "77zJB("), "smc"), "useHandCursor", false);
            get(get(read(clip, "44{N"), "(K"), "6UOsE(").forEach((cosmo) => set(get(cosmo, "-iB="), "enabled", true));
        }
      }
      set(this, "=kIA", r2);
      r3 = get(this, "=kIA");
      if (r3 == 0) {
        call(this, "-aCc2(");
      } else if (r3 == 1) {
        call(this, "4+v1]");
      }
    });
    set(r1, "=CJ2", function f305(r2, r3) {
      let r4, r5, r6, r7, r8;
      r4 = call(get(get(read(clip, "44{N"), "(K"), "=7c+G"), "copy");
      call(r4, "pop");
      if (get(r4, "length") != 0) {
        r5 = 0;
        while (amount(r5) < amount(get(r4, "length"))) {
          turn();
          r6 = get(r4, r5);
          r5 = +amount(r5) + 1;
          if (r6 == get(this, "+h29)")) {
            call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "o_O", { "fileName": "Place.hx", "lineNumber": 248, "className": "mod.Place", "methodName": "isIn" });
          }
          r7 = amount(get(r6, "((")) - amount(get(get(this, "+h29)"), "(("));
          r8 = amount(get(r6, ")(")) - amount(get(get(this, "+h29)"), ")("));
          if (amount(call(read(clip, "Math"), "sqrt", amount(r7) * amount(r7) + amount(r8) * amount(r8))) < amount(get(r6, "=s}k]"))) {
            return true;
          }
        }
        return false;
      } else {
        return true;
      }
    });
    set(r1, "}4vse", null);
    set(r1, "==Uf7", function f306(r2) {
      let r3, r4, r5, r6;
      set(this, "2h+", r2);
      r3 = get(get(get(get(read(clip, "44{N"), "(K"), "77zJB("), " ]55"), r2);
      if (amount(r2) > 1) {
        set(r3, "_visible", false);
      }
      r4 = 0;
      r5 = get(get(get(read(clip, "44{N"), "(K"), "77zJB("), " ]55");
      while (amount(r4) < amount(get(r5, "length"))) {
        turn();
        r6 = get(r5, r4);
        r4 = +amount(r4) + 1;
        set(r6, "onPress", callValue(read(clip, "]6=8H("), ";tKJI(", this));
      }
      set(get(get(get(read(clip, "44{N"), "(K"), "77zJB("), "smc"), "onPress", callValue(read(clip, "]6=8H("), ";tKJI(", this));
      set(get(get(get(read(clip, "44{N"), "(K"), "77zJB("), "smc"), "useHandCursor", true);
      set(get(get(get(read(clip, "44{N"), "(K"), "77zJB("), "7diw+"), "filters", []);
      r5 = get(read(clip, "44{N"), "(K");
        if (get(get(r5, "=7c+G"), "length") > 0) {
          call(this, ")8]v3(");
        }
        r4 = get(r5, ",vZ9+");
        if (r4 != null) {
          r6 = [[get(r4, "(("), "=OA", "_x"], [get(r4, ")("), "*OA", "_y"]].map(
            ([place, size, side]) => get(read(clip, "*r"), size) / 2 - place - get(get(r5, "(KA"), side),
          );
          call(r5, "3,W0", ...r6);
        }
        call(this, "5Hy6b", 1);
      if (get(get(read(clip, "44{N"), "(K"), "3)ZMI") != null) {
        r4 = get(get(get(get(read(clip, "*r"), "=+U{8("), get(get(read(clip, "44{N"), "(K"), "-]A")), "8Uuv"), get(get(read(clip, "44{N"), "(K"), " iFR-"));
        set(get(this, "+h29)"), "((", call(read(clip, "3Wt"), "9n6", get(get(get(read(clip, "44{N"), "(K"), "3)ZMI"), "_x")));
        set(get(this, "+h29)"), ")(", call(read(clip, "3Wt"), "9n6", get(get(get(read(clip, "44{N"), "(K"), "3)ZMI"), "_y")));
        call(this, "(xu,m");
      }
    });
    set(r1, "=kIA", null);
    set(r1, "2VhU6", null);
    set(r1, "87vE7(", function f307() {
      let r3;
      callSuperMethod(f307, this, "87vE7(");
      if (get(this, "2VhU6") != null) {
        set(this, "2VhU6", amount(get(this, "2VhU6")) - amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
        if (amount(get(this, "2VhU6")) < 0) {
          set(this, "2VhU6", null);
          call(this, ")8]v3(");
          call(this, "5Hy6b", 0);
        }
      }
      r3 = get(this, "=kIA");
      if (r3 == 0) {
        call(this, "{ZaXa");
      } else if (r3 == 1) {
        call(this, "5FkNr");
      }
    });
    set(r1, "5FkNr", function f308() {
      let r2, t1, s0;
      r2 = get(get(read(clip, "44{N"), "(K"), "77zJB(");
      if (amount(get(get(get(read(clip, "44{N"), "(K"), "-iB="), "_ymouse")) > 15) {
        if (amount(get(r2, "_y")) > -31) {
          set(r2, "_y", add(get(r2, "_y"), amount(get(r2, "_y")) - 1));
        }
      } else {
        set(r2, "_y", amount(get(r2, "_y")) * 0.5);
      }
      call(get(this, "+h29)"), "63Oj(");
      t1 = get(get(this, "+h29)"), ";d3") != null;
      s0 = t1;
      if (t1) {
        s0 = call(this, "=CJ2", get(get(this, "+h29)"), "(("), get(get(this, "+h29)"), ")("));
      }
      if (s0) {
        set(get(get(this, "+h29)"), "-iB="), "_alpha", 100);
        set(get(get(read(clip, "44{N"), "(K"), ";+"), "onPress", callValue(read(clip, "]6=8H("), "(xu,m", this));
        set(get(get(read(clip, "44{N"), "(K"), ";+"), "useHandCursor", true);
      } else {
        set(get(get(this, "+h29)"), "-iB="), "_alpha", 50);
        call(read(clip, "96nT}"), "7t4B (", get(get(read(clip, "44{N"), "(K"), ";+"), "onPress");
        set(get(get(read(clip, "44{N"), "(K"), ";+"), "useHandCursor", false);
      }
      if (!(amount(get(r2, "_y")) > -31)) {
        call(get(read(clip, "44{N"), "(K"), " n9pD(");
      }
    });
    set(r1, "{ZaXa", function f309() {
      let t1, t2, r2;
      set(this, "}4vse", amount(add(get(this, "}4vse"), 0.05)) % 1);
      t1 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "82z7S", get(this, "}4vse"));
      t2 = get(get(read(clip, "9K"), "53kZ-("), "0[Y");
      r2 = call(t2, "4bfMH(", t1);
      set(get(get(read(clip, "44{N"), "(K"), "77zJB("), "_y", amount(get(get(get(read(clip, "44{N"), "(K"), "77zJB("), "_y")) * 0.5);
      set(get(get(get(read(clip, "44{N"), "(K"), "77zJB("), "7diw+"), "filters", []);
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(get(get(read(clip, "44{N"), "(K"), "77zJB("), "7diw+"), 2, 255, r2);
      set(get(get(read(clip, "44{N"), "(K"), "3)ZMI"), "_rotation", +amount(get(get(get(read(clip, "44{N"), "(K"), "3)ZMI"), "_rotation")) + 1);
      set(get(get(read(clip, "44{N"), "(K"), "3)ZMI"), "filters", []);
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(get(read(clip, "44{N"), "(K"), "3)ZMI"), 2, 4, r2);
    });
    set(r1, "(xu,m", function f310() {
      let t1, t2, t3, t4;
      t1 = call(read(clip, "[Zk"), "4ooDJ", get(this, "2h+"), get(get(this, "+h29)"), "(("), get(get(this, "+h29)"), ")("));
      t2 = read(clip, "}-VbH");
      call(t2, "] r3c", t1);
      call(get(this, "+h29)"), "9T54");
      set(this, "+h29)", null);
      call(this, "5Hy6b", 2);
      if (get(get(get(read(clip, "44{N"), "(K"), "2cCh;("), "length") == get(read(clip, "*r"), "{KkT-(")) {
        t3 = call(read(clip, "[Zk"), " hs39");
        t4 = read(clip, "}-VbH");
        call(t4, "] r3c", t3);
      }
      set(get(get(read(clip, "44{N"), "(K"), "77zJB("), "_y", -31);
      call(read(clip, "}-VbH"), ";ptpb");
    });
    r0 = function f311(r3) {
      let r4;
      r4 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcShot", get(read(clip, "44{N"), "[h3bA"));
      call(r4, "gotoAndStop", add(r3, 1));
      call(get(get(read(clip, "44{N"), "(K"), "9P-r"), "push", this);
      callSuper(f311, this, r4);
      set(this, "9(vs0", get(get(read(clip, "44{N"), "(K"), "{sl3G"));
      set(this, "=FOGM", 30);
      set(this, "]oH", 0);
      set(this, "}Yax5", 30);
      set(this, "+dfR*", 0);
      set(this, "(KpGn", 0);
      set(this, ")DsE9(", 10);
      set(this, "5[IS9(", 10);
      set(this, "=+(5B", 6);
      set(this, "*]Q5}", 1);
      set(this, "-fRSr", true);
      call(this, "*xMf7(", 3);
      set(get(read(clip, "44{N"), "(K"), "8+CR4", true);
    };
    set(read(clip, "2-F"), "[Ygl7", r0);
    set(r0, "__name__", ["2-F", "[Ygl7"]);
    set(r0, "__super__", get(read(clip, "2-F"), ",v0X"));
    extend(r0, get(read(clip, "2-F"), ",v0X"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "9O*r", null);
    set(r1, "*ZwYT", null);
    set(r1, "39*", null);
    set(r1, "]kQP0(", null);
    set(r1, "*]Q5}", null);
    set(r1, "+dfR*", null);
    set(r1, "-=6b3", null);
    set(r1, "=FOGM", null);
    set(r1, ";-[;H", function f312() {
      let r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, t1, r12, r13, r14, r15, r16, t2, t3, r17, t4, t5, t6, t7, t8, t9, t10, t11;
      label1: {
        r2 = call(get(read(clip, "44{N"), "(K"), "6sid1", get(this, "(("), get(this, ")("), get(this, "*]Q5}"), get(this, "5[IS9("), get(this, "=+(5B"), get(this, "+dfR*"), get(this, " F)p"));
        r3 = true;
        if (get(this, "=c2cC(")) {
          r4 = 0;
          for (;;) {
            turn();
            if (amount(r4) < amount(get(r2, "length"))) {
              r5 = get(r2, r4);
              r4 = +amount(r4) + 1;
              call(r5, "15NH1", true);
            } else {
              break label1;
            }
          }
        }
      }
      r4 = 0;
      r5 = get(this, "39*");
      while (amount(r4) < amount(get(r5, "length"))) {
        turn();
        r6 = get(r5, r4);
        r4 = +amount(r4) + 1;
        r7 = r6;
        if (r7 == 2) {
          r8 = 60;
          if (call(read(clip, "}-VbH"), "9UeAW")) {
            r8 = 0;
          }
          r9 = 0;
          while (amount(r9) < amount(r8)) {
            turn();
            t7 = r9;
            r9 = +amount(r9) + 1;
            r10 = t7;
            r11 = amount(r10) / amount(r8) * 6.28;
            r12 = amount(call(read(clip, "Math"), "random")) * amount(get(this, "5[IS9("));
            t8 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "partHeal", get(read(clip, "44{N"), "5;OW;"));
            t9 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
            r13 = create(t9, t8);
            set(r13, "((", add(get(this, "(("), amount(call(read(clip, "Math"), "cos", r11)) * amount(r12)));
            set(r13, ")(", add(get(this, ")("), amount(call(read(clip, "Math"), "sin", r11)) * amount(r12)));
            set(r13, "(KpGn", 0.01 + amount(call(read(clip, "Math"), "random")) * 0.05);
            t10 = add(call(read(clip, "3Wt"), "random", get(get(r13, "-iB="), "_totalframes")), 1);
            t11 = get(r13, "-iB=");
            call(t11, "gotoAndPlay", t10);
            set(r13, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 10);
            set(r13, "849kV", 0);
            call(r13, "4u=dZ");
          }
          call(get(read(clip, "44{N"), "(K"), "5Aucj", get(this, "(("), get(this, ")("), amount(get(this, "5[IS9(")) * 2, "mcSphereGrow");
        } else if (r7 == 3) {
          r8 = 15;
          if (call(read(clip, "}-VbH"), "9UeAW")) {
            r8 = 0;
          }
          r9 = 0;
          while (amount(r9) < amount(r8)) {
            turn();
            t4 = r9;
            r9 = +amount(r9) + 1;
            r10 = t4;
            r11 = amount(r10) / amount(r8) * 6.28;
            r12 = 1 - amount(add(r10, call(read(clip, "Math"), "random"))) * 6 / amount(r8) % 1;
            r13 = amount(r12) * (amount(get(this, "5[IS9(")) - 30);
            r14 = amount(r12) * 5;
            r15 = call(read(clip, "Math"), "cos", r11);
            r16 = call(read(clip, "Math"), "sin", r11);
            t5 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "partGaz", get(read(clip, "44{N"), "5;OW;"));
            t6 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
            r17 = create(t6, t5);
            set(r17, "((", add(get(this, "(("), amount(r15) * amount(r13)));
            set(r17, ")(", add(get(this, ")("), amount(r16) * amount(r13)));
            set(r17, "[b", amount(r15) * amount(r14));
            set(r17, "]b", amount(r16) * amount(r14));
            set(r17, "6b", (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 2);
            set(r17, "(KpGn", 0.01 + amount(call(read(clip, "Math"), "random")) * 0.05);
            call(r17, "3BjX_", 80 + (1 - amount(r12)) * 40);
            set(r17, "+{eA+", 0.9);
            set(r17, "849kV", 0);
            set(r17, ";)bt5", amount(r12) * 12 - 3);
            set(get(r17, "-iB="), "_visible", false);
            call(get(r17, "-iB="), "stop");
            call(r17, "4u=dZ");
          }
        } else if (r7 == 4) {
          r8 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcMiniImpact", get(read(clip, "44{N"), "5;OW;"));
          set(r8, "_x", get(this, "(("));
          set(r8, "_y", get(this, ")("));
          set(r8, "blendMode", "add");
          r9 = 15;
          r10 = 3;
          if (call(read(clip, "}-VbH"), "9UeAW")) {
            r9 = 0;
          }
          r11 = 0;
          while (amount(r11) < amount(r9)) {
            turn();
            t1 = r11;
            r11 = +amount(r11) + 1;
            r12 = t1;
            r13 = amount(r12) / amount(r9) * 6.28;
            r14 = amount(call(read(clip, "Math"), "random")) * 2;
            r15 = call(read(clip, "Math"), "cos", r13);
            r16 = call(read(clip, "Math"), "sin", r13);
            t2 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "partPix", get(read(clip, "44{N"), "5;OW;"));
            t3 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
            r17 = create(t3, t2);
            set(r17, "((", add(get(this, "(("), amount(r15) * amount(r14) * amount(r10)));
            set(r17, ")(", add(get(this, ")("), amount(r16) * amount(r14) * amount(r10)));
            set(r17, "[b", amount(r15) * amount(r14));
            set(r17, "]b", amount(r16) * amount(r14));
            set(r17, "2VhU6", 10 + amount(call(read(clip, "Math"), "random")) * 20);
            set(r17, "(KpGn", 0.03 + amount(call(read(clip, "Math"), "random")) * 0.03);
            call(r17, "4u=dZ");
            set(r17, "+{eA+", 0.9);
            call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(r17, "-iB="), get(this, "]kQP0("));
          }
        } else if (r7 == 5) {
          if (!call(read(clip, "}-VbH"), "9UeAW")) {
            r8 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcGunShot2", get(read(clip, "44{N"), "5;OW;"));
            set(r8, "_x", get(this, "(("));
            set(r8, "_y", get(this, ")("));
            set(r8, "_rotation", amount(get(this, "9O*r")) / 0.0174);
            r3 = false;
          }
        }
      }
      if (get(this, "}T;p")) {
        call(get(read(clip, "44{N"), "(K"), "7wWVC(", get(this, "(("), get(this, ")("), get(this, ")DsE9("), r3);
      }
      call(this, "0ENPA");
    });
    set(r1, "5=6-", function f313(r2, r3) {
      if (r3 == null) {
        r3 = call(read(clip, "Math"), "sqrt", amount(get(this, "[b")) * amount(get(this, "[b")) + amount(get(this, "]b")) * amount(get(this, "]b")));
      }
      if (r2 == null) {
        r2 = call(read(clip, "Math"), "atan2", get(this, "]b"), get(this, "[b"));
      }
      set(this, "[b", amount(call(read(clip, "Math"), "cos", r2)) * amount(r3) * amount(get(this, "}Yax5")));
      set(this, "]b", amount(call(read(clip, "Math"), "sin", r2)) * amount(r3) * amount(get(this, "}Yax5")));
    });
    set(r1, "{SxlZ", null);
    set(r1, " F)p", null);
    set(r1, "}T;p", null);
    set(r1, "[hE{6", null);
    set(r1, "-fRSr", null);
    set(r1, "=c2cC(", null);
    set(r1, "7F3{;(", null);
    set(r1, "1y-)(", null);
    set(r1, "-p,3a", function f314(r2, r3, r4) {
      let r5, t1, t2, t3, r6;
      r5 = add(get(this, "9O*r"), 3.14);
      if (r3 == null) {
        r3 = 1;
      }
      if (r4 == null) {
        r4 = 0;
      }
      if (get(this, "*ZwYT") == null) {
        set(this, "*ZwYT", 0);
      }
      t1 = get(this, "*ZwYT");
      set(this, "*ZwYT", +amount(get(this, "*ZwYT")) + 1);
      if (t1 != r3) {
        return null;
      } else {
        set(this, "*ZwYT", 0);
        t2 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", r2, get(read(clip, "44{N"), "8OItb"));
        t3 = get(get(read(clip, "9K"), "53kZ-("), ",v0X");
        r6 = create(t3, t2);
        set(r6, "((", add(get(this, "(("), amount(call(read(clip, "Math"), "cos", r5)) * amount(r4)));
        set(r6, ")(", add(get(this, ")("), amount(call(read(clip, "Math"), "sin", r5)) * amount(r4)));
        return r6;
      }
    });
    set(r1, "9T54", function f315() {
      set(get(read(clip, "44{N"), "(K"), "8+CR4", false);
      call(get(get(read(clip, "44{N"), "(K"), "9P-r"), "remove", this);
      callSuperMethod(f315, this, "9T54");
    });
    set(r1, ";Sxys", null);
    set(r1, "]NoIC", null);
    set(r1, "09uM1(", function f316(r3, r4) {
      set(this, "9O*r", call(read(clip, "Math"), "atan2", get(this, "]b"), get(this, "[b")));
      callSuperMethod(f316, this, "09uM1(", r3, r4);
      if (get(this, "[hE{6")) {
        call(get(read(clip, "44{N"), "(K"), "*tj U", this);
      }
      if (get(this, "{SxlZ")) {
        if (call(get(read(clip, "44{N"), "(K"), ",ktcJ(", add(get(this, "(("), r3), add(get(this, ")("), r4))) {
          set(this, ";d3", call(read(clip, "*r"), "(qrj+", r3, r4));
          call(this, "{(g}5");
          return undefined;
        } else {
          call(this, " -y{=(", get(this, "7]{Om"));
          set(this, "7]{Om", amount(get(this, "7]{Om")) * amount(get(this, "+y2a0(")));
          return undefined;
        }
      } else {
        set(this, "]kQP0(", call(get(get(this, "9(vs0"), "]bJiA"), "getPixel32", add(get(this, "(("), r3), add(get(this, ")("), r4)));
        call(this, ";-[;H");
        set(this, ")9 9", 0);
      }
    });
    set(r1, "{BxJE(", function f317() {
      set(this, "9O*r", call(read(clip, "Math"), "atan2", get(this, "]b"), get(this, "[b")));
      set(get(this, "-iB="), "_rotation", amount(get(this, "9O*r")) / 0.0174);
    });
    set(r1, "5[IS9(", null);
    set(r1, "=+(5B", null);
    set(r1, ")DsE9(", null);
    set(r1, "]oH", null);
    set(r1, "0ENPA", function f318() {
      set(this, "-=6b3", get(this, "=FOGM"));
      set(this, "39*", []);
      call(get(this, "-iB="), "removeMovieClip");
      call(get(this, "4(CsC("), "removeMovieClip");
      set(this, "4(CsC(", null);
    });
    set(r1, " -y{=(", function f319(r2) {
      set(this, "7]{Om", r2);
      set(this, "6b", (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r2));
    });
    set(r1, "}Yax5", null);
    set(r1, "7]{Om", null);
    set(r1, "{(g}5", function f320() {
      let r2, r3, t1, t2, r4, r5, r6, t3, r7, r8, r9, r10;
      r2 = call(this, "}Q)0u");
      r3 = call(read(clip, "Math"), "sqrt", amount(get(this, "[b")) * amount(get(this, "[b")) + amount(get(this, "]b")) * amount(get(this, "]b")));
      t1 = call(read(clip, "Math"), "min", r3, 8);
      t2 = read(clip, "3Wt");
      r4 = call(t2, "9n6", t1);
      r5 = call(read(clip, "Math"), "min", amount(r3) * 0.2, 2);
      r6 = 0;
      while (amount(r6) < amount(r4)) {
        turn();
        t3 = r6;
        r6 = +amount(r6) + 1;
        r7 = t3;
        r8 = call(this, "0DE(a", r2);
        r9 = add(r2, (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 1.57);
        r10 = 0.2 + amount(call(read(clip, "Math"), "random")) * amount(r5);
        set(r8, "[b", amount(call(read(clip, "Math"), "cos", r9)) * amount(r10));
        set(r8, "]b", amount(call(read(clip, "Math"), "sin", r9)) * amount(r10));
        set(r8, "(KpGn", amount(get(r8, "(KpGn")) * 1.2);
        set(r8, "2VhU6", add(get(r8, "2VhU6"), 3));
      }
      set(this, "[b", 0);
      set(this, "]b", 0);
      set(this, "(KpGn", 0);
      set(this, "6b", 0);
      set(this, ")9 9", 0);
    });
    set(r1, "2VhU6", null);
    set(r1, "87vE7(", function f321() {
      let r2, r3;
      if (get(this, "1y-)(")) {
        set(this, "[b", add(get(this, "[b"), get(get(read(clip, "44{N"), "(K"), " 94E")));
      }
      if (get(this, "6b") != null) {
        set(get(this, "-iB="), "_rotation", add(get(get(this, "-iB="), "_rotation"), get(this, "6b")));
      }
      if (get(this, "-=6b3") == null) {
        call(this, ",D2");
        if (get(this, "-fRSr")) {
          call(this, "{BxJE(");
        }
        if (amount(get(this, ")(")) > amount(add(get(get(read(clip, "44{N"), "(K"), "7WC+N"), 30))) {
          call(this, "9T54");
        } else if (get(this, "2VhU6") != null) {
          set(this, "2VhU6", +amount(get(this, "2VhU6")) - 1);
          if (get(this, "2VhU6") == 30) {
            call(get(get(this, "-iB="), "smc"), "gotoAndPlay", "blink");
          }
          if (get(this, "2VhU6") == 3) {
            call(get(get(this, "-iB="), "smc"), "gotoAndPlay", "explode");
          }
          if (get(this, "2VhU6") == 0) {
            if (get(this, "7F3{;(")) {
              call(this, ";-[;H");
            } else {
              call(this, "9T54");
            }
          }
        }
      } else {
        set(this, "-=6b3", +amount(get(this, "-=6b3")) - 1);
        if (amount(get(this, "-=6b3")) < 0) {
          call(this, "9T54");
        }
      }
      if (get(this, ";Sxys") != null) {
        r2 = amount(get(this, "((")) - amount(get(get(this, ";Sxys"), "(("));
        r3 = amount(get(this, ")(")) - amount(get(get(this, ";Sxys"), ")("));
        if (get(this, "]NoIC") == null) {
          set(this, "]NoIC", call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "mcGunShot", get(read(clip, "44{N"), " EJO9")));
          set(get(this, "]NoIC"), "_x", get(get(this, ";Sxys"), "(("));
          set(get(this, "]NoIC"), "_y", get(get(this, ";Sxys"), ")("));
        }
        set(get(this, "]NoIC"), "_xscale", call(read(clip, "Math"), "sqrt", amount(r2) * amount(r2) + amount(r3) * amount(r3)));
        set(get(this, "]NoIC"), "_rotation", amount(call(read(clip, "Math"), "atan2", r3, r2)) / 0.0174);
      }
      call(this, "((HdS");
    });
    set(r1, "((HdS", function f322() {
      let r2, r3, r4, r5, r6;
      if (call(read(clip, "}-VbH"), "9UeAW")) {
        return undefined;
      } else {
        r2 = 0;
        r3 = get(this, "39*");
        while (amount(r2) < amount(get(r3, "length"))) {
          turn();
          r4 = get(r3, r2);
          r2 = +amount(r2) + 1;
          r5 = r4;
          if (r5 == 0) {
            r6 = call(this, "-p,3a", "partSmoke2", 1, add(get(this, "]oH"), 6));
            if (r6 != null) {
              set(r6, "6b", (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 1.5);
              call(r6, "4u=dZ");
              set(get(r6, "-iB="), "blendMode", "add");
              set(r6, ",DBRf", 20);
              set(r6, "2VhU6", 20);
              set(get(r6, "-iB="), "_rotation", call(read(clip, "3Wt"), "random", 360));
            }
          } else if (r5 == 1) {
            r6 = call(this, "-p,3a", "partBurn", 1, add(get(this, "]oH"), 6));
            if (r6 != null) {
              set(r6, "6b", (amount(call(read(clip, "Math"), "random")) * 2 - 1) * 1.5);
              call(r6, "4u=dZ");
              set(r6, "2VhU6", 20);
              set(get(r6, "-iB="), "_rotation", call(read(clip, "3Wt"), "random", 360));
            }
          } else if (r5 == 6) {
            r6 = call(get(get(read(clip, "44{N"), "(K"), "6QA"), "*=_p_", "queueGrenade", get(read(clip, "44{N"), " EJO9"));
            set(r6, "_x", get(this, "(("));
            set(r6, "_y", get(this, ")("));
          }
        }
      }
    });
    set(r1, "6b", null);
    r0 = get(read(clip, "[8X6+"), "7]AJ");
    call(r0, "__init", clip);
    set(r0, "__res", {});
    try {
      set(read(clip, "[8X6+"), "MovieClip", get(read(clip, "_global"), "MovieClip"));
      set(read(clip, "[8X6+"), "TextField", get(read(clip, "_global"), "TextField"));
      set(get(read(clip, "[8X6+"), "text"), "StyleSheet", get(get(read(clip, "_global"), "TextField"), "StyleSheet"));
      set(read(clip, "[8X6+"), "Key", get(read(clip, "_global"), "Key"));
      call(get(read(clip, "[8X6+"), "Key"), "addListener", get(read(clip, "[8X6+"), "Key"));
      write(clip, "__eval", function f323(r2) {
        return read(clip, r2);
      });
      set(read(clip, "[8X6+"), "NetConnection", get(read(clip, "_global"), "NetConnection"));
      set(read(clip, "[8X6+"), "Color", get(read(clip, "_global"), "Color"));
      set(read(clip, "[8X6+"), "SharedObject", get(read(clip, "_global"), "SharedObject"));
      set(read(clip, "[8X6+"), "TextFormat", get(read(clip, "_global"), "TextFormat"));
      set(read(clip, "[8X6+"), "Stage", get(read(clip, "_global"), "Stage"));
      set(read(clip, "[8X6+"), "TextSnapshot", get(read(clip, "_global"), "TextSnapshot"));
      set(read(clip, "[8X6+"), "Mouse", get(read(clip, "_global"), "Mouse"));
      call(get(read(clip, "[8X6+"), "Mouse"), "addListener", get(read(clip, "[8X6+"), "Mouse"));
      set(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7(", create(read(clip, "Array")));
      set(read(clip, "*r"), "{l=R-", 1);
      set(read(clip, "*r"), "{KkT-(", 3);
      set(read(clip, "*r"), "2jxO", 20);
      set(read(clip, "*r"), "1Ju-2", 50);
      set(read(clip, "*r"), "(o+od", [0.15, 0.024]);
      set(read(clip, "*r"), "*e[", [[1, 0], [0, 1], [-1, 0], [0, -1]]);
      set(read(clip, "*r"), "5Bh_", 1);
      set(read(clip, "*r"), "=OA", 300);
      set(read(clip, "*r"), "*OA", 300);
      set(read(clip, "*r"), "7)vgI(", 0);
      set(read(clip, "*r"), "=+U{8(", [{ "}FGV8": 800, "9Cw4q": 685, "6MQB": 0, "8Uuv": [[300, 280], [495, 185]] }, { "}FGV8": 1000, "9Cw4q": 700, "6MQB": 0, "8Uuv": [[200, 266], [800, 260]] }, { "}FGV8": 800, "9Cw4q": 600, "6MQB": 1, "8Uuv": [[178, 308], [632, 256]] }, { "}FGV8": 800, "9Cw4q": 600, "6MQB": 0, "8Uuv": [[238, 314], [546, 320]] }, { "}FGV8": 600, "9Cw4q": 600, "6MQB": 1, "8Uuv": [[130, 330], [458, 334]] }, { "}FGV8": 920, "9Cw4q": 886, "6MQB": 0, "8Uuv": [[230, 537], [700, 515]] }, { "}FGV8": 600, "9Cw4q": 600, "6MQB": 1, "8Uuv": [[68, 144], [464, 434]] }]);
      set(read(clip, "*r"), ")lZw1", [[get(read(clip, "[Qk"), "-Y=U"), get(read(clip, "[Qk"), "+q5g5"), get(read(clip, "[Qk"), "7rzWv"), get(read(clip, "[Qk"), "(j]Nr"), get(read(clip, "[Qk"), "0FzW")], [get(read(clip, "[Qk"), "-Y=U"), get(read(clip, "[Qk"), "(hb"), get(read(clip, "[Qk"), " M2U"), get(read(clip, "[Qk"), "0FzW")], [get(read(clip, "[Qk"), "-Y=U"), get(read(clip, "[Qk"), "7rzWv"), get(read(clip, "[Qk"), "7Tr"), get(read(clip, "[Qk"), "2{{V"), get(read(clip, "[Qk"), ",]rPL"), get(read(clip, "[Qk"), "0FzW")], [get(read(clip, "[Qk"), "-Y=U"), get(read(clip, "[Qk"), "(hb"), get(read(clip, "[Qk"), "3D(98"), get(read(clip, "[Qk"), ",4b"), get(read(clip, "[Qk"), "{GD*t"), get(read(clip, "[Qk"), "0FzW")], [get(read(clip, "[Qk"), "-Y=U"), get(read(clip, "[Qk"), "7rzWv"), get(read(clip, "[Qk"), "1U9aA"), get(read(clip, "[Qk"), "0FzW")], [get(read(clip, "[Qk"), "-Y=U"), get(read(clip, "[Qk"), "7rzWv"), get(read(clip, "[Qk"), "-cvRJ("), get(read(clip, "[Qk"), ",4b"), get(read(clip, "[Qk"), "0FzW")]]);
      set(read(clip, "}]zS"), "*A368(", ["Mouvement", "Passer son tour", "Capsule antibiotique", "Mine", "Pistolet", "Grenade epidermique", "Canon explosif", "Frappe aerienne", "Epee", "Missile medical", "Bombe a gaz", "Piqure", "Belier", "Fusil a impulsion cutanee", "Couverture"]);
      set(read(clip, "}]zS"), "1T;*8(", ["Pour déplacer ou faire sauter votre cosmo.", "Passe au cosmo suivant, si vous ne voulez plus agir pour ce tour.", "Tire un obus soumis aux conditions du vent. Dégâts moyens.", "Pose une mine invisible pour votre adversaire.", "Dégâts faibles mais il est possible de se repositionner après chaque tir.", "Dégâts élevés dans une large zone mais elle n'est pas précise.", "Un seul obus pour cette arme terrifiante. Ne le gâchez pas !", "Touche un cosmo à découvert au début de votre prochain tour.", "Inflige de gros dégâts aux cosmos face à vous.", "A son impact, tous les cosmos voisins sont soignés.", "Elle libère un gaz nocif qui empoisonne les cosmos dans un grand rayon d'action.", "La piqûre soigne un cosmo face à vous.", "Le cosmo se jette en avant, détruisant tout sur son passage.", "Rapide et précis, ses dégâts sont faibles.", "Votre cosmo tirera sur tout ce qui est à sa portée."]);
      set(get(read(clip, "2-F"), "9C5aA"), "=LT1((", 1);
      set(get(read(clip, "2-F"), "9C5aA"), "7ll[K", 20);
      set(get(read(clip, "2-F"), "9C5aA"), "1B)SZ", [16711680, 255]);
      set(get(read(clip, "2-F"), "9C5aA"), "7NOd4(", 200);
      set(read(clip, "44{N"), ")=R;3", false);
      set(read(clip, "44{N"), "*QVI=", true);
      set(read(clip, "44{N"), "4MvcB", 0);
      set(read(clip, "44{N"), "3O*F2", 1);
      set(read(clip, "44{N"), "[V{(6", 2);
      set(read(clip, "44{N"), "8OItb", 0);
      set(read(clip, "44{N"), "]}1Yb", 1);
      set(read(clip, "44{N"), " EJO9", 2);
      set(read(clip, "44{N"), "1Cnv7", 3);
      set(read(clip, "44{N"), "]6Ya8", 4);
      set(read(clip, "44{N"), ";bM(2", 5);
      set(read(clip, "44{N"), "[h3bA", 7);
      set(read(clip, "44{N"), "5;OW;", 9);
      set(read(clip, "44{N"), "9LDib", 10);
      set(read(clip, "44{N"), "4z(X2", 11);
      set(read(clip, "7c{K"), "[c4gL", 16);
    } catch (error) {
      r0 = caught(error);
      call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
    }
  },
];

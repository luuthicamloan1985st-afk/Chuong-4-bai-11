const DEFAULT_EXAMS = [
  {
    id: "de-bai-11",
    lessonId: "bai-11",
    titleVi: "Đề Bài 11: Tích vô hướng của hai vectơ (Song ngữ Việt – Anh)",
    titleEn: "Assignment Lesson 11: The Dot Product of Two Vectors (Bilingual)",
    mc12: [
      {
        level: "NB",
        vi: "Cho hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ đều khác $\\overrightarrow{0}$. Khẳng định nào sau đây đúng?",
        en: "Given two nonzero vectors $\\overrightarrow{u}$ and $\\overrightarrow{v}$. Which statement is true?",
        optionsVi: [
          "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|\\cos(\\overrightarrow{u}, \\overrightarrow{v})$",
          "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|\\sin(\\overrightarrow{u}, \\overrightarrow{v})$",
          "$\\overrightarrow{u} \\cdot \\overrightarrow{v}$ là một vectơ",
          "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0 \\Leftrightarrow \\overrightarrow{u}$ và $\\overrightarrow{v}$ cùng hướng"
        ],
        optionsEn: [
          "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|\\cos(\\overrightarrow{u}, \\overrightarrow{v})$",
          "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|\\sin(\\overrightarrow{u}, \\overrightarrow{v})$",
          "$\\overrightarrow{u} \\cdot \\overrightarrow{v}$ is a vector",
          "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0 \\Leftrightarrow \\overrightarrow{u}$ and $\\overrightarrow{v}$ have the same direction"
        ],
        answer: 0,
        expVi: "Tích vô hướng của hai vectơ khác $\\overrightarrow{0}$ là số thực $\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}||\\overrightarrow{v}|\\cos(\\overrightarrow{u}, \\overrightarrow{v})$.",
        expEn: "The dot product of two nonzero vectors is the scalar $|\\overrightarrow{u}||\\overrightarrow{v}|\\cos(\\overrightarrow{u}, \\overrightarrow{v})$."
      },
      {
        level: "NB",
        vi: "Trong mặt phẳng tọa độ $Oxy$, cho $\\overrightarrow{a} = (x_1; y_1)$ và $\\overrightarrow{b} = (x_2; y_2)$. Tích vô hướng $\\overrightarrow{a} \\cdot \\overrightarrow{b}$ bằng:",
        en: "In the $Oxy$ plane, given $\\overrightarrow{a} = (x_1; y_1)$ and $\\overrightarrow{b} = (x_2; y_2)$. Find $\\overrightarrow{a} \\cdot \\overrightarrow{b}$:",
        optionsVi: [
          "$x_1x_2 + y_1y_2$",
          "$x_1y_2 - x_2y_1$",
          "$x_1y_1 + x_2y_2$",
          "$(x_1 + x_2)(y_1 + y_2)$"
        ],
        optionsEn: [
          "$x_1x_2 + y_1y_2$",
          "$x_1y_2 - x_2y_1$",
          "$x_1y_1 + x_2y_2$",
          "$(x_1 + x_2)(y_1 + y_2)$"
        ],
        answer: 0,
        expVi: "Biểu thức tọa độ của tích vô hướng là $\\overrightarrow{a} \\cdot \\overrightarrow{b} = x_1x_2 + y_1y_2$.",
        expEn: "In coordinates, $\\overrightarrow{a} \\cdot \\overrightarrow{b} = x_1x_2 + y_1y_2$."
      },
      {
        level: "NB",
        vi: "Trong mặt phẳng tọa độ $Oxy$, điều kiện để hai vectơ $\\overrightarrow{u} = (x_1; y_1)$ và $\\overrightarrow{v} = (x_2; y_2)$ vuông góc với nhau là:",
        en: "In the $Oxy$ plane, two vectors $\\overrightarrow{u} = (x_1; y_1)$ and $\\overrightarrow{v} = (x_2; y_2)$ are perpendicular if and only if:",
        optionsVi: [
          "$x_1x_2 + y_1y_2 = 0$",
          "$x_1y_2 - x_2y_1 = 0$",
          "$x_1x_2 - y_1y_2 = 0$",
          "$x_1 + x_2 = y_1 + y_2$"
        ],
        optionsEn: [
          "$x_1x_2 + y_1y_2 = 0$",
          "$x_1y_2 - x_2y_1 = 0$",
          "$x_1x_2 - y_1y_2 = 0$",
          "$x_1 + x_2 = y_1 + y_2$"
        ],
        answer: 0,
        expVi: "$\\overrightarrow{u} \\perp \\overrightarrow{v} \\Leftrightarrow \\overrightarrow{u} \\cdot \\overrightarrow{v} = 0 \\Leftrightarrow x_1x_2 + y_1y_2 = 0$.",
        expEn: "$\\overrightarrow{u} \\perp \\overrightarrow{v} \\Leftrightarrow \\overrightarrow{u} \\cdot \\overrightarrow{v} = 0 \\Leftrightarrow x_1x_2 + y_1y_2 = 0$."
      },
      {
        level: "NB",
        vi: "Cho hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ cùng hướng và đều khác $\\overrightarrow{0}$. Tích vô hướng $\\overrightarrow{a} \\cdot \\overrightarrow{b}$ bằng:",
        en: "Given two nonzero vectors $\\overrightarrow{a}$ and $\\overrightarrow{b}$ in the same direction. Find $\\overrightarrow{a} \\cdot \\overrightarrow{b}$:",
        optionsVi: [
          "$|\\overrightarrow{a}| \\cdot |\\overrightarrow{b}|$",
          "$-|\\overrightarrow{a}| \\cdot |\\overrightarrow{b}|$",
          "$0$",
          "$|\\overrightarrow{a}| + |\\overrightarrow{b}|$"
        ],
        optionsEn: [
          "$|\\overrightarrow{a}| \\cdot |\\overrightarrow{b}|$",
          "$-|\\overrightarrow{a}| \\cdot |\\overrightarrow{b}|$",
          "$0$",
          "$|\\overrightarrow{a}| + |\\overrightarrow{b}|$"
        ],
        answer: 0,
        expVi: "Khi $\\overrightarrow{a}, \\overrightarrow{b}$ cùng hướng thì $(\\overrightarrow{a}, \\overrightarrow{b}) = 0^\\circ \\Rightarrow \\cos 0^\\circ = 1 \\Rightarrow \\overrightarrow{a} \\cdot \\overrightarrow{b} = |\\overrightarrow{a}||\\overrightarrow{b}|$.",
        expEn: "When $\\overrightarrow{a}, \\overrightarrow{b}$ have the same direction, $(\\overrightarrow{a}, \\overrightarrow{b}) = 0^\\circ$, so $\\overrightarrow{a} \\cdot \\overrightarrow{b} = |\\overrightarrow{a}||\\overrightarrow{b}|$."
      },
      {
        level: "TH",
        vi: "Trong mặt phẳng tọa độ $Oxy$, cho $\\overrightarrow{a} = (-3; 1)$ và $\\overrightarrow{b} = (2; 6)$. Góc giữa hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ bằng:",
        en: "In $Oxy$, given $\\overrightarrow{a} = (-3; 1)$ and $\\overrightarrow{b} = (2; 6)$. Find the angle between $\\overrightarrow{a}$ and $\\overrightarrow{b}$:",
        optionsVi: ["$90^\\circ$", "$45^\\circ$", "$60^\\circ$", "$120^\\circ$"],
        optionsEn: ["$90^\\circ$", "$45^\\circ$", "$60^\\circ$", "$120^\\circ$"],
        answer: 0,
        expVi: "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = (-3)(2) + 1(6) = 0 \\Rightarrow (\\overrightarrow{a}, \\overrightarrow{b}) = 90^\\circ$.",
        expEn: "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = -6 + 6 = 0 \\Rightarrow (\\overrightarrow{a}, \\overrightarrow{b}) = 90^\\circ$."
      },
      {
        level: "TH",
        vi: "Trong mặt phẳng tọa độ $Oxy$, cho $\\overrightarrow{a} = (3; 1)$ và $\\overrightarrow{b} = (2; 4)$. Góc giữa hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ bằng:",
        en: "In $Oxy$, given $\\overrightarrow{a} = (3; 1)$ and $\\overrightarrow{b} = (2; 4)$. Find the angle between $\\overrightarrow{a}$ and $\\overrightarrow{b}$:",
        optionsVi: ["$45^\\circ$", "$30^\\circ$", "$60^\\circ$", "$135^\\circ$"],
        optionsEn: ["$45^\\circ$", "$30^\\circ$", "$60^\\circ$", "$135^\\circ$"],
        answer: 0,
        expVi: "$\\cos(\\overrightarrow{a}, \\overrightarrow{b}) = \\frac{3\\cdot 2 + 1\\cdot 4}{\\sqrt{10}\\sqrt{20}} = \\frac{10}{10\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\Rightarrow 45^\\circ$.",
        expEn: "$\\cos(\\overrightarrow{a}, \\overrightarrow{b}) = \\frac{10}{10\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\Rightarrow 45^\\circ$."
      },
      {
        level: "TH",
        vi: "Cho tam giác $ABC$ đều cạnh $a = 4$. Tính tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{BC}$:",
        en: "Given an equilateral $\\triangle ABC$ of side $a = 4$. Compute $\\overrightarrow{AB} \\cdot \\overrightarrow{BC}$:",
        optionsVi: ["$-8$", "$8$", "$8\\sqrt{3}$", "$-8\\sqrt{3}$"],
        optionsEn: ["$-8$", "$8$", "$8\\sqrt{3}$", "$-8\\sqrt{3}$"],
        answer: 0,
        expVi: "$(\\overrightarrow{AB}, \\overrightarrow{BC}) = 120^\\circ \\Rightarrow \\overrightarrow{AB} \\cdot \\overrightarrow{BC} = 4 \\cdot 4 \\cdot \\cos 120^\\circ = -8$.",
        expEn: "$(\\overrightarrow{AB}, \\overrightarrow{BC}) = 120^\\circ \\Rightarrow \\overrightarrow{AB} \\cdot \\overrightarrow{BC} = 16(-0.5) = -8$."
      },
      {
        level: "TH",
        vi: "Trong mặt phẳng $Oxy$, cho $\\overrightarrow{u} = (2; m - 1)$ và $\\overrightarrow{v} = (3; -6)$. Tìm $m$ để $\\overrightarrow{u} \\perp \\overrightarrow{v}$:",
        en: "In $Oxy$, given $\\overrightarrow{u} = (2; m - 1)$ and $\\overrightarrow{v} = (3; -6)$. Find $m$ such that $\\overrightarrow{u} \\perp \\overrightarrow{v}$:",
        optionsVi: ["$m = 2$", "$m = 0$", "$m = -2$", "$m = 1$"],
        optionsEn: ["$m = 2$", "$m = 0$", "$m = -2$", "$m = 1$"],
        answer: 0,
        expVi: "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = 2(3) + (m - 1)(-6) = 0 \\Leftrightarrow 6 - 6m + 6 = 0 \\Leftrightarrow m = 2$.",
        expEn: "$6 - 6(m - 1) = 0 \\Leftrightarrow m = 2$."
      },
      {
        level: "TH",
        vi: "Cho hai vectơ $\\overrightarrow{a}, \\overrightarrow{b}$ thỏa mãn $|\\overrightarrow{a}| = 3, |\\overrightarrow{b}| = 4$ và $|\\overrightarrow{a} + \\overrightarrow{b}| = 5$. Tính tích vô hướng $\\overrightarrow{a} \\cdot \\overrightarrow{b}$:",
        en: "Given $|\\overrightarrow{a}| = 3, |\\overrightarrow{b}| = 4$, and $|\\overrightarrow{a} + \\overrightarrow{b}| = 5$. Find $\\overrightarrow{a} \\cdot \\overrightarrow{b}$:",
        optionsVi: ["$0$", "$12$", "$-12$", "$6$"],
        optionsEn: ["$0$", "$12$", "$-12$", "$6$"],
        answer: 0,
        expVi: "$|\\overrightarrow{a} + \\overrightarrow{b}|^2 = |\\overrightarrow{a}|^2 + 2\\overrightarrow{a}\\cdot\\overrightarrow{b} + |\\overrightarrow{b}|^2 \\Leftrightarrow 25 = 9 + 2\\overrightarrow{a}\\cdot\\overrightarrow{b} + 16 \\Leftrightarrow \\overrightarrow{a}\\cdot\\overrightarrow{b} = 0$.",
        expEn: "$25 = 9 + 2\\overrightarrow{a}\\cdot\\overrightarrow{b} + 16 \\Leftrightarrow \\overrightarrow{a}\\cdot\\overrightarrow{b} = 0$."
      },
      {
        level: "TH",
        vi: "Một lực $\\overrightarrow{F}$ có độ lớn $50\\text{ N}$ kéo vật đi quãng đường $10\\text{ m}$ theo hướng hợp với $\\overrightarrow{F}$ một góc $60^\\circ$. Công sinh bởi lực $\\overrightarrow{F}$ là:",
        en: "A force $\\overrightarrow{F}$ of $50\\text{ N}$ pulls an object $10\\text{ m}$ at an angle of $60^\\circ$ to $\\overrightarrow{F}$. Find the work done:",
        optionsVi: ["$250\\text{ J}$", "$500\\text{ J}$", "$250\\sqrt{3}\\text{ J}$", "$125\\text{ J}$"],
        optionsEn: ["$250\\text{ J}$", "$500\\text{ J}$", "$250\\sqrt{3}\\text{ J}$", "$125\\text{ J}$"],
        answer: 0,
        expVi: "$A = 50 \\cdot 10 \\cdot \\cos 60^\\circ = 250\\text{ (J)}$.",
        expEn: "$A = 50 \\cdot 10 \\cdot \\cos 60^\\circ = 250\\text{ J}$."
      },
      {
        level: "VD",
        vi: "Trong mặt phẳng $Oxy$, cho $A(1; 2), B(-4; 3)$ và điểm $M(t; 0)$ thuộc trục hoành sao cho $\\widehat{AMB} = 90^\\circ$. Tổng các giá trị của $t$ bằng:",
        en: "In $Oxy$, given $A(1; 2), B(-4; 3)$, and $M(t; 0)$ on the x-axis with $\\angle AMB = 90^\\circ$. Find the sum of all valid values of $t$:",
        optionsVi: ["$-3$", "$3$", "$2$", "$-2$"],
        optionsEn: ["$-3$", "$3$", "$2$", "$-2$"],
        answer: 0,
        expVi: "$\\overrightarrow{AM} \\cdot \\overrightarrow{BM} = (t - 1)(t + 4) + (-2)(-3) = t^2 + 3t + 2 = 0 \\Leftrightarrow t = -1$ hoặc $t = -2$, tổng bằng $-3$.",
        expEn: "$t^2 + 3t + 2 = 0$ gives $t = -1$ or $t = -2$, whose sum is $-3$."
      },
      {
        level: "VD",
        vi: "Trong mặt phẳng $Oxy$, cho $\\triangle ABC$ có $A(-4; 1), B(2; 4), C(2; -2)$. Tọa độ trực tâm $H$ của $\\triangle ABC$ là:",
        en: "In $Oxy$, given $\\triangle ABC$ with $A(-4; 1), B(2; 4), C(2; -2)$. Find the orthocenter $H$:",
        optionsVi: [
          "$H\\left(\\frac{1}{2}; 1\\right)$",
          "$H(0; 1)$",
          "$H(1; 1)$",
          "$H\\left(-\\frac{1}{2}; 1\\right)$"
        ],
        optionsEn: [
          "$H\\left(\\frac{1}{2}; 1\\right)$",
          "$H(0; 1)$",
          "$H(1; 1)$",
          "$H\\left(-\\frac{1}{2}; 1\\right)$"
        ],
        answer: 0,
        expVi: "$\\overrightarrow{AH}\\cdot\\overrightarrow{BC} = 0 \\Rightarrow y_H = 1$; $\\overrightarrow{BH}\\cdot\\overrightarrow{AC} = 0 \\Rightarrow 6(x_H - 2) - 3(1 - 4) = 0 \\Rightarrow x_H = \\frac{1}{2}$.",
        expEn: "Solving $\\overrightarrow{AH}\\cdot\\overrightarrow{BC} = 0$ and $\\overrightarrow{BH}\\cdot\\overrightarrow{AC} = 0$ gives $H\\left(\\frac{1}{2}; 1\\right)$."
      }
    ],
    tf2: [
      {
        titleVi: "Câu 1 (Đúng/Sai - Tính chất tích vô hướng & góc giữa hai vectơ): Cho hai vectơ $\\overrightarrow{a}, \\overrightarrow{b}$ khác $\\overrightarrow{0}$ thỏa mãn $|\\overrightarrow{a}| = 3$, $|\\overrightarrow{b}| = 4$ và $(\\overrightarrow{a}, \\overrightarrow{b}) = 60^\\circ$.",
        titleEn: "Question 1 (True/False - Dot Product Properties & Angles): Given nonzero vectors $\\overrightarrow{a}, \\overrightarrow{b}$ with $|\\overrightarrow{a}| = 3$, $|\\overrightarrow{b}| = 4$, and $(\\overrightarrow{a}, \\overrightarrow{b}) = 60^\\circ$.",
        items: [
          {
            key: "a",
            vi: "a) Tích vô hướng $\\overrightarrow{a} \\cdot \\overrightarrow{b} = 6$.",
            en: "a) The dot product $\\overrightarrow{a} \\cdot \\overrightarrow{b} = 6$.",
            answer: true,
            expVi: "Đúng. $\\overrightarrow{a} \\cdot \\overrightarrow{b} = 3 \\cdot 4 \\cdot \\cos 60^\\circ = 6$.",
            expEn: "True. $\\overrightarrow{a} \\cdot \\overrightarrow{b} = 3(4)\\cos 60^\\circ = 6$."
          },
          {
            key: "b",
            vi: "b) Bình phương vô hướng $(\\overrightarrow{a} + \\overrightarrow{b})^2 = 37$.",
            en: "b) The scalar square $(\\overrightarrow{a} + \\overrightarrow{b})^2 = 37$.",
            answer: true,
            expVi: "Đúng. $(\\overrightarrow{a} + \\overrightarrow{b})^2 = |\\overrightarrow{a}|^2 + 2\\overrightarrow{a}\\cdot\\overrightarrow{b} + |\\overrightarrow{b}|^2 = 9 + 12 + 16 = 37$.",
            expEn: "True. $(\\overrightarrow{a} + \\overrightarrow{b})^2 = 9 + 12 + 16 = 37$."
          },
          {
            key: "c",
            vi: "c) Độ dài vectơ $\\overrightarrow{a} - \\overrightarrow{b}$ bằng $\\sqrt{13}$.",
            en: "c) The magnitude of $\\overrightarrow{a} - \\overrightarrow{b}$ is $\\sqrt{13}$.",
            answer: true,
            expVi: "Đúng. $|\\overrightarrow{a} - \\overrightarrow{b}|^2 = 9 - 12 + 16 = 13 \\Rightarrow |\\overrightarrow{a} - \\overrightarrow{b}| = \\sqrt{13}$.",
            expEn: "True. $|\\overrightarrow{a} - \\overrightarrow{b}| = \\sqrt{9 - 12 + 16} = \\sqrt{13}$."
          },
          {
            key: "d",
            vi: "d) Hai vectơ $2\\overrightarrow{a} - 3\\overrightarrow{b}$ và $\\overrightarrow{a}$ vuông góc với nhau.",
            en: "d) Vectors $2\\overrightarrow{a} - 3\\overrightarrow{b}$ and $\\overrightarrow{a}$ are perpendicular.",
            answer: true,
            expVi: "Đúng. $(2\\overrightarrow{a} - 3\\overrightarrow{b}) \\cdot \\overrightarrow{a} = 2|\\overrightarrow{a}|^2 - 3(\\overrightarrow{a}\\cdot\\overrightarrow{b}) = 2(9) - 3(6) = 0$.",
            expEn: "True. $(2\\overrightarrow{a} - 3\\overrightarrow{b}) \\cdot \\overrightarrow{a} = 18 - 18 = 0$."
          }
        ]
      },
      {
        titleVi: "Câu 2 (Đúng/Sai - Giải tam giác & trực tâm trên Oxy): Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(-4; 1)$, $B(2; 4)$ và $C(2; -2)$.",
        titleEn: "Question 2 (True/False - Triangle Geometry & Orthocenter in Oxy): In $Oxy$, given $\\triangle ABC$ with $A(-4; 1)$, $B(2; 4)$, and $C(2; -2)$.",
        items: [
          {
            key: "a",
            vi: "a) Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 27$.",
            en: "a) The dot product $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 27$.",
            answer: true,
            expVi: "Đúng. $\\overrightarrow{AB} = (6; 3), \\overrightarrow{AC} = (6; -3) \\Rightarrow \\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 36 - 9 = 27$.",
            expEn: "True. $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 6(6) + 3(-3) = 27$."
          },
          {
            key: "b",
            vi: "b) Tam giác $ABC$ cân tại $A$ với $AB = AC = 3\\sqrt{5}$.",
            en: "b) Triangle $ABC$ is isosceles at $A$ with $AB = AC = 3\\sqrt{5}$.",
            answer: true,
            expVi: "Đúng. $AB = \\sqrt{6^2 + 3^2} = 3\\sqrt{5}$ và $AC = \\sqrt{6^2 + (-3)^2} = 3\\sqrt{5}$.",
            expEn: "True. $AB = AC = \\sqrt{45} = 3\\sqrt{5}$."
          },
          {
            key: "c",
            vi: "c) Côsin góc $A$ của tam giác $ABC$ bằng $\\frac{4}{5}$.",
            en: "c) The cosine of angle $A$ is $\\frac{4}{5}$.",
            answer: false,
            expVi: "Sai. $\\cos A = \\frac{\\overrightarrow{AB} \\cdot \\overrightarrow{AC}}{AB \\cdot AC} = \\frac{27}{45} = \\frac{3}{5}$.",
            expEn: "False. $\\cos A = \\frac{27}{45} = \\frac{3}{5}$."
          },
          {
            key: "d",
            vi: "d) Trực tâm $H$ của tam giác $ABC$ có tọa độ $\\left(\\frac{1}{2}; 1\\right)$.",
            en: "d) The orthocenter $H$ of $\\triangle ABC$ has coordinates $\\left(\\frac{1}{2}; 1\\right)$.",
            answer: true,
            expVi: "Đúng. $\\overrightarrow{AH} \\perp \\overrightarrow{BC}$ và $\\overrightarrow{BH} \\perp \\overrightarrow{AC}$ cho $H\\left(\\frac{1}{2}; 1\\right)$.",
            expEn: "True. Solving $\\overrightarrow{AH} \\perp \\overrightarrow{BC}$ and $\\overrightarrow{BH} \\perp \\overrightarrow{AC}$ yields $H\\left(\\frac{1}{2}; 1\\right)$."
          }
        ]
      }
    ],
    short4: [
      {
        level: "NB",
        vi: "Câu 1: Trong mặt phẳng $Oxy$, cho $\\overrightarrow{u} = (5; -3)$ và $\\overrightarrow{v} = (2; 4)$. Tính tích vô hướng $\\overrightarrow{u} \\cdot \\overrightarrow{v}$.",
        en: "Question 1: In $Oxy$, given $\\overrightarrow{u} = (5; -3)$ and $\\overrightarrow{v} = (2; 4)$. Compute $\\overrightarrow{u} \\cdot \\overrightarrow{v}$.",
        answers: ["-2"],
        expVi: "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = 5 \\cdot 2 + (-3) \\cdot 4 = 10 - 12 = -2$.",
        expEn: "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = 10 - 12 = -2$."
      },
      {
        level: "TH",
        vi: "Câu 2: Trong mặt phẳng $Oxy$, cho $\\overrightarrow{a} = (4; m)$ và $\\overrightarrow{b} = (3; -6)$. Tìm $m$ để $\\overrightarrow{a} \\perp \\overrightarrow{b}$.",
        en: "Question 2: In $Oxy$, given $\\overrightarrow{a} = (4; m)$ and $\\overrightarrow{b} = (3; -6)$. Find $m$ such that $\\overrightarrow{a} \\perp \\overrightarrow{b}$.",
        answers: ["2"],
        expVi: "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = 12 - 6m = 0 \\Leftrightarrow m = 2$.",
        expEn: "$12 - 6m = 0 \\Leftrightarrow m = 2$."
      },
      {
        level: "VD",
        vi: "Câu 3: Trong mặt phẳng $Oxy$, cho $A(1; 2), B(-4; 3)$ và $M(t; 0) \\in Ox$. Tính tổng các giá trị của $t$ sao cho $\\widehat{AMB} = 90^\\circ$.",
        en: "Question 3: In $Oxy$, given $A(1; 2), B(-4; 3)$, and $M(t; 0)$ on the x-axis. Find the sum of all values of $t$ for which $\\angle AMB = 90^\\circ$.",
        answers: ["-3"],
        expVi: "$\\overrightarrow{AM} \\cdot \\overrightarrow{BM} = t^2 + 3t + 2 = 0 \\Leftrightarrow t = -1$ hoặc $t = -2$, tổng bằng $-3$.",
        expEn: "$t^2 + 3t + 2 = 0$ gives $t = -1, -2$, sum $= -3$."
      },
      {
        level: "VD",
        vi: "Câu 4: Trong mặt phẳng $Oxy$, cho $\\triangle ABC$ có $A(-4; 1), B(2; 4), C(2; -2)$ và trực tâm $H(x_H; y_H)$. Tính giá trị biểu thức $2x_H + y_H$.",
        en: "Question 4: In $Oxy$, $\\triangle ABC$ has $A(-4; 1), B(2; 4), C(2; -2)$, and orthocenter $H(x_H; y_H)$. Compute $2x_H + y_H$.",
        answers: ["2"],
        expVi: "Trực tâm $H\\left(\\frac{1}{2}; 1\\right) \\Rightarrow 2x_H + y_H = 2 \\cdot \\frac{1}{2} + 1 = 2$.",
        expEn: "Orthocenter $H\\left(\\frac{1}{2}; 1\\right) \\Rightarrow 2x_H + y_H = 2$."
      }
    ]
  }];


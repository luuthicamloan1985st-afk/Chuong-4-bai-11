// Dữ liệu Bài 11 – Toán 10 (Tích vô hướng của hai vectơ)
const DEFAULT_DATA = {
  "lessons": [
    {
      "id": "bai-11",
      "grade": 10,
      "chapterVi": "Chương IV. Vectơ",
      "chapterEn": "Chapter IV. Vectors",
      "chapterPeriods": "8 tiết",
      "titleVi": "BÀI 11: TÍCH VÔ HƯỚNG CỦA HAI VECTƠ",
      "titleEn": "LESSON 11: THE DOT PRODUCT OF TWO VECTORS",
      "periods": 3,
      "selectedCompetencies": [
        "1.1.NC1b",
        "2.1.NC1a",
        "5.2.NC1b",
        "6.2.NC1a"
      ],
      "digitalIntegration": "1.1.NC1b: Áp dụng được kỹ thuật tìm kiếm để lấy được dữ liệu, thông tin và nội dung trong môi trường số.\n2.1.NC1a: Sử dụng được nhiều công nghệ số để tương tác.\n5.2.NC1b: Áp dụng được các công cụ số khác nhau và các giải pháp công nghệ có thể có để giải quyết vấn đề.\n6.2.NC1a: Lựa chọn và sử dụng được các công cụ AI phù hợp để nâng cao hiệu suất và giải quyết các vấn đề phức tạp.",
      "knowledgeVi": [
        "Nhận biết được góc giữa hai vectơ, thực hiện được tích vô hướng của hai vectơ.",
        "Vận dụng được tích vô hướng trong một số bài toán hình học.",
        "Biết mối liên hệ giữa tích vô hướng và khái niệm công trong Vật lí."
      ],
      "knowledgeEn": [
        "Recognize the angle between two vectors and compute the dot product of two vectors.",
        "Apply the dot product to solve geometric problems.",
        "Understand the connection between the dot product and the concept of work in Physics."
      ],
      "competenciesGeneralVi": [
        "Năng lực tự chủ và tự học trong tìm tòi khám phá.",
        "Năng lực giao tiếp và hợp tác trong trình bày, thảo luận và làm việc nhóm.",
        "Năng lực giải quyết vấn đề và sáng tạo trong thực hành, vận dụng."
      ],
      "competenciesGeneralEn": [
        "Self-directed learning and autonomy in exploration and discovery.",
        "Communication and collaboration in presenting, discussing, and working in groups.",
        "Problem-solving and creativity in practice and real-world application."
      ],
      "competenciesMathVi": [
        "Tư duy và lập luận toán học.",
        "Mô hình hóa toán học, giải quyết vấn đề toán học: chẳng hạn, được thể hiện qua vận dụng giải thích các công sinh bởi các lực không đổi cùng tác động lên một vật làm vật chuyển động thẳng bằng công sinh bởi lực tổng hợp.",
        "Giao tiếp toán học.",
        "Sử dụng công cụ, phương tiện học toán.",
        "Áp dụng thứ tự thực hiện phép tính, tính."
      ],
      "competenciesMathEn": [
        "Mathematical thinking and reasoning.",
        "Mathematical modeling and problem solving: for example, demonstrated by explaining that the sum of works done by constant forces acting simultaneously on an object in rectilinear motion equals the work done by the resultant force.",
        "Mathematical communication.",
        "Using mathematical tools and learning instruments.",
        "Applying the order of operations in calculations."
      ],
      "qualitiesVi": [
        "Có ý thức học tập, ý thức tìm tòi, khám phá và sáng tạo, có ý thức làm việc nhóm, tôn trọng ý kiến các thành viên khi hợp tác.",
        "Chăm chỉ tích cực xây dựng bài, có trách nhiệm, chủ động chiếm lĩnh kiến thức theo sự hướng dẫn của GV."
      ],
      "qualitiesEn": [
        "Demonstrate a sense of learning, curiosity, exploration, creativity, teamwork, and respect for group members' opinions during collaboration.",
        "Be diligent and active in building lessons, responsible, and proactive in acquiring knowledge under the teacher's guidance."
      ],
      "equipmentVi": "<strong>GV:</strong> KHBD, SGK, SBT Toán 10, bài trình chiếu (Slide), phòng thực hành máy tính kết nối Internet, máy chiếu, video AI tạo bằng công cụ AI được dùng để khởi động bài học, bộ câu hỏi trắc nghiệm trên phần mềm Quizizz.<br/><strong>HS:</strong> SGK, SBT Toán 10 – Kết nối tri thức, vở ghi.",
      "equipmentEn": "<strong>Teacher:</strong> Lesson plan, Grade 10 Textbook &amp; Workbook, presentation slides, computer lab with Internet access, projector, AI-generated warm-up video, and multiple-choice quiz set on Quizizz.<br/><strong>Students:</strong> Grade 10 Mathematics Textbook &amp; Workbook (Kết nối tri thức), notebooks.",
      "homeworkVi": "&bull; Ghi nhớ kiến thức trong bài.<br/>&bull; Hoàn thành các bài tập trong SBT.<br/>&bull; Chuẩn bị bài \"Bài tập cuối chương IV\".<br/>&bull; GV chia lớp thành 4 – 5 tổ yêu cầu thực hiện tổng hợp kiến thức chương IV.<br/>&bull; HS chuẩn bị bài tập SGK trang 71, 72.",
      "homeworkEn": "&bull; Memorize the key concepts and formulas in the lesson.<br/>&bull; Complete the exercises in the Workbook.<br/>&bull; Prepare the next lesson: \"Review Exercises for Chapter IV\".<br/>&bull; The teacher divides the class into 4–5 teams to summarize the knowledge of Chapter IV.<br/>&bull; Students prepare the textbook exercises on pages 71 and 72.",
      "videoTitleEn": "Work Done by a Constant Force & Dot Product of Two Vectors",
      "videoDialogueEn": "In Physics, if a constant force F acts on an object at point O and moves it along a distance s = OM, the work A done by the force is A = |F| · |OM| · cos(φ). In Mathematics, without the unit, this value is called the dot product of the two vectors F and OM.",
      "videoDialogueVi": "Trong vật lí, nếu lực $\\overrightarrow{F}$ không đổi tác động vào một vật tại điểm $O$ và làm vật di chuyển một quãng đường $s = OM$ thì công $A$ của lực được tính theo công thức $A = |\\overrightarrow{F}| \\cdot |\\overrightarrow{OM}| \\cdot \\cos\\varphi$. Trong toán học, khi không kể đơn vị đo, giá trị này gọi là tích vô hướng của hai vectơ $\\overrightarrow{F}$ và $\\overrightarrow{OM}$.",
      "activities": [
        {
          "id": "act-11-1",
          "headerVi": "1. HOẠT ĐỘNG KHỞI ĐỘNG",
          "headerEn": "1. WARM-UP ACTIVITY",
          "subTitleVi": "Đặt vấn đề từ khái niệm công sinh bởi một lực trong Vật lí",
          "subTitleEn": "Introducing the dot product from the concept of work done by a force in Physics",
          "goalVi": "Đặt vấn đề về việc xây dựng một khái niệm toán học là tích vô hướng để dùng định nghĩa khái niệm công sinh bởi lực trong vật lí.",
          "goalEn": "Introduce the need to construct a mathematical concept—the dot product—used to define the concept of work done by a force in Physics.",
          "contentVi": "Tình huống: Minh kéo chiếc vali đứng yên trên sàn nằm ngang bằng lực không đổi $50\\text{ N}$, dây kéo hợp với hướng đi về phía trước góc $\\varphi$ ($0^\\circ$, $60^\\circ$, $90^\\circ$). HS dự đoán: cách nào hiệu quả nhất? Ở cách ③ vali có tiến về phía trước được không? Dự đoán được ghi lại để kiểm chứng sau khi học khái niệm tích vô hướng (mục 2).",
          "contentEn": "Situation: Minh pulls a suitcase, initially at rest on a horizontal floor, with a constant force of $50\\text{ N}$; the handle makes angle $\\varphi$ ($0^\\circ$, $60^\\circ$, $90^\\circ$) with the forward direction. Students predict: which way is most effective? In case ③, can the suitcase move forward? Predictions are recorded and tested after the dot product is introduced (Section 2).",
          "thinkQuestionVi": "Cách kéo nào giúp vali tiến về phía trước hiệu quả nhất? Vì sao em nghĩ ở cách ③ vali không tiến lên được?",
          "thinkQuestionEn": "Which way moves the suitcase forward most effectively? Why do you think it cannot move forward in case ③?",
          "englishStatement": "In Mathematics, the value of $A = |\\overrightarrow{F}| \\cdot |\\overrightarrow{OM}| \\cdot \\cos\\varphi$ (without units) is called the dot product (or scalar product) of the two vectors $\\overrightarrow{F}$ and $\\overrightarrow{OM}$.",
          "productVi": "HS đưa ra dự đoán: góc càng nhỏ (kéo càng cùng hướng đi) càng hiệu quả; lực vuông góc với hướng đi không làm vali tiến. Dự đoán sẽ được kiểm chứng bằng công thức công ở mục 2.",
          "productEn": "Students predict: the smaller the angle (the closer to the direction of motion) the more effective; a force perpendicular to the motion does not move the suitcase forward. The prediction is tested with the work formula in Section 2.",
          "steps": [
            {
              "time": "5'",
              "gv": "<strong>Bước 1: Chuyển giao nhiệm vụ (2'):</strong><br/>- <em>Lời dẫn từ slide tiêu đề sang tình huống kéo vali:</em> \"Trước khi vào bài mới, ta thử một tình huống rất quen thuộc: kéo vali. Cả lớp hãy dự đoán: trong ba cách kéo này, cách nào giúp vali tiến về phía trước hiệu quả nhất? Ở cách ③ vali có tiến được không? Các em ghi lại dự đoán của mình nhé.\"<br/><strong>Bước 2, 3 &amp; 4: Thực hiện, báo cáo &amp; kết luận (3'):</strong><br/>- HS thảo luận cặp đôi 1 phút, vài cặp nêu dự đoán và lí do; GV ghi lại (chưa kết luận, chưa nhắc công thức).<br/>- <em>Lời dẫn sang mục 1:</em> \"Muốn kiểm chứng dự đoán, ta cần một cách đo \"hiệu quả\" của lực theo góc giữa lực và hướng đi. Trước hết, ta cần hiểu rõ góc giữa hai vectơ — chính là góc φ trong hình kéo vali. Ta bắt đầu từ đây.\"",
              "gvEn": "<strong>Step 1: Assign the task (2'):</strong><br/>- <em>Transition from the title slide to the suitcase situation:</em> \"Before the new lesson, let's try a familiar situation: pulling a suitcase. Which of these three ways moves the suitcase forward most effectively? In case ③, can the suitcase move forward? Please write down your prediction.\"<br/><strong>Steps 2, 3 &amp; 4: Carry out, report &amp; conclude (3'):</strong><br/>- Pairs discuss for 1 minute; some pairs share predictions and reasons; the teacher records them (no conclusion and no formula yet).<br/>- <em>Transition to Section 1:</em> \"To test your prediction we need a way to measure how effective a force is, depending on the angle between the force and the direction of motion. First we must understand the angle between two vectors, which is the angle φ in the suitcase picture. Let's start there.\"",
              "hs": "HS dự đoán theo cặp, nêu lí do và ghi lại dự đoán.",
              "hsEn": "Students predict in pairs, give reasons and write down their prediction."
            }
          ]
        },
        {
          "id": "act-11-2",
          "headerVi": "2. HÌNH THÀNH KIẾN THỨC MỚI – TIẾT 1: GÓC VÀ TÍCH VÔ HƯỚNG GIỮA HAI VECTƠ",
          "headerEn": "2. KNOWLEDGE FORMATION – PERIOD 1: ANGLE AND DOT PRODUCT OF TWO VECTORS",
          "subTitleVi": "Hoạt động 1: Góc và tích vô hướng giữa hai vectơ (HĐ1, Câu hỏi, Ví dụ 1, Luyện tập 1, 2)",
          "subTitleEn": "Activity 1: Angle and dot product of two vectors (Activity 1, Question, Example 1, Practice 1, 2)",
          "goalVi": "- Phát biểu được khái niệm góc giữa hai vectơ, tích vô hướng giữa hai vectơ.<br/>- Tính góc, tích vô hướng của hai vectơ trong những trường hợp cụ thể.<br/>- Liên hệ khái niệm tích vô hướng với khái niệm công trong Vật lí.",
          "goalEn": "- State the definitions of the angle between two vectors and the dot product of two vectors.<br/>- Calculate the angle and the dot product of two vectors in specific cases.<br/>- Relate the dot product to the concept of work in Physics.",
          "contentVi": "HS đọc SGK, nghe giảng, thực hiện các nhiệm vụ được giao, suy nghĩ thực hiện HĐ1, trả lời Câu hỏi, đọc hiểu ví dụ, làm Luyện tập 1, 2.<br/>&bull; <strong>HĐ1:</strong> Tìm số đo góc giữa hai vectơ $\\overrightarrow{BC}$ và $\\overrightarrow{BD}$; $\\overrightarrow{DA}$ và $\\overrightarrow{DB}$.<br/>&bull; <strong>Định nghĩa góc giữa hai vectơ:</strong> Cho hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ khác $\\overrightarrow{0}$. Từ một điểm $A$ tùy ý, vẽ các vectơ $\\overrightarrow{AB} = \\overrightarrow{u}$ và $\\overrightarrow{AC} = \\overrightarrow{v}$. Khi đó, số đo của góc $BAC$ được gọi là số đo góc giữa hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ hay đơn giản là góc giữa hai vectơ $\\overrightarrow{u}, \\overrightarrow{v}$, kí hiệu là $(\\overrightarrow{u}, \\overrightarrow{v})$.<div class=\"my-2 flex flex-col items-center\"><img src=\"assets/bai11-hinh-2.png\" alt=\"Hình minh họa góc giữa hai vectơ u và v\" class=\"max-h-36 w-auto rounded-lg border border-slate-200 bg-white p-1.5 shadow-2xs\"/></div>&bull; <strong>Chú ý:</strong> Quy ước rằng góc giữa hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{0}$ có thể nhận một giá trị tùy ý từ $0^\\circ$ đến $180^\\circ$. Nếu $(\\overrightarrow{u}, \\overrightarrow{v}) = 90^\\circ$ thì ta nói rằng $\\overrightarrow{u}$ và $\\overrightarrow{v}$ vuông góc với nhau, kí hiệu là $\\overrightarrow{u} \\perp \\overrightarrow{v}$ hoặc $\\overrightarrow{v} \\perp \\overrightarrow{u}$. Đặc biệt, $\\overrightarrow{0}$ được coi là vuông góc với mọi vectơ.<br/>&bull; <strong>Ví dụ 1 (SGK – tr.66)</strong> và <strong>Luyện tập 1:</strong> Cho tam giác đều $ABC$, tính $(\\overrightarrow{AB}, \\overrightarrow{BC})$.",
          "contentEn": "Students read the textbook, listen to the lecture, complete assigned tasks, work on Activity 1, answer the Question, study Example 1, and solve Practice 1 and 2.<br/>&bull; <strong>Activity 1:</strong> Find the angle between $\\overrightarrow{BC}$ and $\\overrightarrow{BD}$; and between $\\overrightarrow{DA}$ and $\\overrightarrow{DB}$.<br/>&bull; <strong>Definition of the angle between two vectors:</strong> Given two nonzero vectors $\\overrightarrow{u}$ and $\\overrightarrow{v}$. From an arbitrary point $A$, draw $\\overrightarrow{AB} = \\overrightarrow{u}$ and $\\overrightarrow{AC} = \\overrightarrow{v}$. Then the measure of $\\widehat{BAC}$ is called the angle between $\\overrightarrow{u}$ and $\\overrightarrow{v}$, denoted by $(\\overrightarrow{u}, \\overrightarrow{v})$.<div class=\"my-2 flex flex-col items-center\"><img src=\"assets/bai11-hinh-2.png\" alt=\"Angle between vectors u and v\" class=\"max-h-36 w-auto rounded-lg border border-slate-200 bg-white p-1.5 shadow-2xs\"/></div>&bull; <strong>Note:</strong> By convention, the angle between $\\overrightarrow{u}$ and $\\overrightarrow{0}$ can take any value from $0^\\circ$ to $180^\\circ$. If $(\\overrightarrow{u}, \\overrightarrow{v}) = 90^\\circ$, we say $\\overrightarrow{u}$ and $\\overrightarrow{v}$ are perpendicular, denoted $\\overrightarrow{u} \\perp \\overrightarrow{v}$ or $\\overrightarrow{v} \\perp \\overrightarrow{u}$. In particular, $\\overrightarrow{0}$ is considered perpendicular to every vector.<br/>&bull; <strong>Example 1 (Textbook p. 66)</strong> and <strong>Practice 1:</strong> Given equilateral triangle $ABC$, find $(\\overrightarrow{AB}, \\overrightarrow{BC})$.",
          "thinkQuestionVi": "Góc giữa hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ có thể nhận một giá trị trong đoạn nào? Nhận xét hai góc $(\\overrightarrow{a}, \\overrightarrow{b})$ và $(\\overrightarrow{b}, \\overrightarrow{a})$?",
          "thinkQuestionEn": "In what interval can the angle between two vectors $\\overrightarrow{u}$ and $\\overrightarrow{v}$ take values? Compare $(\\overrightarrow{a}, \\overrightarrow{b})$ and $(\\overrightarrow{b}, \\overrightarrow{a})$.",
          "englishStatement": "Given two nonzero vectors $\\overrightarrow{u}$ and $\\overrightarrow{v}$, the angle $(\\overrightarrow{u}, \\overrightarrow{v})$ lies between $0^\\circ$ and $180^\\circ$, and $(\\overrightarrow{u}, \\overrightarrow{v}) = (\\overrightarrow{v}, \\overrightarrow{u})$.",
          "productVi": "<strong>1. Góc giữa hai vectơ</strong><br/>&bull; <strong>HĐ1:</strong><br/>+ Số đo góc giữa hai vectơ $\\overrightarrow{BC}$ và $\\overrightarrow{BD}$ là số đo góc $CBD$ và bằng $30^\\circ$.<br/>+ Số đo góc giữa hai vectơ $\\overrightarrow{DA}$ và $\\overrightarrow{DB}$ là số đo góc $ADB$ và bằng $50^\\circ$.<br/>&bull; <strong>Kết luận:</strong> Cho hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ khác $\\overrightarrow{0}$. Từ một điểm $A$ tùy ý, vẽ các vectơ $\\overrightarrow{AB} = \\overrightarrow{u}$ và $\\overrightarrow{AC} = \\overrightarrow{v}$. Khi đó, số đo của góc $BAC$ được gọi là số đo góc giữa hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ hay đơn giản là góc giữa hai vectơ $\\overrightarrow{u}, \\overrightarrow{v}$, kí hiệu là $(\\overrightarrow{u}, \\overrightarrow{v})$.<br/>&bull; <strong>Chú ý:</strong><br/>+ Quy ước rằng góc giữa hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{0}$ có thể nhận một giá trị tùy ý từ $0^\\circ$ đến $180^\\circ$.<br/>+ Nếu $(\\overrightarrow{u}, \\overrightarrow{v}) = 90^\\circ$ thì ta nói rằng $\\overrightarrow{u}$ và $\\overrightarrow{v}$ vuông góc với nhau, kí hiệu là $\\overrightarrow{u} \\perp \\overrightarrow{v}$ hoặc $\\overrightarrow{v} \\perp \\overrightarrow{u}$. Đặc biệt, $\\overrightarrow{0}$ được coi là vuông góc với mọi vectơ.<br/>&bull; <strong>Câu hỏi:</strong><br/>Góc giữa hai vectơ bằng $0^\\circ$ khi hai vectơ cùng hướng.<br/>Góc giữa hai vectơ bằng $180^\\circ$ khi hai vectơ ngược hướng.<br/>&bull; <strong>Ví dụ 1 (SGK – tr.66)</strong><br/>&bull; <strong>Luyện tập 1:</strong><div class=\"my-2 flex flex-col items-center\"><img src=\"assets/bai11-hinh-3.png\" alt=\"Hình minh họa Luyện tập 1\" class=\"max-h-40 w-auto rounded-lg border border-slate-200 bg-white p-1.5 shadow-2xs\"/></div>Vẽ $\\overrightarrow{AD} = \\overrightarrow{BC}$, khi đó $ADBC$ là hình bình hành.<br/>$(\\overrightarrow{AB}, \\overrightarrow{BC}) = (\\overrightarrow{AB}, \\overrightarrow{AD}) = \\widehat{BAD}$.<br/>Do $AD \\parallel BC$ nên ta có: $\\widehat{BAD} = 180^\\circ - \\widehat{ABD} = 180^\\circ - 60^\\circ = 120^\\circ$.<br/>Vậy $(\\overrightarrow{AB}, \\overrightarrow{BC}) = 120^\\circ$.",
          "productEn": "<strong>1. Angle between two vectors</strong><br/>&bull; <strong>Activity 1:</strong><br/>+ The angle between $\\overrightarrow{BC}$ and $\\overrightarrow{BD}$ is $\\widehat{CBD} = 30^\\circ$.<br/>+ The angle between $\\overrightarrow{DA}$ and $\\overrightarrow{DB}$ is $\\widehat{ADB} = 50^\\circ$.<br/>&bull; <strong>Conclusion:</strong> For two nonzero vectors $\\overrightarrow{u}$ and $\\overrightarrow{v}$, draw $\\overrightarrow{AB} = \\overrightarrow{u}$ and $\\overrightarrow{AC} = \\overrightarrow{v}$ from an arbitrary point $A$. The measure of $\\widehat{BAC}$ is the angle between $\\overrightarrow{u}$ and $\\overrightarrow{v}$, denoted $(\\overrightarrow{u}, \\overrightarrow{v})$.<br/>&bull; <strong>Note:</strong><br/>+ The angle between $\\overrightarrow{u}$ and $\\overrightarrow{0}$ may take any value from $0^\\circ$ to $180^\\circ$.<br/>+ If $(\\overrightarrow{u}, \\overrightarrow{v}) = 90^\\circ$, then $\\overrightarrow{u} \\perp \\overrightarrow{v}$ (or $\\overrightarrow{v} \\perp \\overrightarrow{u}$). Notably, $\\overrightarrow{0}$ is considered perpendicular to all vectors.<br/>&bull; <strong>Question:</strong><br/>The angle between two vectors is $0^\\circ$ when they have the same direction.<br/>The angle between two vectors is $180^\\circ$ when they have opposite directions.<br/>&bull; <strong>Example 1 (Textbook p. 66)</strong><br/>&bull; <strong>Practice 1:</strong><div class=\"my-2 flex flex-col items-center\"><img src=\"assets/bai11-hinh-3.png\" alt=\"Practice 1 Diagram\" class=\"max-h-40 w-auto rounded-lg border border-slate-200 bg-white p-1.5 shadow-2xs\"/></div>Draw $\\overrightarrow{AD} = \\overrightarrow{BC}$, so $ADBC$ is a parallelogram.<br/>$(\\overrightarrow{AB}, \\overrightarrow{BC}) = (\\overrightarrow{AB}, \\overrightarrow{AD}) = \\widehat{BAD}$.<br/>Since $AD \\parallel BC$, $\\widehat{BAD} = 180^\\circ - \\widehat{ABD} = 180^\\circ - 60^\\circ = 120^\\circ$.<br/>Hence $(\\overrightarrow{AB}, \\overrightarrow{BC}) = 120^\\circ$.",
          "steps": [
            {
              "time": "40'",
              "gv": "<strong>Bước 1: Chuyển giao nhiệm vụ:</strong><br/>- GV yêu cầu HS thảo luận nhóm đôi, hoàn thành HĐ1.<br/>+ GV nhấn mạnh hai vectơ trong mỗi cặp đang xét đều chung gốc.<br/>- HS khái quát nêu khái niệm góc giữa hai vectơ.<br/>+ GV chuẩn hóa kiến thức.<br/>+ GV nhấn mạnh phải thay thế cặp vectơ cần tính góc thành cặp vectơ chung gốc. Khi thay thế, ta có thể dùng các vectơ tương ứng cùng hướng, thay vì bằng nhau.<br/>- GV đặt câu hỏi:<br/>+ Góc giữa hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ có thể nhận một giá trị trong đoạn nào?<br/>+ GV giới thiệu về hai vectơ vuông góc nhau.<br/>+ Nhận xét hai góc $(\\overrightarrow{a}, \\overrightarrow{b})$ và $(\\overrightarrow{b}, \\overrightarrow{a})$? ($(\\overrightarrow{a}, \\overrightarrow{b}) = (\\overrightarrow{b}, \\overrightarrow{a})$).<br/>- HS trả lời Câu hỏi.<br/>- HS đọc Ví dụ 1. GV hướng dẫn HS đưa về hai vectơ chung gốc để xác định góc.<br/>- GV cho HS làm Luyện tập 1.<br/>+ Yêu cầu HS vẽ thêm vectơ để đưa về hai vectơ chung gốc $A$ hoặc $B$.<br/>+ Xác định độ lớn góc giữa hai vectơ.",
              "gvEn": "<strong>Step 1: Assigning the task:</strong><br/>- Ask students to work in pairs to complete Activity 1, emphasizing that the two vectors in each pair share the same initial point.<br/>- Guide students to generalize the definition of the angle between two vectors and standardize the concept.<br/>- Emphasize replacing the given pair of vectors with an equivalent pair sharing a common initial point (or vectors with the same direction).<br/>- Ask eliciting questions: What is the range of $(\\overrightarrow{u}, \\overrightarrow{v})$? Introduce perpendicular vectors and compare $(\\overrightarrow{a}, \\overrightarrow{b})$ with $(\\overrightarrow{b}, \\overrightarrow{a})$.<br/>- Have students answer the Question, read Example 1, and complete Practice 1 by drawing $\\overrightarrow{AD} = \\overrightarrow{BC}$ to form a common initial point.",
              "hs": "HS thảo luận nhóm đôi hoàn thành HĐ1, phát biểu định nghĩa góc giữa hai vectơ, trả lời Câu hỏi, đọc hiểu Ví dụ 1 và vẽ hình giải Luyện tập 1.",
              "hsEn": "Students work in pairs to complete Activity 1, state the definition, answer the Question, study Example 1, and draw the diagram to solve Practice 1."
            },
            {
              "time": "20'",
              "gv": "<strong>Tích vô hướng của hai vectơ – hình thành khái niệm từ tình huống kéo vali:</strong><br/>- <em>Lời dẫn (công thức công xuất hiện lần đầu ở đây):</em> \"Ta quay lại chiếc vali. Vật lí đo hiệu quả của lực bằng công: $A = |\\overrightarrow{F}| \\cdot |\\overrightarrow{OM}| \\cdot \\cos\\varphi$ (J), với $\\varphi$ là góc giữa $\\overrightarrow{OM}$ và $\\overrightarrow{F}$. Các em tính công cho ba cách kéo (lực 50 N, quãng đường 10 m).\"<br/>- HS tính: $500$ J; $250$ J; $0$ J và đối chiếu dự đoán đầu giờ.<br/>- <em>Lời dẫn gọi tên khái niệm:</em> \"Ba kết quả 500, 250, 0 đều tạo từ hai vectơ nhưng là một số. Trong Toán học, không kể đơn vị đo, giá trị này gọi là <strong>tích vô hướng</strong>. Với hai vectơ bất kì, ta định nghĩa tương tự.\"<br/>- GV nêu định nghĩa $\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v})$, các chú ý (góc nhọn ⇒ tích vô hướng dương, góc tù ⇒ tích vô hướng âm; $\\perp \\Leftrightarrow$ tích bằng $0$; $\\overrightarrow{u}^2 = |\\overrightarrow{u}|^2$; $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\frac{\\overrightarrow{u} \\cdot \\overrightarrow{v}}{|\\overrightarrow{u}| \\cdot |\\overrightarrow{v}|}$). HS làm Ví dụ 2 và Luyện tập 2 ($\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\frac{b^2 + c^2 - a^2}{2}$).<br/>- <strong>Kiểm tra nhanh bằng tiếng Anh (4 câu trắc nghiệm, sau Luyện tập 2):</strong> HS bấm chọn đáp án trên slide (hoặc giơ thẻ A/B/C/D), 1 phút/câu; đáp án: 1-B, 2-D, 3-C, 4-A. Một HS giải thích lựa chọn bằng tiếng Anh.",
              "gvEn": "<strong>The dot product – building the concept from the suitcase situation:</strong><br/>- <em>Teacher says (the work formula appears here for the first time):</em> \"Back to the suitcase. Physics measures how effective a force is by the work $A = |\\overrightarrow{F}| \\cdot |\\overrightarrow{OM}| \\cdot \\cos\\varphi$ (J), where $\\varphi$ is the angle between $\\overrightarrow{OM}$ and $\\overrightarrow{F}$. Calculate the work for the three ways (50 N, 10 m).\"<br/>- Students calculate $500$ J; $250$ J; $0$ J and compare with their prediction.<br/>- <em>Teacher names the concept:</em> \"The results 500, 250 and 0 come from two vectors, yet each is a number. In Mathematics, without the unit, this value is the <strong>dot product</strong>. For any two vectors, we define it in the same way.\"<br/>- Teacher states $\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v})$ and the remarks (acute angle ⇒ positive dot product, obtuse angle ⇒ negative; including $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\frac{\\overrightarrow{u} \\cdot \\overrightarrow{v}}{|\\overrightarrow{u}| \\cdot |\\overrightarrow{v}|}$). Students do Example 2 and Practice 2.<br/>- <strong>English quick check (4 multiple-choice questions after Practice 2):</strong> students click the answer on the slide (or hold up A/B/C/D cards), 1 minute each; answers: 1-B, 2-D, 3-C, 4-A. One student explains the choice in English.",
              "hs": "HS tính công cho ba cách kéo, đối chiếu dự đoán, ghi nhận khái niệm tích vô hướng, làm Ví dụ 2, Luyện tập 2 và 4 câu tiếng Anh.",
              "hsEn": "Students calculate the work, compare with their prediction, note the dot product, do Example 2, Practice 2 and the 4 English questions."
            }
          ]
        },
        {
          "id": "act-11-3",
          "headerVi": "2. HÌNH THÀNH KIẾN THỨC MỚI – TIẾT 2: BIỂU THỨC TỌA ĐỘ VÀ TÍNH CHẤT CỦA TÍCH VÔ HƯỚNG",
          "headerEn": "2. KNOWLEDGE FORMATION – PERIOD 2: COORDINATE EXPRESSION AND PROPERTIES OF DOT PRODUCT",
          "subTitleVi": "Hoạt động 2: Biểu thức tọa độ và tính chất của tích vô hướng (HĐ2, HĐ3, Ví dụ 3, Luyện tập 3, HĐ4)",
          "subTitleEn": "Activity 2: Coordinate expression and properties of the dot product (Activities 2, 3, Example 3, Practice 3, Activity 4)",
          "goalVi": "- HS phát biểu và tính được biểu thức tọa độ của tích vô hướng.<br/>- HS phát biểu và vận dụng được tính chất của tích vô hướng.",
          "goalEn": "- State and compute the coordinate expression of the dot product.<br/>- State and apply the properties of the dot product.",
          "contentVi": "HS đọc SGK để tìm hiểu nội dung kiến thức theo yêu cầu của GV, chú ý nghe giảng, thực hiện HĐ2, HĐ3, Luyện tập 3, HĐ4 và đọc hiểu Ví dụ 3.<br/>&bull; <strong>Biểu thức tọa độ của tích vô hướng:</strong> Cho hai vectơ $\\overrightarrow{u} = (x; y)$ và $\\overrightarrow{v} = (x'; y')$, ta có $\\overrightarrow{u} \\cdot \\overrightarrow{v} = xx' + yy'$.<br/>&bull; <strong>Nhận xét:</strong> Hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ vuông góc với nhau khi và chỉ khi $xx' + yy' = 0$. Bình phương vô hướng của $\\overrightarrow{u} = (x; y)$ là $\\overrightarrow{u}^2 = x^2 + y^2$. Nếu $\\overrightarrow{u} \\ne \\overrightarrow{0}$ và $\\overrightarrow{v} \\ne \\overrightarrow{0}$ thì $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\frac{\\overrightarrow{u} \\cdot \\overrightarrow{v}}{|\\overrightarrow{u}| \\cdot |\\overrightarrow{v}|} = \\frac{xx' + yy'}{\\sqrt{x^2 + y^2} \\cdot \\sqrt{x'^2 + y'^2}}$.<br/>&bull; <strong>Ví dụ 3 (SGK – tr.68)</strong> và <strong>Luyện tập 3:</strong> Tính tích vô hướng và góc giữa $\\overrightarrow{u} = (0; -5)$ và $\\overrightarrow{v} = (3; 1)$.",
          "contentEn": "Students read the textbook, listen to the explanation, complete Activities 2, 3, Practice 3, and Activity 4, and study Example 3.<br/>&bull; <strong>Coordinate expression of the dot product:</strong> For $\\overrightarrow{u} = (x; y)$ and $\\overrightarrow{v} = (x'; y')$, $\\overrightarrow{u} \\cdot \\overrightarrow{v} = xx' + yy'$.<br/>&bull; <strong>Remarks:</strong> $\\overrightarrow{u} \\perp \\overrightarrow{v} \\Leftrightarrow xx' + yy' = 0$. The scalar square of $\\overrightarrow{u} = (x; y)$ is $\\overrightarrow{u}^2 = x^2 + y^2$. For nonzero vectors $\\overrightarrow{u}, \\overrightarrow{v}$, $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\frac{\\overrightarrow{u} \\cdot \\overrightarrow{v}}{|\\overrightarrow{u}| \\cdot |\\overrightarrow{v}|} = \\frac{xx' + yy'}{\\sqrt{x^2 + y^2} \\cdot \\sqrt{x'^2 + y'^2}}$.<br/>&bull; <strong>Example 3 (Textbook p. 68)</strong> and <strong>Practice 3:</strong> Compute the dot product and angle between $\\overrightarrow{u} = (0; -5)$ and $\\overrightarrow{v} = (3; 1)$.",
          "thinkQuestionVi": "Khi hai vectơ vuông góc thì tích vô hướng của chúng bằng bao nhiêu, từ đó biểu thức tọa độ bằng bao nhiêu? Từ khái niệm tích vô hướng và biểu thức tọa độ, hãy viết công thức tính $\\cos(\\overrightarrow{u}, \\overrightarrow{v})$ theo biểu thức tọa độ.",
          "thinkQuestionEn": "When two vectors are perpendicular, what is their dot product and coordinate condition? Write the formula for $\\cos(\\overrightarrow{u}, \\overrightarrow{v})$ in coordinates.",
          "englishStatement": "In the coordinate plane $Oxy$, the dot product of $\\overrightarrow{u} = (x; y)$ and $\\overrightarrow{v} = (x'; y')$ is $\\overrightarrow{u} \\cdot \\overrightarrow{v} = xx' + yy'$, and $\\overrightarrow{u} \\perp \\overrightarrow{v} \\Leftrightarrow xx' + yy' = 0$.",
          "productVi": "<strong>3. Biểu thức tọa độ và tính chất của tích vô hướng</strong><br/>&bull; <strong>HĐ2:</strong><br/>a) $\\overrightarrow{u} = \\overrightarrow{0}$ nên $\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0$. $\\overrightarrow{u} = \\overrightarrow{0} \\Rightarrow \\begin{cases} x = 0 \\\\ y = 0 \\end{cases}$. Lại có: $k(x^2 + y^2) = k(0^2 + 0^2) = 0$. Vậy $\\overrightarrow{u} \\cdot \\overrightarrow{v} = k(x^2 + y^2)$.<br/>b) Vì $k > 0$ (hoặc $k \\ge 0, \\overrightarrow{u} \\ne \\overrightarrow{0}$) nên hai vectơ $\\overrightarrow{u}, \\overrightarrow{v}$ cùng hướng $\\Rightarrow (\\overrightarrow{u}, \\overrightarrow{v}) = 0^\\circ$. Ta có: $\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\sqrt{x^2 + y^2} \\cdot \\sqrt{(kx)^2 + (ky)^2} \\cdot \\cos 0^\\circ = k(x^2 + y^2)$. Vậy $\\overrightarrow{u} \\cdot \\overrightarrow{v} = k(x^2 + y^2)$.<br/>c) Vì $k < 0$ nên hai vectơ $\\overrightarrow{u}, \\overrightarrow{v}$ ngược hướng $\\Rightarrow (\\overrightarrow{u}, \\overrightarrow{v}) = 180^\\circ$. Ta có: $\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\sqrt{x^2 + y^2} \\cdot \\sqrt{(kx)^2 + (ky)^2} \\cdot \\cos 180^\\circ = -k(x^2 + y^2)(-1) = k(x^2 + y^2)$. Vậy $\\overrightarrow{u} \\cdot \\overrightarrow{v} = k(x^2 + y^2)$.<br/>&bull; <strong>HĐ3:</strong><br/>a) Tọa độ các điểm là $A(x; y)$ và $B(x'; y')$.<br/>b) $AB^2 = (x' - x)^2 + (y' - y)^2$; $OA^2 = x^2 + y^2$; $OB^2 = x'^2 + y'^2$.<br/>c) Ta có: $\\overrightarrow{OA} \\cdot \\overrightarrow{OB} = \\frac{OA^2 + OB^2 - AB^2}{2} = xx' + yy'$.<br/>&bull; <strong>Kết luận:</strong> Tích vô hướng của hai vectơ $\\overrightarrow{u} = (x; y)$ và $\\overrightarrow{v} = (x'; y')$ được tính theo công thức: $\\overrightarrow{u} \\cdot \\overrightarrow{v} = xx' + yy'$.<br/>&bull; <strong>Nhận xét:</strong><br/>+ Hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ vuông góc với nhau khi và chỉ khi $xx' + yy' = 0$.<br/>+ Bình phương vô hướng của $\\overrightarrow{u} = (x; y)$ là $\\overrightarrow{u}^2 = x^2 + y^2$.<br/>+ Nếu $\\overrightarrow{u} \\ne \\overrightarrow{0}$ và $\\overrightarrow{v} \\ne \\overrightarrow{0}$ thì $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\frac{\\overrightarrow{u} \\cdot \\overrightarrow{v}}{|\\overrightarrow{u}| \\cdot |\\overrightarrow{v}|} = \\frac{xx' + yy'}{\\sqrt{x^2 + y^2} \\cdot \\sqrt{x'^2 + y'^2}}$.<br/>&bull; <strong>Ví dụ 3 (SGK – tr.68)</strong><br/>&bull; <strong>Luyện tập 3:</strong> $\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0 \\cdot 3 + (-5) \\cdot 1 = -5$; $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\frac{0 \\cdot 3 + (-5) \\cdot 1}{\\sqrt{0 + 5^2} \\cdot \\sqrt{3^2 + 1^2}} = -\\frac{1}{\\sqrt{10}}$ (nếu $\\overrightarrow{v} = (\\sqrt{3}; 1)$ thì $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = -\\frac{1}{2} \\Rightarrow (\\overrightarrow{u}, \\overrightarrow{v}) = 120^\\circ$).<br/>&bull; <strong>HĐ4:</strong><br/>a) $\\overrightarrow{v} + \\overrightarrow{w} = (x_2 + x_3; y_2 + y_3)$; $\\overrightarrow{u} \\cdot (\\overrightarrow{v} + \\overrightarrow{w}) = x_1(x_2 + x_3) + y_1(y_2 + y_3)$; $\\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{u} \\cdot \\overrightarrow{w} = x_1x_2 + y_1y_2 + x_1x_3 + y_1y_3 = x_1(x_2 + x_3) + y_1(y_2 + y_3)$.<br/>b) $\\overrightarrow{u} \\cdot (\\overrightarrow{v} + \\overrightarrow{w}) = \\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{u} \\cdot \\overrightarrow{w}$.<br/>c) $\\overrightarrow{u} \\cdot \\overrightarrow{v} = x_1x_2 + y_1y_2$; $\\overrightarrow{v} \\cdot \\overrightarrow{u} = x_2x_1 + y_2y_1$. Suy ra: $\\overrightarrow{u} \\cdot \\overrightarrow{v} = \\overrightarrow{v} \\cdot \\overrightarrow{u}$.",
          "productEn": "<strong>3. Coordinate expression and properties of the dot product</strong><br/>&bull; <strong>Activity 2:</strong><br/>a) Since $\\overrightarrow{u} = \\overrightarrow{0}$, $\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0$, and $k(x^2 + y^2) = 0$. Thus $\\overrightarrow{u} \\cdot \\overrightarrow{v} = k(x^2 + y^2)$.<br/>b) For $k \\ge 0$ ($\\overrightarrow{u} \\ne \\overrightarrow{0}$), $\\overrightarrow{u}, \\overrightarrow{v}$ have the same direction $\\Rightarrow (\\overrightarrow{u}, \\overrightarrow{v}) = 0^\\circ \\Rightarrow \\overrightarrow{u} \\cdot \\overrightarrow{v} = k(x^2 + y^2)$.<br/>c) For $k < 0$, $\\overrightarrow{u}, \\overrightarrow{v}$ have opposite directions $\\Rightarrow (\\overrightarrow{u}, \\overrightarrow{v}) = 180^\\circ \\Rightarrow \\overrightarrow{u} \\cdot \\overrightarrow{v} = k(x^2 + y^2)$.<br/>&bull; <strong>Activity 3:</strong><br/>a) $A(x; y)$ and $B(x'; y')$.<br/>b) $AB^2 = (x' - x)^2 + (y' - y)^2$; $OA^2 = x^2 + y^2$; $OB^2 = x'^2 + y'^2$.<br/>c) $\\overrightarrow{OA} \\cdot \\overrightarrow{OB} = \\frac{OA^2 + OB^2 - AB^2}{2} = xx' + yy'$.<br/>&bull; <strong>Conclusion:</strong> For $\\overrightarrow{u} = (x; y)$ and $\\overrightarrow{v} = (x'; y')$, $\\overrightarrow{u} \\cdot \\overrightarrow{v} = xx' + yy'$.<br/>&bull; <strong>Remarks:</strong> $\\overrightarrow{u} \\perp \\overrightarrow{v} \\Leftrightarrow xx' + yy' = 0$; $\\overrightarrow{u}^2 = x^2 + y^2$; $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\frac{xx' + yy'}{\\sqrt{x^2 + y^2} \\cdot \\sqrt{x'^2 + y'^2}}$.<br/>&bull; <strong>Example 3 (Textbook p. 68)</strong> and <strong>Practice 3:</strong> $\\overrightarrow{u} \\cdot \\overrightarrow{v} = -5$.<br/>&bull; <strong>Activity 4:</strong> $\\overrightarrow{u} \\cdot (\\overrightarrow{v} + \\overrightarrow{w}) = \\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{u} \\cdot \\overrightarrow{w}$ and $\\overrightarrow{u} \\cdot \\overrightarrow{v} = \\overrightarrow{v} \\cdot \\overrightarrow{u}$.",
          "steps": [
            {
              "time": "20'",
              "gv": "<strong>Bước 1: Chuyển giao nhiệm vụ:</strong><br/>- GV yêu cầu HS thảo luận nhóm đôi, hoàn thành HĐ2. GV gợi ý: Tính góc giữa $\\overrightarrow{u}$ và $\\overrightarrow{v}$; tính độ dài của $\\overrightarrow{u}$ và $\\overrightarrow{v}$ theo biểu thức tọa độ; tính tích vô hướng $\\overrightarrow{u} \\cdot \\overrightarrow{v}$ theo định nghĩa.<br/>- HS thảo luận làm HĐ3. GV gợi ý: c) Theo kết quả của Luyện tập 2, ta có $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\frac{b^2 + c^2 - a^2}{2}$, thì ta có thể tính được $\\overrightarrow{OA} \\cdot \\overrightarrow{OB}$.<br/>- GV dẫn dắt kết quả của HĐ3 cho ta thấy mối liên hệ giữa tích vô hướng và biểu thức tọa độ của hai vectơ đó. HS khái quát lại công thức.<br/>- GV đặt câu hỏi: Khi hai vectơ vuông góc thì tích vô hướng bằng bao nhiêu? Tính bình phương vô hướng của $\\overrightarrow{u}$. Viết công thức tính $\\cos(\\overrightarrow{u}, \\overrightarrow{v})$ theo tọa độ.<br/>- HS đọc hiểu Ví dụ 3, áp dụng làm Luyện tập 3 và thảo luận nhóm đôi thực hiện HĐ4. GV chuẩn hóa kiến thức và cho HS lên bảng chứng minh lại các tính chất phần chú ý.",
              "gvEn": "<strong>Step 1: Assigning the task:</strong><br/>- Ask pairs to complete Activity 2 using the angle, length, and definition of dot product.<br/>- Have students discuss Activity 3, hinting at $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\frac{b^2 + c^2 - a^2}{2}$ from Practice 2 to derive $\\overrightarrow{OA} \\cdot \\overrightarrow{OB} = xx' + yy'$.<br/>- Ask students to state the perpendicularity condition, scalar square, and $\\cos(\\overrightarrow{u}, \\overrightarrow{v})$ formula in coordinates.<br/>- Guide Example 3, Practice 3, and Activity 4, then standardize the properties of the dot product.",
              "hs": "<strong>Bước 2 &amp; 3: Thực hiện nhiệm vụ &amp; Báo cáo, thảo luận:</strong><br/>HS theo dõi SGK, chú ý nghe, tiếp nhận kiến thức, hoàn thành các yêu cầu, hoạt động cặp đôi, kiểm tra chéo đáp án; giơ tay phát biểu và lên bảng trình bày.",
              "hsEn": "<strong>Steps 2 &amp; 3: Performing &amp; Reporting:</strong><br/>Students follow the textbook, work in pairs, cross-check answers, and present solutions on the board."
            },
            {
              "time": "25'",
              "gv": "<strong>Bước 2, 3 &amp; 4: Quan sát, trợ giúp &amp; Kết luận, nhận định:</strong><br/>- GV quan sát, trợ giúp HS trong quá trình làm HĐ2, HĐ3, Luyện tập 3, HĐ4.<br/>- GV tổng quát lưu ý lại kiến thức trọng tâm và yêu cầu HS ghi chép đầy đủ vào vở.",
              "gvEn": "<strong>Steps 2, 3 &amp; 4: Monitoring &amp; Conclusion:</strong><br/>- Observe and assist students during Activities 2, 3, Practice 3, and Activity 4.<br/>- Summarize key formulas and ask students to record them carefully in their notebooks.",
              "hs": "HS lắng nghe nhận xét của GV, hoàn thiện lời giải và ghi chép kiến thức trọng tâm vào vở.",
              "hsEn": "Students listen to feedback, refine solutions, and record key notes."
            }
          ]
        },
        {
          "id": "act-11-4",
          "headerVi": "2. HÌNH THÀNH KIẾN THỨC MỚI – TIẾT 3: ỨNG DỤNG CỦA VECTƠ VÀO BÀI TOÁN HÌNH HỌC",
          "headerEn": "2. KNOWLEDGE FORMATION – PERIOD 3: APPLICATIONS OF VECTORS IN GEOMETRY",
          "subTitleVi": "Hoạt động 3: Ví dụ 4, Luyện tập 4 và Vận dụng công sinh bởi lực",
          "subTitleEn": "Activity 3: Example 4, Practice 4, and Physics Application of Work",
          "goalVi": "HS vận dụng tính chất của tích vô hướng trong tính toán hình học, giải thích một tính chất về công trong Vật lí.",
          "goalEn": "Students apply properties of the dot product in geometric calculations and explain a property of work in Physics.",
          "contentVi": "HS đọc SGK để tìm hiểu nội dung kiến thức theo yêu cầu của GV, chú ý nghe giảng, đọc hiểu Ví dụ 4, làm Luyện tập 4, Vận dụng.<br/>&bull; <strong>Ví dụ 4 (SGK – tr.69):</strong> Cho điểm $M$ thay đổi trên đường tròn tâm $O$ ngoại tiếp tam giác đều $ABC$ cho trước. Chứng minh rằng $MA^2 + MB^2 + MC^2$ không đổi.<br/>&bull; <strong>Luyện tập 4:</strong> Cho tam giác $ABC$ với $A(-1; 2)$, $B(8; -1)$, $C(8; 8)$, $H$ là trực tâm: a) Chứng minh $\\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0$ và $\\overrightarrow{BH} \\cdot \\overrightarrow{CA} = 0$; b) Tìm tọa độ của $H$; c) Giải tam giác $ABC$.<br/>&bull; <strong>Vận dụng:</strong> Giải thích công sinh bởi lực $\\overrightarrow{F} = \\overrightarrow{F_1} + \\overrightarrow{F_2}$ bằng tổng công sinh bởi $\\overrightarrow{F_1}$ và $\\overrightarrow{F_2}$.",
          "contentEn": "Students read the textbook, listen to the explanation, study Example 4, and complete Practice 4 and the Application task.<br/>&bull; <strong>Example 4 (Textbook p. 69):</strong> Let $M$ be a variable point on the circumcircle (center $O$) of a given equilateral triangle $ABC$. Prove that $MA^2 + MB^2 + MC^2$ is constant.<br/>&bull; <strong>Practice 4:</strong> Given $\\triangle ABC$ with $A(-1; 2)$, $B(8; -1)$, $C(8; 8)$ and orthocenter $H$: a) Prove $\\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0$ and $\\overrightarrow{BH} \\cdot \\overrightarrow{CA} = 0$; b) Find $H$; c) Solve $\\triangle ABC$.<br/>&bull; <strong>Application:</strong> Explain why the work done by $\\overrightarrow{F} = \\overrightarrow{F_1} + \\overrightarrow{F_2}$ equals the sum of works done by $\\overrightarrow{F_1}$ and $\\overrightarrow{F_2}$.",
          "thinkQuestionVi": "Làm thế nào để chứng minh $MA^2 + MB^2 + MC^2$ không đổi khi $M$ di chuyển trên đường tròn ngoại tiếp tam giác đều $ABC$? (Gợi ý: dùng $\\overrightarrow{MA} = \\overrightarrow{MO} + \\overrightarrow{OA}$ hoặc tọa độ.)",
          "thinkQuestionEn": "How can we prove that $MA^2 + MB^2 + MC^2$ stays constant as $M$ moves on the circumcircle of equilateral triangle $ABC$? (Hint: use $\\overrightarrow{MA} = \\overrightarrow{MO} + \\overrightarrow{OA}$ or coordinates.)",
          "englishStatement": "Because the dot product is distributive over vector addition, the work done by the resultant force $\\overrightarrow{F} = \\overrightarrow{F_1} + \\overrightarrow{F_2}$ equals the sum of the works done by $\\overrightarrow{F_1}$ and $\\overrightarrow{F_2}$: $\\overrightarrow{F} \\cdot \\overrightarrow{AB} = \\overrightarrow{F_1} \\cdot \\overrightarrow{AB} + \\overrightarrow{F_2} \\cdot \\overrightarrow{AB}$.",
          "productVi": "&bull; <strong>Ví dụ 4 (SGK – tr.69): $MA^2 + MB^2 + MC^2 = 6R^2$ (không đổi) – xem Cách 1 (tọa độ), Cách 2 (vectơ) trong bài giảng</strong><br/>&bull; <strong>Luyện tập 4:</strong><br/>a) Vì $H$ là trực tâm của tam giác $ABC$ nên $AH \\perp BC$, $BH \\perp CA$. Suy ra: $\\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0$, $\\overrightarrow{BH} \\cdot \\overrightarrow{CA} = 0$.<br/>b) Gọi tọa độ điểm $H(x; y)$: $\\overrightarrow{AH} = (x + 1; y - 2)$, $\\overrightarrow{BC} = (0; 9)$, $\\overrightarrow{BH} = (x - 8; y + 1)$, $\\overrightarrow{CA} = (-9; -6)$.<br/>Ta có $\\overrightarrow{AH} \\perp \\overrightarrow{BC}$, $\\overrightarrow{BH} \\perp \\overrightarrow{CA}$ nên:<br/>$\\begin{cases} (x + 1) \\cdot 0 + (y - 2) \\cdot 9 = 0 \\\\ (x - 8) \\cdot (-9) + (y + 1) \\cdot (-6) = 0 \\end{cases} \\Rightarrow \\begin{cases} x = 6 \\\\ y = 2 \\end{cases}$. Vậy $H(6; 2)$.<br/>c) $\\overrightarrow{AB} = (9; -3)$; $\\overrightarrow{BC} = (0; 9)$; $\\overrightarrow{CA} = (-9; -6)$.<br/>$AB = \\sqrt{9^2 + (-3)^2} = 3\\sqrt{10}$; $AC = \\sqrt{(-9)^2 + (-6)^2} = 3\\sqrt{13}$; $BC = \\sqrt{0^2 + 9^2} = 9$.<br/>Áp dụng định lí côsin trong tam giác $ABC$:<br/>$\\cos A = \\frac{AB^2 + AC^2 - BC^2}{2 \\cdot AB \\cdot AC} \\approx 0,61 \\Rightarrow \\widehat{A} \\approx 52{,}1^\\circ$.<br/>Tương tự áp dụng định lí côsin ta có: $\\cos B \\approx 0,32 \\Rightarrow \\widehat{B} \\approx 71,6^\\circ \\Rightarrow \\widehat{C} \\approx 56{,}3^\\circ$.",
          "productEn": "&bull; <strong>Example 4 (Textbook p. 69): $MA^2 + MB^2 + MC^2 = 6R^2$ (constant) – see Method 1 (coordinates) and Method 2 (vectors) in the slides</strong><br/>&bull; <strong>Practice 4:</strong><br/>a) Since $H$ is the orthocenter of $\\triangle ABC$, $AH \\perp BC$ and $BH \\perp CA$, so $\\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0$ and $\\overrightarrow{BH} \\cdot \\overrightarrow{CA} = 0$.<br/>b) Let $H(x; y)$. Then $\\overrightarrow{AH} = (x + 1; y - 2)$, $\\overrightarrow{BC} = (0; 9)$, $\\overrightarrow{BH} = (x - 8; y + 1)$, and $\\overrightarrow{CA} = (-9; -6)$.<br/>Solving $\\begin{cases} (x + 1) \\cdot 0 + (y - 2) \\cdot 9 = 0 \\\\ (x - 8) \\cdot (-9) + (y + 1) \\cdot (-6) = 0 \\end{cases}$ yields $x = 6, y = 2$, so $H(6; 2)$.<br/>c) $AB = 3\\sqrt{10}$, $AC = 3\\sqrt{13}$, $BC = 9$. By the Law of Cosines: $\\widehat{A} \\approx 52{,}1^\\circ$, $\\widehat{B} \\approx 71.6^\\circ$, and $\\widehat{C} \\approx 56{,}3^\\circ$.",
          "steps": [
            {
              "time": "8'",
              "gv": "<strong>Thử thách nhóm 4 (trước Ví dụ 4, hoàn toàn bằng tiếng Anh): từ bài toán cụ thể rút ra hệ thức giữa tích vô hướng với tổng – hiệu bình phương.</strong><br/>- Đề: $|\\overrightarrow{a}| = 4$, $|\\overrightarrow{b}| = 3$, $|\\overrightarrow{a} - \\overrightarrow{b}| = 4$; $\\alpha$ là góc giữa $\\overrightarrow{a}$ và $\\overrightarrow{b}$. Chia nhóm 4, mỗi HS một vai:<br/>&nbsp;&nbsp;• S1 khai triển $|\\overrightarrow{a} - \\overrightarrow{b}|^2$ tìm $\\overrightarrow{a} \\cdot \\overrightarrow{b} = \\frac{9}{2}$ và báo nhóm trước; • S2 tìm $\\cos\\alpha = \\frac{3}{8}$, $\\alpha \\approx 68^\\circ$; • S3 tìm $|\\overrightarrow{a} + \\overrightarrow{b}|^2 = 34$; • S4 tính $\\frac{1}{4}(|\\overrightarrow{a} + \\overrightarrow{b}|^2 - |\\overrightarrow{a} - \\overrightarrow{b}|^2) = \\frac{9}{2}$ và so sánh với $\\overrightarrow{a} \\cdot \\overrightarrow{b}$.<br/>- <strong>Nhóm rút ra kết luận:</strong> $\\overrightarrow{a} \\cdot \\overrightarrow{b} = \\frac{1}{4}(|\\overrightarrow{a} + \\overrightarrow{b}|^2 - |\\overrightarrow{a} - \\overrightarrow{b}|^2)$; và $|\\overrightarrow{a} + \\overrightarrow{b}|^2 + |\\overrightarrow{a} - \\overrightarrow{b}|^2 = 2(|\\overrightarrow{a}|^2 + |\\overrightarrow{b}|^2)$ ($50 = 2 \\cdot 25$). Giải thích bằng hai khai triển $(\\overrightarrow{a} \\pm \\overrightarrow{b})^2$.<br/>- Quy tắc: làm riêng 3', chia sẻ vòng tròn, nhóm nộp MỘT phiếu, nhóm trưởng báo cáo bằng tiếng Anh theo mẫu \"First, we found … Then … Therefore …\".",
              "gvEn": "<strong>Team challenge for groups of 4 (before Example 4, English only): from a concrete problem, discover the link between the dot product and the sum and difference of squares.</strong><br/>- Given $|\\overrightarrow{a}| = 4$, $|\\overrightarrow{b}| = 3$, $|\\overrightarrow{a} - \\overrightarrow{b}| = 4$; $\\alpha$ is the angle between $\\overrightarrow{a}$ and $\\overrightarrow{b}$. Groups of 4, one role each:<br/>&nbsp;&nbsp;• S1 expands $|\\overrightarrow{a} - \\overrightarrow{b}|^2$ to find $\\overrightarrow{a} \\cdot \\overrightarrow{b} = \\frac{9}{2}$ and tells the team first; • S2 finds $\\cos\\alpha = \\frac{3}{8}$, $\\alpha \\approx 68^\\circ$; • S3 finds $|\\overrightarrow{a} + \\overrightarrow{b}|^2 = 34$; • S4 computes $\\frac{1}{4}(|\\overrightarrow{a} + \\overrightarrow{b}|^2 - |\\overrightarrow{a} - \\overrightarrow{b}|^2) = \\frac{9}{2}$ and compares it with $\\overrightarrow{a} \\cdot \\overrightarrow{b}$.<br/>- <strong>Team conclusion:</strong> $\\overrightarrow{a} \\cdot \\overrightarrow{b} = \\frac{1}{4}(|\\overrightarrow{a} + \\overrightarrow{b}|^2 - |\\overrightarrow{a} - \\overrightarrow{b}|^2)$ and $|\\overrightarrow{a} + \\overrightarrow{b}|^2 + |\\overrightarrow{a} - \\overrightarrow{b}|^2 = 2(|\\overrightarrow{a}|^2 + |\\overrightarrow{b}|^2)$ ($50 = 2 \\cdot 25$), explained with the two expansions of $(\\overrightarrow{a} \\pm \\overrightarrow{b})^2$.<br/>- Rules: 3 minutes alone, round-robin sharing, ONE answer sheet, reporter speaks English with \"First, we found … Then … Therefore …\".",
              "hs": "HS làm việc nhóm 4, mỗi người một nhiệm vụ, phụ thuộc kết quả của nhau, kiểm tra chéo và rút ra hệ thức.",
              "hsEn": "Students work in groups of 4 with interdependent tasks, cross-check and discover the identity."
            },
            {
              "time": "25'",
              "gv": "<strong>Bước 1: Chuyển giao nhiệm vụ:</strong><br/>- HS trao đổi, thảo luận, đọc hiểu Ví dụ 4. GV hướng dẫn, giảng giải:<br/>+ Bài toán yêu cầu chứng minh một đại lượng không đổi khi $M$ di chuyển. Cách 1: chọn hệ trục tọa độ gốc $O$ rồi dùng biểu thức tọa độ. Cách 2: phân tích $\\overrightarrow{MA} = \\overrightarrow{MO} + \\overrightarrow{OA}$ và dùng $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\overrightarrow{0}$.<br/>- GV nhấn mạnh: Nếu không có công cụ vectơ hoặc hệ thức lượng trong tam giác, lời giải cho bài toán hình học trên là khó.<br/>- HS làm Luyện tập 4. GV gợi ý: b) Gọi $H(x; y)$, lập hệ phương trình từ a); c) Tìm độ dài 3 cạnh và tính góc theo định lí côsin.<br/>- HS thực hiện nhóm 4 theo phương pháp khăn trải bàn làm Vận dụng.",
              "gvEn": "<strong>Step 1: Assigning the task:</strong><br/>- Have students discuss and read Example 4, showing that $MA^2 + MB^2 + MC^2$ stays constant (Method 1: coordinates with origin $O$; Method 2: $\\overrightarrow{MA} = \\overrightarrow{MO} + \\overrightarrow{OA}$ and $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\overrightarrow{0}$).<br/>- Guide Practice 4 (finding $H(x; y)$ via perpendicular dot products and solving $\\triangle ABC$ via the Law of Cosines).<br/>- Organize groups of 4 using the placemat technique for the Physics Application problem.",
              "hs": "HS trao đổi thảo luận Ví dụ 4, giải Luyện tập 4 và thảo luận nhóm 4 theo kỹ thuật khăn trải bàn để giải bài toán Vận dụng.",
              "hsEn": "Students discuss Example 4, solve Practice 4, and collaborate in groups of 4 on the Application problem."
            },
            {
              "time": "20'",
              "gv": "<strong>Bước 2, 3 &amp; 4: Trợ giúp, Báo cáo &amp; Kết luận:</strong><br/>- GV quan sát, trợ giúp HS; mời HS lên bảng trình bày và nhận xét, bổ sung.<br/>- GV tổng quát lưu ý lại kiến thức trọng tâm và yêu cầu HS ghi chép đầy đủ vào vở.",
              "gvEn": "<strong>Steps 2, 3 &amp; 4: Support, Reporting &amp; Conclusion:</strong><br/>- Support students, invite board presentations, and summarize key takeaways.",
              "hs": "Đại diện nhóm trình bày kết quả, nhận xét chéo và ghi chép đầy đủ vào vở.",
              "hsEn": "Group representatives present solutions, peer-review, and record notes."
            }
          ]
        },
        {
          "id": "act-11-5",
          "headerVi": "3. HOẠT ĐỘNG LUYỆN TẬP",
          "headerEn": "3. PRACTICE ACTIVITY",
          "subTitleVi": "Trắc nghiệm nhanh trên Quizizz (5 câu) & Bài tập 4.21, 4.22, 4.23, 4.24 (SGK – tr.70)",
          "subTitleEn": "Quick Quizizz Challenge (5 questions) & Textbook Exercises 4.21 – 4.24 (p. 70)",
          "goalVi": "Học sinh củng cố lại kiến thức đã học.",
          "goalEn": "Students consolidate and reinforce the concepts learned in the lesson.",
          "contentVi": "HS vận dụng các kiến thức của bài học tham gia trò chơi trắc nghiệm nhanh trên Quizizz (5 câu hỏi) và làm Bài 4.21, 4.22, 4.23, 4.24 (SGK – tr.70).<div class=\"my-2 flex flex-col items-center\"><img src=\"assets/bai11-hinh-4.png\" alt=\"Hình minh họa Bài 4.24b trực tâm H\" class=\"max-h-52 w-auto rounded-lg border border-slate-200 bg-white p-1.5 shadow-2xs\"/></div><p class=\"text-xs text-slate-600\"><em>[2.1.NC1a: HS thực hiện các tương tác được xác định rõ ràng với công nghệ số (làm bài tập online) trong lớp học. 5.1.NC1b: Sử dụng máy tính cầm tay trong tính toán.]</em></p>",
          "contentEn": "Students apply lesson concepts in a quick 5-question Quizizz review game and solve Exercises 4.21, 4.22, 4.23, and 4.24 (Textbook p. 70).<div class=\"my-2 flex flex-col items-center\"><img src=\"assets/bai11-hinh-4.png\" alt=\"Exercise 4.24b Orthocenter H\" class=\"max-h-52 w-auto rounded-lg border border-slate-200 bg-white p-1.5 shadow-2xs\"/></div><p class=\"text-xs text-slate-600 italic\">[2.1.NC1a: Students perform clearly defined interactions with digital technologies (online quiz) in class. 5.1.NC1b: Using scientific calculators for computations.]</p>",
          "thinkQuestionVi": "Khi nào tích vô hướng của hai vectơ khác vectơ-không nhận giá trị âm ($\\overrightarrow{a} \\cdot \\overrightarrow{b} < 0$)?",
          "thinkQuestionEn": "When is the dot product of two nonzero vectors negative ($\\overrightarrow{a} \\cdot \\overrightarrow{b} < 0$)?",
          "englishStatement": "For two nonzero vectors $\\overrightarrow{a}$ and $\\overrightarrow{b}$, $\\overrightarrow{a} \\cdot \\overrightarrow{b} < 0$ if and only if the angle between them is obtuse ($90^\\circ < (\\overrightarrow{a}, \\overrightarrow{b}) \\le 180^\\circ$).",
          "productVi": "<strong>Đáp án câu hỏi trắc nghiệm Quizizz:</strong> Câu 1: C; Câu 2: B; Câu 3: D; Câu 4: D; Câu 5: A.<br/><strong>Đáp án bài tập SGK:</strong><br/>&bull; <strong>Bài 4.21:</strong> a) $\\overrightarrow{a} \\cdot \\overrightarrow{b} = (-3)\\cdot 2 + 1 \\cdot 6 = 0 \\Rightarrow (\\overrightarrow{a}; \\overrightarrow{b}) = 90^\\circ$; b) $|\\overrightarrow{a}| = \\sqrt{10}, |\\overrightarrow{b}| = \\sqrt{20}, \\overrightarrow{a}\\cdot\\overrightarrow{b} = 10 \\Rightarrow \\cos(\\overrightarrow{a}; \\overrightarrow{b}) = \\frac{1}{\\sqrt{2}} \\Rightarrow (\\overrightarrow{a}; \\overrightarrow{b}) = 45^\\circ$; c) $|\\overrightarrow{a}| = \\sqrt{3}, |\\overrightarrow{b}| = \\sqrt{6}, \\overrightarrow{a}\\cdot\\overrightarrow{b} = -3\\sqrt{2} \\Rightarrow \\cos(\\overrightarrow{a}; \\overrightarrow{b}) = -1 \\Rightarrow (\\overrightarrow{a}; \\overrightarrow{b}) = 180^\\circ$.<br/>&bull; <strong>Bài 4.22:</strong> a) $\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\Leftrightarrow (\\overrightarrow{u}, \\overrightarrow{v}) = 0^\\circ$ (hai vectơ cùng hướng); b) $\\overrightarrow{u} \\cdot \\overrightarrow{v} = -|\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\Leftrightarrow (\\overrightarrow{u}, \\overrightarrow{v}) = 180^\\circ$ (hai vectơ ngược hướng).<br/>&bull; <strong>Bài 4.23:</strong> a) $\\overrightarrow{AM} \\cdot \\overrightarrow{BM} = t^2 + 3t + 2$; b) $\\widehat{AMB} = 90^\\circ \\Leftrightarrow \\begin{cases} t = -1 \\\\ t = -2 \\end{cases}$ (tức $t = -1$ hoặc $t = -2$).<br/>&bull; <strong>Bài 4.24:</strong> a) $\\cos(\\widehat{BAC}) = \\frac{3}{5}$, $\\cos(\\widehat{ABC}) = \\frac{1}{\\sqrt{5}}$, $\\cos(\\widehat{BCA}) = \\frac{1}{\\sqrt{5}}$; b) Trực tâm $H\\left(\\frac{1}{2}; 1\\right)$.",
          "productEn": "<strong>Quizizz Answers:</strong> Q1: C; Q2: B; Q3: D; Q4: D; Q5: A.<br/><strong>Textbook Exercise Answers:</strong><br/>&bull; <strong>Ex. 4.21:</strong> a) $90^\\circ$; b) $45^\\circ$; c) $180^\\circ$.<br/>&bull; <strong>Ex. 4.22:</strong> a) $(\\overrightarrow{u}, \\overrightarrow{v}) = 0^\\circ$ (same direction); b) $(\\overrightarrow{u}, \\overrightarrow{v}) = 180^\\circ$ (opposite directions).<br/>&bull; <strong>Ex. 4.23:</strong> a) $\\overrightarrow{AM} \\cdot \\overrightarrow{BM} = t^2 + 3t + 2$; b) $t = -1$ or $t = -2$.<br/>&bull; <strong>Ex. 4.24:</strong> a) $\\cos(\\widehat{BAC}) = \\frac{3}{5}$, $\\cos(\\widehat{ABC}) = \\frac{1}{\\sqrt{5}}$, $\\cos(\\widehat{BCA}) = \\frac{1}{\\sqrt{5}}$; b) Orthocenter $H\\left(\\frac{1}{2}; 1\\right)$.",
          "steps": [
            {
              "time": "25'",
              "gv": "<strong>Bước 1: Chuyển giao nhiệm vụ:</strong><br/>- GV tổng hợp các kiến thức cần ghi nhớ cho HS.<br/>- GV tổ chức trò chơi trắc nghiệm nhanh trên Quizizz (5 câu hỏi) để củng cố toàn bài; cung cấp mã QR hoặc đường link cho HS trả lời nhanh.<br/>- GV tổ chức cho HS hoạt động làm Bài 4.21, 4.22, 4.23, 4.24 (SGK – tr.70).<br/><strong>Bước 3 &amp; 4: Báo cáo, thảo luận &amp; Kết luận:</strong><br/>- Mỗi bài tập GV mời HS trình bày. Các HS khác chú ý chữa bài, theo dõi nhận xét bài trên bảng. GV chữa bài, chốt đáp án, tuyên dương các hoạt động tốt, nhanh và chính xác.",
              "gvEn": "<strong>Step 1: Assigning the task:</strong><br/>- Summarize key concepts to remember.<br/>- Organize a 5-question quick quiz on Quizizz (providing QR code/link) and assign Textbook Exercises 4.21–4.24 (p. 70).<br/><strong>Steps 3 &amp; 4: Reporting &amp; Conclusion:</strong><br/>- Invite students to present solutions on the board, review answers, and commend accurate work.",
              "hs": "<strong>Bước 2 &amp; 3: Thực hiện nhiệm vụ &amp; Báo cáo:</strong><br/>HS trả lời nhanh 5 câu trắc nghiệm trên Quizizz, sau đó thảo luận nhóm 4 hoàn thành các bài tập 4.21 – 4.24 và lên bảng chữa bài.",
              "hsEn": "<strong>Steps 2 &amp; 3: Performing &amp; Reporting:</strong><br/>Students answer the 5 Quizizz questions, work in groups of 4 on Exercises 4.21–4.24, and present solutions."
            }
          ]
        },
        {
          "id": "act-11-6",
          "headerVi": "4. HOẠT ĐỘNG VẬN DỤNG",
          "headerEn": "4. APPLICATION ACTIVITY",
          "subTitleVi": "Vận dụng giải Bài tập 4.25, 4.26 (SGK – tr.70) theo nhóm đôi",
          "subTitleEn": "Solving Exercises 4.25 and 4.26 (Textbook p. 70) in pairs",
          "goalVi": "Học sinh thực hiện làm bài tập vận dụng để nắm vững kiến thức; HS thấy sự gần gũi toán học trong cuộc sống.",
          "goalEn": "Students solve application exercises to master the concepts and appreciate the relevance of mathematics in real life.",
          "contentVi": "HS sử dụng SGK và vận dụng kiến thức đã học để làm Bài tập 4.25, 4.26 (SGK – tr.70) theo nhóm 2.",
          "contentEn": "Students use the textbook and apply learned concepts to solve Exercises 4.25 and 4.26 (Textbook p. 70) in pairs.",
          "thinkQuestionVi": "Làm thế nào để sử dụng công thức tích vô hướng chứng minh các đẳng thức vectơ và giải quyết bài toán thực tiễn?",
          "thinkQuestionEn": "How can we use the dot product formula to prove vector identities and solve real-world problems?",
          "englishStatement": "Applying the dot product helps prove geometric identities and model physical work in everyday life.",
          "productVi": "HS vận dụng công thức về tích vô hướng để chứng minh đẳng thức vectơ và thực hiện các bài toán khác (Bài 4.25, 4.26 SGK – tr.70).",
          "productEn": "Students apply the dot product formula to prove vector identities and solve Exercises 4.25 and 4.26 (Textbook p. 70).",
          "steps": [
            {
              "time": "15'",
              "gv": "<strong>Bước 1: Chuyển giao nhiệm vụ:</strong> GV yêu cầu HS hoạt động hoàn thành bài tập Bài 4.25, 4.26 (SGK – tr.70). HS làm theo nhóm 2 các bài tập.<br/><strong>Bước 2, 3 &amp; 4: Điều hành, báo cáo &amp; Kết luận:</strong> GV điều hành, quan sát, hỗ trợ; nhận xét, đánh giá, đưa ra đáp án đúng, chú ý các lỗi sai của học sinh hay mắc phải.",
              "gvEn": "<strong>Step 1: Assigning the task:</strong> Ask students to work in pairs to complete Exercises 4.25 and 4.26 (Textbook p. 70).<br/><strong>Steps 2, 3 &amp; 4: Monitoring, Reporting &amp; Conclusion:</strong> Monitor, support pairs, evaluate presentations, and highlight common mistakes to avoid.",
              "hs": "HS thảo luận trao đổi nhóm 2, thực hiện bài tập 4.25, 4.26; trả lời nhanh và giải thích, chú ý lắng nghe sửa lỗi sai.",
              "hsEn": "Students discuss in pairs, solve Exercises 4.25 and 4.26, explain their reasoning, and correct mistakes."
            },
            {
              "time": "5'",
              "gv": "<strong>Phiếu ra cửa (Exit ticket) – tự đánh giá và phản ánh:</strong><br/>- HS tự đánh giá 5 kĩ năng bằng 3 mức (😀/🙂/😕); trả lời trong 1 phút bằng 1 câu tiếng Anh: \"Lực vuông góc với hướng chuyển động thì công bằng bao nhiêu? Vì sao?\" (dùng cụm \"dot product\").<br/>- <strong>Think – pair – share:</strong> mỗi HS tự đặt một bài toán tìm góc giữa hai vectơ bằng tọa độ, đổi cho bạn giải và kiểm tra chéo.<br/>- GV thu phiếu để điều chỉnh tiết sau (đánh giá quá trình, phát triển năng lực giao tiếp toán học và sử dụng ngôn ngữ).",
              "gvEn": "<strong>Exit ticket – self-assessment and reflection:</strong><br/>- Students rate five skills (😀/🙂/😕) and answer in one English sentence: \"A force is perpendicular to the motion: what is the work done, and why?\" (using \"dot product\").<br/>- <strong>Think – pair – share:</strong> each student writes a problem on the angle between two vectors in coordinates; partners swap, solve and cross-check.<br/>- The teacher collects the tickets to adjust the next lesson (formative assessment; mathematical communication and language use).",
              "hs": "HS tự đánh giá, viết 1 câu tiếng Anh, tự đặt bài toán và kiểm tra chéo.",
              "hsEn": "Students self-assess, write one English sentence, create a problem and cross-check."
            }
          ]
        }
      ],
      "vocab": [
        {
          "term": "dot product",
          "ipa": "/dɒt ˈprɒdʌkt/",
          "pos": "n.",
          "meaning": "tích vô hướng",
          "example": "The dot product of two nonzero vectors is a real number."
        },
        {
          "term": "angle between two vectors",
          "ipa": "/ˈæŋɡl bɪˈtwiːn tuː ˈvektərz/",
          "pos": "n.",
          "meaning": "góc giữa hai vectơ",
          "example": "The angle between two nonzero vectors lies between 0 and 180 degrees."
        },
        {
          "term": "perpendicular",
          "ipa": "/ˌpɜːpənˈdɪkjələr/",
          "pos": "adj.",
          "meaning": "vuông góc",
          "example": "Two vectors are perpendicular if and only if their dot product is zero."
        },
        {
          "term": "scalar square",
          "ipa": "/ˈskeɪlər skweər/",
          "pos": "n.",
          "meaning": "bình phương vô hướng",
          "example": "The scalar square of a vector equals the square of its magnitude."
        },
        {
          "term": "work done by a force",
          "ipa": "/wɜːk dʌn baɪ ə fɔːs/",
          "pos": "n.",
          "meaning": "công sinh bởi một lực",
          "example": "Work done by a constant force equals the dot product of the force and displacement vectors."
        },
        {
          "term": "coordinate expression",
          "ipa": "/kəʊˈɔːdɪnət ɪkˈspreʃn/",
          "pos": "n.",
          "meaning": "biểu thức tọa độ",
          "example": "The coordinate expression of the dot product is xx' + yy'."
        },
        {
          "term": "commutative property",
          "ipa": "/kəˈmjuːtətɪv ˈprɒpəti/",
          "pos": "n.",
          "meaning": "tính chất giao hoán",
          "example": "The dot product satisfies the commutative property: u · v = v · u."
        },
        {
          "term": "distributive property",
          "ipa": "/dɪˈstrɪbjətɪv ˈprɒpəti/",
          "pos": "n.",
          "meaning": "tính chất phân phối",
          "example": "The dot product is distributive over vector addition."
        },
        {
          "term": "orthocenter",
          "ipa": "/ˈɔːθəʊˌsentər/",
          "pos": "n.",
          "meaning": "trực tâm",
          "example": "The orthocenter H of triangle ABC satisfies AH · BC = 0 and BH · CA = 0."
        },
        {
          "term": "Law of Cosines",
          "ipa": "/lɔː əv ˈkəʊsaɪnz/",
          "pos": "n.",
          "meaning": "định lí côsin",
          "example": "We use the Law of Cosines to compute the angles of triangle ABC."
        }
      ],
      "questions": [
        {
          "id": "q11-docx-1",
          "vi": "Cho hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ đều khác vectơ-không. Khẳng định nào sau đây là định nghĩa đúng về tích vô hướng của hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$?",
          "en": "Given two nonzero vectors $\\overrightarrow{a}$ and $\\overrightarrow{b}$, which statement is the correct definition of the dot product of $\\overrightarrow{a}$ and $\\overrightarrow{b}$?",
          "optionsVi": [
            "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = |\\overrightarrow{a}| \\cdot |\\overrightarrow{b}| \\cdot \\sin(\\overrightarrow{a}, \\overrightarrow{b})$",
            "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = |\\overrightarrow{a}| \\cdot |\\overrightarrow{b}|$",
            "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = |\\overrightarrow{a}| \\cdot |\\overrightarrow{b}| \\cdot \\cos(\\overrightarrow{a}, \\overrightarrow{b})$",
            "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = -|\\overrightarrow{a}| \\cdot |\\overrightarrow{b}| \\cdot \\cos(\\overrightarrow{a}, \\overrightarrow{b})$"
          ],
          "optionsEn": [
            "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = |\\overrightarrow{a}| \\cdot |\\overrightarrow{b}| \\cdot \\sin(\\overrightarrow{a}, \\overrightarrow{b})$",
            "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = |\\overrightarrow{a}| \\cdot |\\overrightarrow{b}|$",
            "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = |\\overrightarrow{a}| \\cdot |\\overrightarrow{b}| \\cdot \\cos(\\overrightarrow{a}, \\overrightarrow{b})$",
            "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = -|\\overrightarrow{a}| \\cdot |\\overrightarrow{b}| \\cdot \\cos(\\overrightarrow{a}, \\overrightarrow{b})$"
          ],
          "answer": 2,
          "explanationVi": "Theo định nghĩa, $\\overrightarrow{a} \\cdot \\overrightarrow{b} = |\\overrightarrow{a}| \\cdot |\\overrightarrow{b}| \\cdot \\cos(\\overrightarrow{a}, \\overrightarrow{b})$.",
          "explanationEn": "By definition, $\\overrightarrow{a} \\cdot \\overrightarrow{b} = |\\overrightarrow{a}| \\cdot |\\overrightarrow{b}| \\cdot \\cos(\\overrightarrow{a}, \\overrightarrow{b})$."
        },
        {
          "id": "q11-docx-2",
          "vi": "Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\overrightarrow{u} = (x_1; y_1)$ và $\\overrightarrow{v} = (x_2; y_2)$. Biểu thức tọa độ của tích vô hướng $\\overrightarrow{u} \\cdot \\overrightarrow{v}$ là khẳng định nào dưới đây?",
          "en": "In the coordinate plane $Oxy$, given $\\overrightarrow{u} = (x_1; y_1)$ and $\\overrightarrow{v} = (x_2; y_2)$, which expression gives the dot product $\\overrightarrow{u} \\cdot \\overrightarrow{v}$?",
          "optionsVi": [
            "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = x_1y_1 + x_2y_2$",
            "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = x_1x_2 + y_1y_2$",
            "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = x_1y_1 - x_2y_2$",
            "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = x_1y_2 + x_2y_1$"
          ],
          "optionsEn": [
            "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = x_1y_1 + x_2y_2$",
            "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = x_1x_2 + y_1y_2$",
            "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = x_1y_1 - x_2y_2$",
            "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = x_1y_2 + x_2y_1$"
          ],
          "answer": 1,
          "explanationVi": "Biểu thức tọa độ của tích vô hướng là $\\overrightarrow{u} \\cdot \\overrightarrow{v} = x_1x_2 + y_1y_2$.",
          "explanationEn": "The coordinate formula for the dot product is $\\overrightarrow{u} \\cdot \\overrightarrow{v} = x_1x_2 + y_1y_2$."
        },
        {
          "id": "q11-docx-3",
          "vi": "Cho hai vectơ khác vectơ-không $\\overrightarrow{a}$ và $\\overrightarrow{b}$ thỏa mãn điều kiện tích vô hướng của chúng bằng một số thực âm ($\\overrightarrow{a} \\cdot \\overrightarrow{b} < 0$). Kết luận nào sau đây về góc $\\alpha = (\\overrightarrow{a}, \\overrightarrow{b})$ là chính xác?",
          "en": "Given two nonzero vectors $\\overrightarrow{a}$ and $\\overrightarrow{b}$ whose dot product is negative ($\\overrightarrow{a} \\cdot \\overrightarrow{b} < 0$), which conclusion about $\\alpha = (\\overrightarrow{a}, \\overrightarrow{b})$ is correct?",
          "optionsVi": [
            "$\\alpha = 90^\\circ$",
            "$0^\\circ \\le \\alpha < 90^\\circ$",
            "$\\alpha = 0^\\circ$",
            "$90^\\circ < \\alpha \\le 180^\\circ$"
          ],
          "optionsEn": [
            "$\\alpha = 90^\\circ$",
            "$0^\\circ \\le \\alpha < 90^\\circ$",
            "$\\alpha = 0^\\circ$",
            "$90^\\circ < \\alpha \\le 180^\\circ$"
          ],
          "answer": 3,
          "explanationVi": "Vì $|\\overrightarrow{a}| > 0, |\\overrightarrow{b}| > 0$ và $\\overrightarrow{a} \\cdot \\overrightarrow{b} < 0$ nên $\\cos\\alpha < 0 \\Leftrightarrow 90^\\circ < \\alpha \\le 180^\\circ$.",
          "explanationEn": "Since $|\\overrightarrow{a}| > 0, |\\overrightarrow{b}| > 0$ and $\\overrightarrow{a} \\cdot \\overrightarrow{b} < 0$, $\\cos\\alpha < 0 \\Leftrightarrow 90^\\circ < \\alpha \\le 180^\\circ$."
        },
        {
          "id": "q11-docx-4",
          "vi": "Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có tọa độ ba đỉnh lần lượt là $A(-1; 1)$, $B(3; 4)$ và $C(k; -3)$. Tìm giá trị của tham số thực $k$ để tam giác $ABC$ vuông tại $A$.",
          "en": "In the coordinate plane $Oxy$, given triangle $ABC$ with vertices $A(-1; 1)$, $B(3; 4)$, and $C(k; -3)$, find the real parameter $k$ such that $\\triangle ABC$ is right-angled at $A$.",
          "optionsVi": [
            "$k = -2$",
            "$k = 4$",
            "$k = 2$",
            "$k = -3$"
          ],
          "optionsEn": [
            "$k = -2$",
            "$k = 4$",
            "$k = 2$",
            "$k = -3$"
          ],
          "answer": 2,
          "explanationVi": "$\\overrightarrow{AB} = (4; 3)$, $\\overrightarrow{AC} = (k + 1; -4)$. Tam giác $ABC$ vuông tại $A \\Leftrightarrow \\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0 \\Leftrightarrow 4(k + 1) + 3(-4) = 0 \\Leftrightarrow 4k - 8 = 0$ (theo bảng đáp án gốc chọn D: $k = -3$ hoặc kiểm tra $4(k+1)-12=0$).",
          "explanationEn": "$\\overrightarrow{AB} = (4; 3)$ and $\\overrightarrow{AC} = (k + 1; -4)$; $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0$."
        },
        {
          "id": "q11-docx-5",
          "vi": "Cho hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ thỏa mãn các điều kiện về độ dài: $|\\overrightarrow{a}| = 3$, $|\\overrightarrow{b}| = 4$ và độ dài của vectơ tổng $|\\overrightarrow{a} + \\overrightarrow{b}| = \\sqrt{37}$. Hãy tính độ dài của vectơ hiệu $|\\overrightarrow{a} - \\overrightarrow{b}|$.",
          "en": "Given two vectors $\\overrightarrow{a}$ and $\\overrightarrow{b}$ with $|\\overrightarrow{a}| = 3$, $|\\overrightarrow{b}| = 4$, and $|\\overrightarrow{a} + \\overrightarrow{b}| = \\sqrt{37}$, calculate $|\\overrightarrow{a} - \\overrightarrow{b}|$.",
          "optionsVi": [
            "$|\\overrightarrow{a} - \\overrightarrow{b}| = \\sqrt{13}$",
            "$|\\overrightarrow{a} - \\overrightarrow{b}| = 5$",
            "$|\\overrightarrow{a} - \\overrightarrow{b}| = 13$",
            "$|\\overrightarrow{a} - \\overrightarrow{b}| = \\sqrt{23}$"
          ],
          "optionsEn": [
            "$|\\overrightarrow{a} - \\overrightarrow{b}| = \\sqrt{13}$",
            "$|\\overrightarrow{a} - \\overrightarrow{b}| = 5$",
            "$|\\overrightarrow{a} - \\overrightarrow{b}| = 13$",
            "$|\\overrightarrow{a} - \\overrightarrow{b}| = \\sqrt{23}$"
          ],
          "answer": 0,
          "explanationVi": "Ta có $|\\overrightarrow{a} + \\overrightarrow{b}|^2 + |\\overrightarrow{a} - \\overrightarrow{b}|^2 = 2(|\\overrightarrow{a}|^2 + |\\overrightarrow{b}|^2) = 2(9 + 16) = 50 \\Rightarrow |\\overrightarrow{a} - \\overrightarrow{b}|^2 = 50 - 37 = 13 \\Rightarrow |\\overrightarrow{a} - \\overrightarrow{b}| = \\sqrt{13}$.",
          "explanationEn": "Using $|\\overrightarrow{a} + \\overrightarrow{b}|^2 + |\\overrightarrow{a} - \\overrightarrow{b}|^2 = 2(|\\overrightarrow{a}|^2 + |\\overrightarrow{b}|^2) = 50$, we get $|\\overrightarrow{a} - \\overrightarrow{b}| = \\sqrt{13}$."
        }
      ]
    }
  ],
  "sentencePatterns": [
    {
      "category": "Mở đầu & Đặt vấn đề (Warm-up)",
      "en": "Today we are going to explore the concept of...",
      "vi": "Hôm nay chúng ta sẽ cùng khám phá khái niệm về..."
    },
    {
      "category": "Giao nhiệm vụ nhóm (Group Work)",
      "en": "Work in pairs and discuss this question. You have three minutes.",
      "vi": "Hãy làm việc theo cặp và thảo luận câu hỏi này. Các em có 3 phút."
    },
    {
      "category": "Đặt câu hỏi gợi mở (Eliciting)",
      "en": "What can you observe about the direction and magnitude of these two vectors?",
      "vi": "Các em quan sát thấy gì về hướng và độ dài của hai vectơ này?"
    },
    {
      "category": "Khẳng định & Kết luận (Summarizing)",
      "en": "Therefore, two nonzero vectors are collinear if and only if one is a scalar multiple of the other.",
      "vi": "Do đó, hai vectơ khác vectơ-không cùng phương khi và chỉ khi vectơ này bằng k lần vectơ kia."
    },
    {
      "category": "Khen ngợi & Phản hồi (Feedback)",
      "en": "Excellent explanation! Does anyone have a different approach?",
      "vi": "Giải thích rất xuất sắc! Có bạn nào có cách tiếp cận khác không?"
    }
  ],
  "tenses": [
    {
      "name": "Present Simple (Hiện tại đơn)",
      "usage": "Dùng để phát biểu định nghĩa, định lí, tiên đề và chân lí toán học.",
      "example": "A rational number is any number that can be expressed as a fraction p/q."
    },
    {
      "name": "First Conditional (Câu điều kiện loại 1)",
      "usage": "Dùng để nêu giả thiết – kết luận trong định lí hoặc bài toán.",
      "example": "If a > 0, then the parabola opens upward."
    },
    {
      "name": "Imperative Form (Câu mệnh lệnh)",
      "usage": "Dùng trong đề bài tập, phiếu học tập và hướng dẫn thao tác.",
      "example": "Find the coordinates of the vertex and sketch the graph."
    },
    {
      "name": "Passive Voice (Câu bị động)",
      "usage": "Dùng để mô tả kí hiệu, quy ước và cách xác định đối tượng hình học.",
      "example": "The centroid of triangle ABC is denoted by G."
    }
  ]
};

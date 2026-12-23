function initFinalBanks(){
addFinalBank(0,[
['Limits',[
'As x approaches 3, what does (x² − 9)/(x − 3) approach?|6|0|3|Cancel x − 3 before evaluating x + 3.',
'Find lim sin(4x)/x as x → 0, in radians.|4|1|0|Multiply sin(4x)/(4x) by 4.',
'Which condition guarantees continuity at x = a?|The limit equals f(a)|Only the left limit exists|f(a) is positive',
'As x grows without bound, (5x² + 3)/(2x² − 1) approaches…|5/2|0|2/5|Compare the leading coefficients.']],
['Differentiation',[
'Find the slope of y = 3x² − 4x at x = 2.|8|4|12|Evaluate 6x − 4 at 2.',
'Differentiate x² cos x.|2x cos x − x² sin x|−2x sin x|2x cos x + x² sin x|Use the product rule.',
'Find the derivative of (2x + 1)⁵.|10(2x + 1)⁴|5(2x + 1)⁴|10(2x + 1)⁵|Multiply by the inner derivative, 2.',
'If x² + y² = 25, find dy/dx at (3,4).|−3/4|3/4|−4/3|2x + 2y y′ = 0.',
'For y = sin(3x²), find y′.|6x cos(3x²)|3 cos(3x²)|−6x sin(3x²)|Differentiate the outer sine and multiply by 6x.',
'What is the derivative of x/(x + 1)?|1/(x + 1)²|x/(x + 1)²|1|The quotient-rule numerator is (x + 1) − x.']],
['Applications',[
'Where is the minimum of f(x) = x² − 6x + 8?|x = 3|x = 6|x = −3|Set 2x − 6 equal to zero. The parabola opens upward.',
'If f′ changes from positive to negative at a point, what occurs there?|A local maximum|A local minimum|A vertical asymptote',
'Where does x³ − 3x increase?|x < −1 or x > 1|−1 < x < 1|All real numbers|3x² − 3 is positive outside the two roots.']],
["2.2 · WS 10", ["Evaluate lim (2x² − 5x + 1) at x → −2.|19|−1|17|Substitute −2 to get 8 + 10 + 1.", "As x → 4, find (√x − 2)/(x − 4).|1/4|0|4|Multiply by the conjugate to obtain 1/(√x + 2).", "Find lim (x² + x − 6)/(x − 2) as x → 2.|5|3|0|Factor the numerator as (x − 2)(x + 3)."]],
["2.4 · WS 12, 14–16", ["As x approaches 0 from the left, what is x/abs(x)?|−1|1|0|On this side abs(x) = −x.", "Find lim tan(3x)/sin(2x) as x → 0, in radians.|3/2|2/3|1|Both tan u and sin u behave like u near zero.", "For x < 1 use 2x and for x ≥ 1 use 4 − x. What is the limit at 1?|Does not exist|2|3|The left limit is 2 and the right limit is 3.", "As x approaches 5 from below, 1/(x − 5) approaches…|−∞|+∞|0|The denominator approaches zero through negative values."]],
["2.5 · WS 17–18", ["What horizontal asymptote does (4x² + 2)/(x³ + 1) have?|y = 0|y = 4|x = −1|The denominator has higher degree.", "Which vertical asymptote remains in (x − 1)/(x² − 1)?|x = −1|x = 1|x = 0|The factor x − 1 cancels, leaving a hole at 1.", "As x → −∞, √(x² + 1)/x approaches…|−1|1|0|The dominant numerator is the absolute value of x."]],
["2.6 · WS 19", ["What value at x = 3 makes (x² − 9)/(x − 3) continuous there?|6|3|0|The limit of x + 3 at 3 is 6.", "A continuous f has f(0) = −2 and f(4) = 3. Which statement is guaranteed?|A zero lies in (0,4)|Exactly one zero exists|f is increasing|Use the intermediate value theorem."]],
["3.2 · WS 21", ["Which function is the derivative of f(x) = x² − 5x?|2x − 5|x − 5|2x|The derivative gives the slope at every x.", "At what point is f(x) = abs(x − 4) not differentiable?|4|−4|0|At the corner the slopes disagree."]],
["3.3 · WS 22–23", ["Differentiate 4/x³.|−12/x⁴|12/x²|−3/x⁴|Apply the power rule to 4x⁻³.", "For f(x) = (x² + 1)(x − 2), find f′(2).|5|4|0|The first product-rule term vanishes and the other gives 5."]],
["3.4 · WS 24", ["A position is s(t) = t³ − 4t meters. Find velocity at 2 seconds.|8 m/s|12 m/s|4 m/s|Evaluate 3t² − 4.", "For s(t) = 3t² + 5t, find acceleration.|6|6t + 5|3|Acceleration is the second derivative."]],
["3.5 · WS 25", ["Differentiate 3 cos x − tan x.|−3 sin x − sec² x|3 sin x − sec² x|−3 sin x + sec² x", "What is the derivative of sec x?|sec x tan x|−csc x cot x|sec² x"]],
["3.6 · WS 26–27", ["Differentiate √(1 + x²).|x/√(1 + x²)|1/(2√(1 + x²))|2x√(1 + x²)|The inner derivative 2x cancels the factor 1/2.", "Find d/dx of cos²(2x).|−4 cos(2x) sin(2x)|−2 sin(2x)|4 sin(2x)|Apply both layers of the chain rule."]],
["3.7 · WS 28", ["If xy = 12, find y′ at (3,4).|−4/3|4/3|−3/4|xy′ + y = 0.", "If y³ + x = 9, what is dy/dx at (1,2)?|−1/12|−1/6|1/12|3y²y′ = −1."]],
["4.1 · WS 30", ["Find the absolute maximum value of x² − 2x on [0,4].|8|−1|0|Compare f(0), f(1) and f(4).", "Which values must you compare for absolute extrema of a continuous function on a closed interval?|Endpoint and interior critical values|Only endpoints|Only where f′ = 0"]],
["4.4 · Concavity and curve sketching", ["On which interval is y = x³ − 6x² concave upward?|x > 2|x < 2|x > 0|The second derivative 6x − 12 is positive for x > 2.", "Why is x = 0 not an inflection point of y = x⁴?|The concavity does not change|The derivative is undefined|The second derivative is negative there|12x² stays positive on both sides of zero.", "If f′(3) = 0 and f″(3) < 0, what does the second derivative test give?|A local maximum at 3|A local minimum at 3|An inflection point at 3|The graph is concave down at the stationary point."]],
["4.3 · WS 31", ["If f′ goes from negative to positive at c, what occurs?|Local minimum|Local maximum|No extremum", "For f(x) = x³, why is 0 not a local extremum?|f′ stays positive on both sides|f′(0) is undefined|f′ changes sign"]]])
addFinalBank(1,[
['22.2 · Magnetic forces',[
'A 2 m wire carries 3 A perpendicular to a 0.5 T field. Find the force.|3 N|6 N|1.5 N|F = BIL for a perpendicular wire.',
'Which motion gives zero magnetic force on a moving proton?|Parallel to the field|Perpendicular to the field|At 45° to the field|The force contains sin θ.']],
['23.1 · Charged particles',[
'An ion crosses perpendicular fields without deflection. E = 600 V/m and B = 0.2 T. Find its speed.|3000 m/s|120 m/s|600 m/s|v = E/B.',
'Double a nonrelativistic ion’s speed perpendicular to a uniform magnetic field. Its orbit radius…|Doubles|Halves|Stays constant|r = mv/(qB) for positive charge q.']],
['26.1 · Atomic models',[
'Large deflections in the gold foil experiment supported which idea?|A small dense nucleus|Uniform positive charge|Electrons inside protons',
'Which model assigns specific circular energy orbits to electrons?|Bohr|Thomson|Dalton']],
['26.2 · Quantum atom',[
'What does an atomic orbital describe?|A probability distribution|A fixed circular track|A nuclear shell of neutrons',
'An electron drops from −2 eV to −5 eV. What happens?|3 eV emitted|3 eV absorbed|7 eV emitted|The photon carries the energy difference.']],
['28.1 · Nucleus',[
'A nucleus has mass number 35 and atomic number 17. How many neutrons?|18|17|52|N = A − Z.',
'Isotopes of one element differ in their number of…|Neutrons|Protons|Elementary charges per proton']],
['28.2 · Subatomic particles',[
'Which particle is a lepton?|Electron|Neutron|Proton',
'What is the valence quark content of a proton?|uud|udd|ddd|Two up quarks and one down give a net charge of +1.']],
["22.2 · WS 11", ["A wire of length 0.5 m carries 3 A at 30° to 0.4 T. Find the magnetic force.|0.3 N|0.6 N|1.2 N|Multiply BIL by sin 30°.", "A proton and an electron have identical velocity perpendicular to B. Compare the magnetic forces.|Equal magnitude, opposite directions|Equal in every respect|Greater on the proton|Their charges have opposite signs.", "A 2 μC charge moves at 500 m/s perpendicular to 0.1 T. Find the force.|0.0001 N|0.001 N|100 N|Use F = qvB with q = 2 × 10⁻⁶ C.", "What role does magnetic force play in a circular orbit?|Centripetal force|Friction|Tangential thrust"]],
["23.1 · WS 12", ["What happens to the period of a nonrelativistic ion orbit if B triples?|Falls to one third|Triples|Unchanged|T = 2πm/(qB) for positive q.", "Which field can increase the kinetic energy of a moving electron acting alone?|Electric|Static magnetic|Neither|Magnetic force is perpendicular to velocity.", "An electron enters an electric field pointing east. Its electric force points…|West|East|North", "At equal charge and speed, which ion follows the larger circle in the same perpendicular field?|The more massive ion|The lighter ion|Both have equal radii"]],
["26.1 · WS 13", ["Whose model embedded electrons in a diffuse positive sphere?|Thomson|Dalton|Bohr", "Using Eₙ = −13.6/n² eV, find the hydrogen energy at n = 2.|−3.4 eV|−6.8 eV|3.4 eV", "Which series has transitions ending at n = 1?|Lyman|Balmer|Paschen", "A hydrogen electron moves from n = 3 to n = 1. What energy is released?|12.09 eV|1.51 eV|15.11 eV|Subtract −13.6 from −1.51."]],
["26.2 · WS 14", ["A photon has frequency 5 × 10¹⁴ Hz. Find its energy using h = 6.626 × 10⁻³⁴ J·s.|3.31 × 10⁻¹⁹ J|1.33 × 10⁻⁴⁸ J|3.31 × 10¹⁹ J|E = hf.", "Which pair does Heisenberg’s uncertainty principle constrain?|Position and momentum along one axis|Mass and charge|Frequency and color", "If a photon’s frequency doubles, its energy…|Doubles|Halves|Stays fixed", "What is a superposition?|A combination of quantum states|A stationary nuclear orbit|A charged photon"]],
["28.1 · WS 15", ["Two neutral atoms of the same element have different mass numbers. What differs?|Neutron count|Proton count|Electron count", "How many electrons are in a neutral atom with Z = 13 and A = 27?|13|14|27", "What orders elements in the modern periodic table?|Increasing atomic number|Increasing neutron number|Alphabetical names", "Which nucleon has zero electric charge?|Neutron|Proton|Positron"]],
["28.2 · WS 16", ["Which quark combination describes a neutron?|udd|uud|uuu", "What distinguishes a meson from a baryon in the basic quark model?|A quark and an antiquark|Three quarks|Two leptons", "Which particle is a lepton?|Muon|Proton|Neutron", "What do particle detectors record after collisions?|Tracks of particles|Only the accelerator’s voltage|The chemical pH"]]])
addFinalBank(2,[
['الكفاية النحوية',[
'ما إعراب «الطالبان» في حضر الطالبان؟|فاعل مرفوع بالألف|فاعل مرفوع بالواو|مفعول به منصوب بالياء|المثنى يرفع بالألف.',
'أكمل الجملة «إنّ … مجتهدون».|الطلابَ|الطلابُ|الطلابِ|اسم إن منصوب.',
'ما علامة نصب «المعلمات» في كرّم المدير المعلمات؟|الكسرة|الفتحة|الياء|جمع المؤنث السالم ينصب بالكسرة.',
'في «عاد المسافر مبتسمًا» ما وظيفة مبتسمًا؟|حال|تمييز|نعت|تبيّن هيئة المسافر عند عودته.']],
['الكفاية الإملائية',[
'أي الكلمات تبدأ بهمزة قطع؟|أكرم|استخرج|ابن|همزة الفعل الماضي الرباعي همزة قطع.',
'اختر الرسم الصحيح لفعل ماضيه من «يدعو».|دعا|دعى|دعاء|أصل الألف واو.',
'لماذا كتبت الهمزة على نبرة في «سُئِل»؟|لأن الكسرة أقوى من الضمة|لأن الضمة أقوى من الكسرة|لأن ما قبلها ساكن',
'اختر الجملة الصحيحة إملائيًا.|الطلاب كتبوا الدرس.|الطلاب كتبو الدرس.|الطلاب كتبواا الدرس.|تزاد الألف الفارقة بعد واو الجماعة المتطرفة.']],
['الكفاية القرائية',[
'أي مهارة تستخدمها عندما تريد العثور على رقم في دليل؟|القراءة التمشيطية|الحفظ|القراءة الجهرية الكاملة',
'«حمل مازن مظلته والسماء ملبدة». ما الاستنتاج الأقرب؟|يتوقع المطر|الجو مشمس بالتأكيد|لا يملك مظلة',
'أي العبارات تعبر عن رأي؟|المكتبة أجمل مكان في المدرسة|تفتح المكتبة الساعة الثامنة|تضم المكتبة قاعتين',
'ما الذي يدعم حجة الكاتب بصورة أقوى؟|إحصاء موثق ذو صلة|تكرار الرأي|استخدام عنوان طويل']],
["١–٣ · التوابع", ["ما نوع التابع في «وصل خالد وسعيد»؟|معطوف|نعت|بدل", "أي كلمة تتبع المنعوت في التعريف والتنكير؟|النعت|الحال|التمييز", "أكمل «مررت بطالبين …».|مجتهدين|مجتهدان|مجتهدون|النعت يتبع المجرور والمثنى يجر بالياء.", "ما إعراب «الجميل» في «شاهدت المنظر الجميل»؟|نعت منصوب|فاعل مرفوع|مضاف إليه مجرور", "ما نوع التوكيد في «حضر الطلاب كلهم»؟|معنوي|لفظي|ليس توكيدا", "في «قرأت الكتاب نصفه» ما نوع البدل؟|بعض من كل|مطابق|اشتمال|النصف جزء من الكتاب.", "ما نوع البدل في «أعجبني الطالب خلقه»؟|اشتمال|مطابق|بعض من كل"]],
["٤–٦ · الأساليب", ["في «يا خالدُ» ما حكم المنادى؟|مبني على الضم في محل نصب|مرفوع بالواو|مجرور بالكسرة", "أكمل «يا … العلم اجتهد».|طالبَ|طالبُ|طالبِ|المنادى المضاف منصوب.", "أكمل «نجح الطلاب إلا …».|طالبًا|طالبٌ|طالبٍ|الاستثناء تام مثبت.", "ما إعراب «خالد» في «ما حضر إلا خالدٌ»؟|فاعل|مستثنى منصوب|مفعول به|في الاستثناء المفرغ يعرب الاسم حسب موقعه.", "أي جملة جاءت على صيغة ما أفعله؟|ما أجملَ البحرَ!|البحر جميل.|هل البحر جميل؟", "ما نوع الأسلوب في «أكرم بالصديق الوفي!»؟|تعجب|استثناء|نداء"]],
["٧–١٠ · العدد والإملاء", ["أكمل «قرأت … كتب».|ثلاثة|ثلاث|ثلاثين|الأعداد من ثلاثة إلى عشرة تخالف مفرد المعدود.", "أكمل «حضرت … طالبة».|إحدى عشرة|أحد عشر|إحدى عشر", "ما تمييز العدد في «اشتريت عشرين قلمًا»؟|مفرد منصوب|جمع مجرور|مفرد مرفوع", "ما سبب رسم الألف مقصورة في «فتى»؟|أصلها ياء|أصلها واو|سبقها حرف ياء", "أي مجموعة كتبت ألف حروفها كتابة صحيحة؟|إلى وعلى وحتى|إلا وعلا وحتا|إلى وعلا وحتا", "في أي كلمة زيدت الواو للتفريق بين اسمين؟|عمرو|عمر|عمار", "أكمل «محمد … عبد الله» إذا كان الثاني أبا للأول في وسط السطر.|بن|ابن|إبن", "أي رسم صحيح عند دخول «عن» على «ما» الاستفهامية؟|عمّ تسأل؟|عمّا تسأل؟|عنما تسأل؟|تحذف ألف ما الاستفهامية بعد حرف الجر.", "أي جملة تتضمن «كلما» الدالة على التكرار؟|كلما قرأت تعلمت.|قرأت كل ما كتبت.|قرأت كل الكتاب."]],
["١١–١٥ · الفعل القرائي", ["أي عنصر ينتج النص ويختار ألفاظه؟|الكاتب|القارئ|ظروف القراءة", "ما أثر معرفة القارئ السابقة بموضوع النص؟|تساعده على تفسير المعاني|تمنعه من الاستنتاج|تلغي دور اللغة", "في أي مجال يشيع مصطلح «التسارع»؟|الفيزياء|النحو|الجغرافيا", "أي زوج من مصطلحات علم الأحياء؟|الخلية والنواة|المبتدأ والخبر|التضاريس والمناخ", "«تحدث صبي أمام عمر بن عبد العزيز». سؤال من تحدث أمام الخليفة يقيس أي فهم؟|الحرفي|النقدي|الإبداعي", "استنتاج سبب تغير نظرة الخليفة إلى الصبي يتطلب فهمًا…|تحليليًا|حرفيًا فقط|آليًا", "ما المستوى الذي تقيسه المفاضلة بين حجتين وفق قوة الأدلة؟|النقدي|الحرفي|قراءة الرموز فقط", "اقتراح نهاية جديدة لقصة يختبر أي مهارة؟|التفكير الإبداعي|نسخ الأسماء|تحديد زمن معلن", "ما النشاطان اللذان تتطلبهما قراءة نص مكتوب وفهمه؟|بصري وعقلي|بصري فقط|سمعي فقط", "أي مما يلي أداة لفهم العلاقات بين كلمات الجملة؟|المعرفة النحوية|حجم الورق|لون الغلاف", "«هطلت الأمطار فامتلأ الخزان». ما نمط تنظيم الجملة؟|سبب ونتيجة|مقارنة وتباين|تعريف مصطلح"]]])
addFinalBank(3,[
['Argument & rhetoric',[
'In a speech, a bridge connecting divided communities most likely represents…|Cooperation|A change of season|Chronological order',
'Which evidence best supports a claim that a reading program improved scores?|Comparable results before and after the program|A colorful poster|A student’s favorite novel',
'Which device appears in “We can listen. We can learn. We can change.”?|Anaphora|Irony|Onomatopoeia|The opening words repeat.']],
['Narrative & identity',[
'In a migration narrative, a familiar recipe brought to a new home can symbolize…|Continuity with the past|The passage of one hour|A change of narrator',
'Which sentence reveals first-person narration?|I packed my last box.|They left at dawn.|She watched the road.',
'“The old key felt heavier than my suitcase.” Which reading goes beyond literal weight?|Leaving home carries emotional weight|The suitcase is empty|The key is made of iron']],
['Shakespeare & elegy',[
'What is the usual rhyme scheme of a Shakespearean sonnet?|ABAB CDCD EFEF GG|AABB CCDD EEFF GG|ABBA ABBA CDE CDE',
'What is the main purpose of an elegy?|Mourning a loss|Reporting a discovery|Giving directions',
'What feature defines a heroic couplet?|Two rhyming lines in iambic pentameter|Four unrhymed lines|A repeated chorus']],
['Informational texts',[
'An engineer compares damaged and intact buildings after a quake. What is the most direct purpose?|Identify patterns in structural performance|Estimate the population from memory|Describe local cuisine',
'Which structure links a design weakness to damage during shaking?|Cause and effect|Alphabetical order|Dialogue']],
['Poetry',[
'“The windows whispered in the wind” gives the windows which device?|Personification|Paradox|Understatement',
'What is enjambment?|A sentence continues across a line break|Two lines rhyme|The poem has no title']],
["WS 19 · Direct quotations", ["Choose the correctly punctuated direct quotation.|Sara said, “I agree.”|Sara said “I agree”.|Sara said, I agree.", "Which sentence reports speech indirectly?|He said he was tired.|He said, “I’m tired.”|“I’m tired,” he said.", "A quoted question ends before a reporting clause. Which form works?|“Ready?” he asked.|“Ready?,” he asked.|“Ready”, he asked?", "Which sentence correctly interrupts a single quoted thought?|“We can,” she said, “begin now.”|“We can” she said “begin now.”|“We can,” she said “Begin now.”"]],
["WS 20 · The Bridge We Must Build", ["What word describes deep hostility between communities?|Enmity|Retribution|Empathy", "What word emphasizes punishment imposed for wrongdoing?|Retribution|Resentment|Reconciliation", "Which word best fits harming someone in response to an attack?|Retaliation|Compassion|Resentment", "What is restorative justice intended to foster in the speech?|Healing and repaired relationships|Forgetting all harm|Punishment for both sides", "Why does the speaker treat resentment as a burden?|It weighs on the person holding it|It guarantees fairness|It proves reconciliation has happened", "What does forgiveness allow the speaker to do?|Refuse to let the harm define her|Deny the loss occurred|Accept cruelty as right"]],
["WS 21 · Persuasion", ["What is the purpose of contrasting revenge and reconciliation?|Highlight the choice between responses|Establish the setting|Introduce a timeline", "Which device makes an appeal personal by speaking to “you”?|Direct address|Rhyme|Third-person narration", "What does the image of a clenched fist suggest in the speech?|Restriction|Freedom|Indifference", "What does parallel grammatical structure add to a speech?|Rhythm and emphasis|A second narrator|A literal setting"]],
["WS 22 · Pulling Up Roots", ["Why do Abu and Umm Hijran plan to work abroad?|To buy back land they sold|To visit their daughter|To sell Musa’s house", "What drives the couple’s disagreement about packing?|He sees objects as replaceable while she sees memories|Both refuse to take anything|She wants to sell their belongings", "Why is the doll irreplaceable to Umm Hijran?|It recalls her deceased daughter|It holds a house key|It belongs to Musa", "Who wrote Pulling Up Roots?|Layla al-Uthman|Al-Khansa|William Shakespeare"]],
["WS 23 · Departure", ["Why is Umm Hijran’s demand for a key ironic?|Musa changes the locks that night|She already owns the house next door|Abu Sharara takes the key", "What does the earth symbolize in the departure scene?|The homeland|A financial debt|A new occupation", "What does Abu Sharara question?|Choosing Musa over a trusted neighbor|Packing the doll|Giving the family gifts", "Which statement goes beyond the evidence of the ending?|The couple never returns|Musa changes the locks|Umm Hijran asks for a key"]],
["WS 24 · Other quotation marks", ["Which title normally takes quotation marks in American style?|An individual poem|A full novel|A newspaper as a whole", "Where is a colon placed after a closing quotation mark in American style?|Outside|Inside|Either position at random", "Choose the sentence where the question belongs to the writer, outside the title.|Have you read “Home”?|Have you read “Home?”|Have you read? “Home.”", "Which punctuation mark belongs inside closing quotation marks in standard American prose?|Period|Colon|Semicolon"]],
["Literature · King Lear and elegy", ["Why does Lear initially reject Cordelia’s answer in the love test?|She refuses to exaggerate her love|She asks for the whole kingdom|She praises her sisters instead", "What contrast does the love test establish?|Sincerity versus flattery|Science versus religion|Comedy versus music", "In an elegy, what might repeated calls to an absent loved one convey?|Persistent grief|A technical explanation|A change in setting alone", "Which evidence best supports a comparison of two poems about loss?|Images of mourning in both texts|Only the publication dates|Only the number of lines"]],
["Quake engineering · Reading", ["An engineer surveys both collapsed and standing schools. Why include the standing ones?|To compare outcomes under similar shaking|To determine the exact quake time|To measure student attendance", "Which finding supports a claim that reinforcement helped?|Comparable reinforced buildings suffered less damage|The engineer traveled a long way|The buildings had different names"]]])
addFinalBank(4,[
['Plant tissues',[
'Which tissue carries water and minerals from roots?|Xylem|Phloem|Epidermis',
'Which tissue transports sugars from a source to a sink?|Phloem|Xylem|Cuticle',
'Which cells divide to increase root length?|Apical meristem cells|Guard cells|Mature vessel elements']],
['Roots & stems',[
'What is the main advantage of root hairs?|More surface area for absorption|Increased pollination|More light capture',
'What does vascular cambium produce?|Secondary xylem and phloem|Pollen grains|Petals',
'Which organ typically anchors a plant and absorbs minerals?|Root|Flower|Fruit']],
['Leaves',[
'Which cells regulate stomatal opening?|Guard cells|Root hairs|Vessel elements',
'What is transpiration?|Loss of water vapor from a plant|Transport of pollen|Absorption of minerals',
'What is the main function of the waxy cuticle?|Reduce water loss|Transport sugar|Produce seeds']],
['Growth & reproduction',[
'A shoot bends toward a window. What is this response?|Positive phototropism|Negative phototropism|Dormancy',
'In flowering plants, which structure develops into a seed after fertilization?|Ovule|Stigma|Anther',
'Which process transfers pollen to a stigma?|Pollination|Germination|Transpiration']],
["18.1 · WS 8", ["A plant lacks vascular tissue and needs water for sperm movement. Which group fits?|Bryophytes|Conifers|Flowering plants", "Which group has vascular tissue but reproduces by spores instead of seeds?|Ferns|Mosses|Pines", "What distinguishes gymnosperms from angiosperms?|Seeds are not enclosed in fruit|No vascular tissue|Reproduction only by spores", "Why can a parasitic plant remain an angiosperm despite weak photosynthesis?|It produces flowers|It absorbs water|It has no seeds"]],
["18.2 · WS 9", ["Why do CAM plants open stomata at night?|Limit water loss while taking in CO₂|Collect more sunlight|Stop respiration", "Where are stomata usually located on floating water lily leaves?|Upper surface|Only on the submerged surface|Inside the roots", "What is the advantage of aerenchyma in waterlogged soil?|Air spaces supply oxygen to submerged tissues|It produces salt crystals|It prevents all gas exchange", "How do spines reduce desert water loss?|Reduce exposed leaf area|Increase stomatal density|Make roots shallower"]],
["18.2 · WS 10", ["How do salt-tolerant plants protect cytoplasmic enzymes from excess ions?|Store ions in vacuoles|Destroy cell membranes|Close every root permanently", "Which problem do mangrove pneumatophores address?|Low oxygen in waterlogged soil|Excess pollination|Low light at the canopy", "Why can developing seedlings on a mangrove parent help survival?|Seedlings can establish rapidly after release|Fruits become photosynthetic roots|It eliminates salt from seawater", "Which roots grow down from branches to help support a large tree?|Prop roots|Root hairs|Storage tubers"]],
["18.3 · WS 11", ["What holds neighboring water molecules together in xylem?|Cohesion|Adhesion|Active transport", "What describes attraction between water molecules and xylem walls?|Adhesion|Cohesion|Diffusion", "Liquid droplets emerge at leaf edges before dawn. Which process is responsible?|Guttation driven by root pressure|Evaporation through stomata|Phloem loading", "What happens to transpiration pull when evaporation stops?|It weakens|It doubles immediately|It becomes photosynthesis"]],
["18.3 · WS 12", ["After sucrose loading in phloem, what happens to water?|It enters by osmosis|It all leaves by diffusion|It becomes sucrose", "A root supplies sugar to spring buds. What is the root acting as?|Source|Sink|Stoma", "What do Rhizobium bacteria in nodules provide?|Fixed nitrogen|Pollen|Starch grains from sunlight", "How do mycorrhizae benefit roots?|Increase mineral absorption|Prevent all water entry|Replace xylem with bark"]],
["18.4 · WS 13", ["How can a grower rapidly clone a strawberry plant?|Use runners|Cross two varieties|Collect seeds after pollination", "Which flower structure produces pollen?|Anther|Stigma|Sepal", "Which floral structure usually becomes the fruit?|Ovary|Filament|Anther", "What limits a clonal crop during a new disease outbreak?|Low genetic variation|Too many gametes|Inability to grow roots"]],
["18.4 · WS 14", ["Pollen lands on the stigma but no gametes fuse. What occurred?|Pollination only|Fertilization only|Germination of a seed", "What are the usual products of double fertilization in angiosperms?|Diploid zygote and triploid endosperm|Two haploid eggs|Diploid pollen and haploid fruit", "Which phase produces haploid spores by meiosis?|Sporophyte|Gametophyte|Endosperm", "In plants, how does a haploid gametophyte produce gametes?|Mitosis|Meiosis|Fertilization"]]])
addFinalBank(5,[
['20.5 · Polymers',[
'What is the repeating building block used to make a polymer called?|Monomer|Solvent|Catalyst',
'Which monomer forms polyethylene?|Ethene|Ethane|Ethanol']],
['20.6 · Spectroscopy',[
'Which method is especially useful for identifying functional groups by bond vibrations?|Infrared spectroscopy|Filtration|Distillation',
'What does a proton NMR chemical shift reflect?|Local electronic environment|Number of neutrons|Boiling point']],
['21 · Biomolecules',[
'What links amino acids in proteins?|Peptide bonds|Glycosidic bonds|Hydrogen bonds alone',
'Which small molecule is a monosaccharide?|Glucose|Starch|Cellulose',
'Which components form a triglyceride?|Glycerol and three fatty acids|Three sugars and a phosphate|A chain of amino acids',
'Which unit contains a sugar, a phosphate and a nitrogenous base?|Nucleotide|Fatty acid|Amino acid']],
['22 · Nuclear chemistry',[
'What happens to mass number in alpha decay?|Decreases by 4|Decreases by 2|Unchanged',
'What happens to atomic number in beta-minus decay?|Increases by 1|Decreases by 1|Unchanged',
'After three half-lives, what fraction remains?|1/8|1/3|1/6|Halve the amount three times.',
'Which radiation has no charge and no rest mass?|Gamma|Alpha|Beta-minus']],
["20.5 · WS 12", ["Which repeat unit represents PVC?|–CH₂–CHCl–|–CH₂–CH₂–|–CF₂–CF₂–", "Which linkage is present in nylon-6,6?|Amide|Ether|Glycosidic", "Why can’t a typical thermoset simply be remelted?|A permanent cross-linked network forms|It contains no covalent bonds|It is made only of monomers", "A diol reacts with a dicarboxylic acid to make a polyester. What small molecule is released?|Water|Oxygen|Methane"]],
["20.6 · WS 13", ["Which group is suggested by a strong IR peak at 1715 cm⁻¹?|C=O|C–C|C–Cl", "Which bond commonly gives a broad alcohol absorption at 3200–3600 cm⁻¹?|O–H|C=O|C–Br", "What quantity separates ions in a mass spectrometer?|Mass-to-charge ratio|Melting point|Bond polarity alone", "In a simple proton NMR spectrum, what does the integrated area indicate?|Relative number of hydrogens|Molecular charge|Number of neutrons"]],
["21.1 · WS 14", ["What joins two monosaccharides in a disaccharide?|Glycosidic bond|Peptide bond|Phosphodiester bond", "Which two sugars combine to make sucrose?|Glucose and fructose|Glucose and galactose|Two fructose molecules", "How do animals store carbohydrate reserves in muscles?|Glycogen|Cellulose|Chitin", "Which polysaccharide gives plant cell walls structural support?|Cellulose|Glycogen|Starch", "Which carbohydrate can salivary amylase begin to digest?|Starch|Cellulose|Chitin"]],
["21.2 · WS 15", ["Which molecules form one triglyceride?|Glycerol and three fatty acids|Three amino acids|One sugar and a phosphate", "Why do cis double bonds lower the melting point of many fats?|Kinks prevent tight packing|They remove all carbon atoms|They create more peptide bonds", "What part of a phospholipid interacts with water?|Polar head|Hydrocarbon tails only|The entire molecule equally", "How many carbon–carbon double bonds does a saturated fatty acid have?|Zero|One|Two or more", "Which enzyme hydrolyzes triglycerides?|Lipase|Amylase|DNA polymerase"]],
["21.3 · WS 16", ["Which base in RNA replaces thymine?|Uracil|Guanine|Cytosine", "How many hydrogen bonds connect guanine to cytosine?|Three|Two|One", "Which linkage forms the DNA sugar-phosphate backbone?|Phosphodiester|Peptide|Hydrogen bond only", "A DNA sample contains 28% adenine. What percentage is guanine in double-stranded DNA?|22%|28%|44%|A and T total 56%, leaving 44% shared by G and C."]],
["21.4 · WS 17", ["What determines the primary structure of a protein?|Order of amino acids|Number of membranes|Its surrounding temperature only", "Which interactions stabilize an alpha helix in a protein backbone?|Hydrogen bonds|Glycosidic bonds|Phosphodiester bonds", "Where does translation occur?|Ribosome|Golgi apparatus|Lysosome", "Why can high heat cause an enzyme to lose function?|Its active site changes shape|Its amino acids turn into DNA|Its peptide chain becomes a lipid"]],
["22 · WS 18", ["Which change occurs in atomic number during alpha emission?|Decreases by two|Increases by two|Unchanged", "Which process combines light nuclei into a heavier one?|Fusion|Fission|Ionization", "A 64 g sample falls to 8 g in 12 hours. Find the half-life.|4 hours|3 hours|6 hours|64 → 32 → 16 → 8 takes three half-lives.", "Which emission leaves both atomic number and mass number unchanged?|Gamma|Alpha|Beta-minus", "Which process splits a heavy nucleus into lighter nuclei?|Fission|Fusion|Condensation", "What relationship connects mass defect and binding energy?|E = Δmc²|E = Δm/c²|E = Δmc", "Which radiation is highly ionizing, has a +2 charge and is stopped by paper?|Alpha|Beta-minus|Gamma", "What do control rods do in a fission reactor?|Absorb neutrons|Produce extra fuel|Increase neutron speed", "Which short-lived tracer is commonly used in SPECT imaging?|Technetium-99m|Lead-206|Uranium-238", "Which type of radiation passes undeflected between oppositely charged plates?|Gamma|Alpha|Beta-minus", "Why store long-lived radioactive waste in a deep geological repository?|Isolate it from people and groundwater|Make its half-life shorter|Convert all radiation into light", "Which emission increases the proton count by one without changing the mass number?|Beta-minus|Alpha|Gamma"]]])
}

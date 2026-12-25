/* =========================================================
   አማርኛ — የ1ኛ ክፍል (Amhara Education Bureau 2015 E.C.)
   ALL 10 Chapters — Complete Study Notes & 24 Q Exam Each (240 Total)
   ========================================================= */
function makeAmharicChapter({ id, number, title, subtitle, pages, sec1, sec2, tf, mcq, matching, fillBlank, conceptual }) {
  return {
    id, number, title, subtitle, pages,
    sections: [sec1, sec2].filter(Boolean),
    exam: { trueFalse: tf, mcq, matching, fillBlank, conceptual }
  };
}

(function () {
const amharicSubject = {
  id: 'amharic',
  title: 'አማርኛ',
  englishTitle: 'Amharic — Grade 1',
  icon: 'አ',
  pageCount: '137 ገጾች',
  sourceLabel: 'የአማራ ክልል ትምህርት ቢሮ (2015 ዓ.ም)',
  totalPlannedChapters: 10,
  chapters: [
    makeAmharicChapter({
      id: 'amh-ch1', number: 1, title: 'ምዕራፍ 1፡ ቤተሰብ', subtitle: 'የቤተሰብ አባላት፣ ጨዋ ሰላምታ እና መሠረታዊ ፊደላት', pages: 'ገጽ 1–16',
      sec1: { heading: '1.1 ቤተሰብና ጨዋ ሰላምታ', callouts: [{ type: 'mint', title: 'ዋና ጽንሰ-ሐሳብ', text: 'ቤተሰብ ማለት አባት፣ እናት፣ ወንድም እና እህት አብረው የሚኖሩበት የፍቅር ቤት ነው።' }, { type: 'blue', title: 'የሰላምታ ቃላት', text: 'ጠዋት «እንደምን አደርክ/አደሩ?» | ቀን «እንደምን ዋልክ/ዋሉ?» | ማታ «እንደምን አመሸህ/አመሹ?»' }], qa: [{ q: 'ጥያቄ፡ ለቤተሰባችን አክብሮት እንዴት እናሳያለን?', a: 'መልስ፡ በትህትና ሰላም በማለት፣ በመታዘዝ እና በሥራ በመረዳዳት።' }] },
      sec2: { heading: '1.2 መሠረታዊ ፊደላት (ሰባቱ ቅርጾች)', callouts: [{ type: 'mint', title: 'የ«በ» ቤተሰብ', text: 'በ (ግዕዝ)፣ ቡ (ካዕብ)፣ ቢ (ሣልስ)፣ ባ (ራብዕ)፣ ቤ (ኃምስ)፣ ብ (ሳድስ)፣ ቦ (ሳብዕ)።' }] },
      tf: [
        { q: 'ቤተሰብ አባት፣ እናት፣ ወንድም እና እህትን ያካትታል።', answer: true, explanation: 'ትክክል!' },
        { q: '«እንደምን አደሩ?» የሚባለው ማታ ነው።', answer: false, explanation: 'ሐሰት! ጠዋት ነው።' },
        { q: 'በአማርኛ እያንዳንዱ ፊደል 7 የድምጽ ቅርጾች አሉት።', answer: true, explanation: 'ትክክል!' },
        { q: 'ወላጆችን ማክበርና መታዘዝ መልካም ሥነ-ምግባር ነው።', answer: true, explanation: 'ትክክል!' },
        { q: '«ባ» የ«በ» ሳድስ ቅርጽ ነው።', answer: false, explanation: 'ሐሰት! «ባ» ራብዕ (4ኛ)፣ «ብ» ሳድስ (6ኛ) ነው።' }
      ],
      mcq: [
        { q: 'ጠዋት የምንጠቀመው ሰላምታ የቱ ነው?', options: ['እንደምን አመሸህ?', 'እንደምን አደርክ/አደሩ?', 'ደህና እደር', 'እንደምን ዋልክ?'], answer: 1, explanation: 'ጠዋት «እንደምን አደርክ/አደሩ?» እንላለን።' },
        { q: 'የ«በ» ሁለተኛ (ካዕብ) ቅርጽ የቱ ነው?', options: ['ቢ', 'ቡ', 'ባ', 'ቦ'], answer: 1, explanation: 'በ፣ ቡ፣ ቢ፣ ባ።' },
        { q: 'ለትልልቅ ሰዎች የአክብሮት ቃል የቱ ነው?', options: ['እባክዎ', 'ዝም', 'ሂድ', 'ና'], answer: 0, explanation: '«እባክዎ» የአክብሮት ቃል ነው።' },
        { q: '«ላም» ስንት ፊደላት አሉት?', options: ['1', '2', '3', '4'], answer: 1, explanation: 'ላ እና ም = 2።' },
        { q: 'የ«መ» ራብዕ (4ኛ) ቅርጽ የቱ ነው?', options: ['ሙ', 'ሚ', 'ማ', 'ሞ'], answer: 2, explanation: 'መ፣ ሙ፣ ሚ፣ ማ።' },
        { q: '«እናት» የሚጀምረው በምን ፊደል ነው?', options: ['አ', 'እ', 'መ', 'በ'], answer: 1, explanation: 'እ-ና-ት።' }
      ],
      matching: {
        items: [
          { left: 'ግዕዝ (1ኛ)', answer: 'ለ', explanation: 'በ።' }, { left: 'ካዕብ (2ኛ)', answer: 'ሀ', explanation: 'ቡ።' },
          { left: 'ሣልስ (3ኛ)', answer: 'መ', explanation: 'ቢ።' }, { left: 'ራብዕ (4ኛ)', answer: 'ሐ', explanation: 'ባ።' },
          { left: 'ሳድስ (6ኛ)', answer: 'ሠ', explanation: 'ብ።' }
        ],
        choices: [{ key: 'ሀ', text: 'ቡ' }, { key: 'ለ', text: 'በ' }, { key: 'ሐ', text: 'ባ' }, { key: 'መ', text: 'ቢ' }, { key: 'ሠ', text: 'ብ' }]
      },
      fillBlank: [
        { q: 'በአማርኛ አንድ ፊደል ________ ቅርጾች አሉት።', answer: ['7', 'ሰባት'], explanation: '7 ቅርጾች።' },
        { q: 'ጠዋት «እንደምን ________?» እንላለን።', answer: ['አደርክ', 'አደርሽ', 'አደሩ'], explanation: 'አደርክ/አደሩ።' },
        { q: 'የ«በ» ራብዕ ቅርጽ ________ ነው።', answer: ['ባ'], explanation: 'ባ።' },
        { q: 'ቀን «እንደምን ________?» እንላለን።', answer: ['ዋልክ', 'ዋልሽ', 'ዋሉ'], explanation: 'ዋልክ/ዋሉ።' },
        { q: '«እናት» በ________ ፊደል ይጀምራል።', answer: ['እ'], explanation: 'እ።' }
      ],
      conceptual: [
        { q: '«ቤተሰብ» ማለት ምን ማለት ነው?', options: ['አባት፣ እናትና ልጆች በፍቅር የሚኖሩበት', 'የመኪና ቦታ', 'ገበያ', 'ወንዝ'], answer: 0, explanation: 'ቤተሰብ የፍቅርና የመረዳዳት መሠረት ነው።' },
        { q: '«ግዕዝ» ማለት ምን ማለት ነው?', options: ['የአንድ ፊደል የመጀመሪያ (1ኛ) ቅርጽ', 'መጨረሻ', 'ቁጥር', 'ቀለም'], answer: 0, explanation: '1ኛው ቅርጽ ግዕዝ ይባላል።' },
        { q: '«ሳድስ» ፊደል እንዴት ይነበባል?', options: ['አጭርና ዝግ ድምጽ (ለምሳሌ ብ፣ ም፣ ር)', 'ረጅም ድምጽ', 'ጥያቄ', 'ዜማ'], answer: 0, explanation: '6ኛው ቅርጽ ሳድስ ነው።' }
      ]
    }),
    makeAmharicChapter({
      id: 'amh-ch2', number: 2, title: 'ምዕራፍ 2፡ መኖሪያ ቤት', subtitle: 'የቤት ክፍሎች፣ የቤት ዕቃዎች፣ ንጽሕና እና ቃላት መመሥረት', pages: 'ገጽ 17–34',
      sec1: { heading: '2.1 መኖሪያ ቤትና ዕቃዎች', callouts: [{ type: 'mint', title: 'የቤት ክፍሎች', text: 'ሳሎን (መቀበያ)፣ መኝታ ቤት፣ ማዕድ ቤት (ወጥ ቤት) እና መታጠቢያ ቤት።' }, { type: 'blue', title: 'ንጽሕና', text: 'ቤታችንን ሁልጊዜ ማጽዳትና ዕቃዎችን በሥርዓት ማስቀመጥ ለጤና ይጠቅማል።' }] },
      tf: [
        { q: 'መኖሪያ ቤት ከዝናብ፣ ከፀሐይና ከብርድ ይጠብቀናል።', answer: true, explanation: 'ትክክል!' },
        { q: 'ማዕድ ቤት (ወጥ ቤት) ምግብ የምንተኛበት ቦታ ነው።', answer: false, explanation: 'ሐሰት! ምግብ የሚዘጋጅበት ቦታ ነው።' },
        { q: 'መኝታ ቤት እረፍትና እንቅልፍ የምንወስድበት ነው።', answer: true, explanation: 'ትክክል!' },
        { q: 'ቤታችንን ቆሻሻ አድርጎ መያዝ ጥሩ ነው።', answer: false, explanation: 'ሐሰት! ንጹህ መሆን አለበት።' },
        { q: 'አልጋ፣ ጠረጴዛና ወንበር የቤት ዕቃዎች ናቸው።', answer: true, explanation: 'ትክክል!' }
      ],
      mcq: [
        { q: 'ምግብ የሚዘጋጅበት የቤት ክፍል የቱ ነው?', options: ['መኝታ ቤት', 'ወጥ ቤት (ማዕድ ቤት)', 'መታጠቢያ', 'በረንዳ'], answer: 1, explanation: 'ወጥ ቤት።' },
        { q: 'እንግዳ የምንቀበልበት ክፍል የቱ ነው?', options: ['ሳሎን', 'ወጥ ቤት', 'መታጠቢያ', 'ጓሮ'], answer: 0, explanation: 'ሳሎን።' },
        { q: 'ከሚከተሉት ውስጥ የቤት ዕቃ የቱ ነው?', options: ['ወንበር', 'ዛፍ', 'ድንጋይ', 'ወንዝ'], answer: 0, explanation: 'ወንበር፣ ጠረጴዛ፣ አልጋ።' },
        { q: '«ቤት» የሚለው ቃል ስንት ፊደላት አሉት?', options: ['1', '2', '3', '4'], answer: 1, explanation: 'ቤ እና ት = 2።' },
        { q: 'ቤታችንን ማጽዳት ምን ይጠቅመናል?', options: ['ጤናማና ምቹ ያደርገዋል', 'ያቆሽሸዋል', 'ያበላሸዋል', 'ምንም'], answer: 0, explanation: 'ንጹህ ቤት ጤና ይሰጣል።' },
        { q: '«አልጋ» የሚጀምረው በምን ፊደል ነው?', options: ['አ', 'በ', 'ለ', 'መ'], answer: 0, explanation: 'አ-ል-ጋ።' }
      ],
      matching: {
        items: [
          { left: 'ወጥ ቤት', answer: 'ለ', explanation: 'ምግብ ማብሰያ።' }, { left: 'መኝታ ቤት', answer: 'ሀ', explanation: 'እንቅልፍና እረፍት።' },
          { left: 'ሳሎን', answer: 'መ', explanation: 'እንግዳ መቀበያ።' }, { left: 'ወንበር', answer: 'ሐ', explanation: 'መቀመጫ።' },
          { left: 'መጥረጊያ', answer: 'ሠ', explanation: 'ቤት ማጽጃ።' }
        ],
        choices: [{ key: 'ሀ', text: 'መተኛትና እረፍት' }, { key: 'ለ', text: 'ምግብ ማዘጋጀት' }, { key: 'ሐ', text: 'መቀመጫ' }, { key: 'መ', text: 'እንግዳ መቀበያ' }, { key: 'ሠ', text: 'ማጽጃ' }]
      },
      fillBlank: [
        { q: 'ምግብ የምናዘጋጅበት ክፍል ________ ቤት ይባላል።', answer: ['ወጥ', 'ማዕድ'], explanation: 'ወጥ/ማዕድ ቤት።' },
        { q: 'እረፍትና እንቅልፍ የምንወስድበት ________ ቤት ነው።', answer: ['መኝታ'], explanation: 'መኝታ ቤት።' },
        { q: 'እንግዳ የምንቀበልበት ________ ይባላል።', answer: ['ሳሎን'], explanation: 'ሳሎን።' },
        { q: 'ቤታችንን በ________ እናጸዳለን።', answer: ['መጥረጊያ'], explanation: 'መጥረጊያ።' },
        { q: '«ቤት» የሚጀምረው በ________ ፊደል ነው።', answer: ['ቤ'], explanation: 'ቤ።' }
      ],
      conceptual: [
        { q: '«መኖሪያ ቤት» ማለት ምን ማለት ነው?', options: ['ቤተሰብ ተጠልሎና ተረጋግቶ የሚኖርበት ቦታ', 'የመኪና መንገድ', 'ገበያ', 'ወንዝ'], answer: 0, explanation: 'ቤት መሠረታዊ መጠለያችን ነው።' },
        { q: 'ቤታችንን ንጹህ መያዝ ለምን ያስፈልጋል?', options: ['ከበሽታ ለመጠበቅና በደስታ ለመኖር', 'ለመታመም', 'ለማቆሸሽ', 'ምንም'], answer: 0, explanation: 'ንጽሕና ለጤና ወሳኝ ነው።' },
        { q: '«የቤት ዕቃ» ምን ማለት ነው?', options: ['በቤት ውስጥ የምንጠቀምባቸው እንደ አልጋ፣ ጠረጴዛና ወንበር ያሉ', 'የጫካ ዛፍ', 'ድንጋይ', 'ወንዝ'], answer: 0, explanation: 'ኑሯችንን ምቹ የሚያደርጉ ዕቃዎች ናቸው።' }
      ]
    }),
    makeAmharicChapter({
      id: 'amh-ch3', number: 3, title: 'ምዕራፍ 3፡ ትምህርት ቤት', subtitle: 'የክፍል ዕቃዎች፣ መምህራን፣ ጓደኞችና የት/ቤት ሥነ-ምግባር', pages: 'ገጽ 35–52',
      sec1: { heading: '3.1 ትምህርት ቤታችን', callouts: [{ type: 'mint', title: 'የእውቀት ቤት', text: 'ትምህርት ቤት ማንበብ፣ መጻፍ፣ ማስላት እና መልካም ሥነ-ምግባር የምንማርበት ቦታ ነው።' }, { type: 'blue', title: 'የት/ቤት ዕቃዎች', text: 'ደብተር፣ እርሳስ፣ መጽሐፍ፣ ላጲስ፣ ጥቁር ሰሌዳ፣ ጠመኔ እና ቦርሳ።' }] },
      tf: [
        { q: 'ትምህርት ቤት ማንበብና መጻፍ የምንማርበት ነው።', answer: true, explanation: 'ትክክል!' },
        { q: 'መምህራችንን ማክበርና ማዳመጥ አለብን።', answer: true, explanation: 'ትክክል!' },
        { q: 'ወደ ትምህርት ቤት ሁልጊዜ ዘግይተን መሄድ አለብን።', answer: false, explanation: 'ሐሰት! በሰዓቱ መግባት አለብን።' },
        { q: 'ደብተር እና እርሳስ የትምህርት መሳሪያዎች ናቸው።', answer: true, explanation: 'ትክክል!' },
        { q: 'መጽሐፍትን መቅደድ ጥሩ ልማድ ነው።', answer: false, explanation: 'ሐሰት! መጽሐፍትን መጠበቅ አለብን።' }
      ],
      mcq: [
        { q: 'ጥቁር ሰሌዳ ላይ ለመጻፍ የምንጠቀመው የቱን ነው?', options: ['ጠመኔ', 'ማንኪያ', 'ሳህን', 'ጫማ'], answer: 0, explanation: 'ጠመኔ።' },
        { q: 'በደብተር ላይ የተሳሳተውን ለማጥፋት የምንጠቀመው የቱን ነው?', options: ['ላጲስ', 'እርሳስ', 'መጽሐፍ', 'ቦርሳ'], answer: 0, explanation: 'ላጲስ።' },
        { q: 'ትምህርት የሚያስተምሩን ማን ናቸው?', options: ['መምህራን', 'መኪኖች', 'ዛፎች', 'ድንጋዮች'], answer: 0, explanation: 'መምህራን።' },
        { q: 'ከሚከተሉት ውስጥ የትምህርት ዕቃ የቱ ነው?', options: ['ደብተር', 'ድስት', 'ብርድ ልብስ', 'መጥረጊያ'], answer: 0, explanation: 'ደብተር።' },
        { q: 'በክፍል ውስጥ መልካም ባህሪ የቱ ነው?', options: ['እጅ አውጥቶ መመለስ', 'መጮህ', 'መሮጥ', 'መጣላት'], answer: 0, explanation: 'እጅ አውጥቶ ተራ መጠበቅ።' },
        { q: '«ደብተር» የሚጀምረው በምን ፊደል ነው?', options: ['ደ', 'በ', 'ተ', 'ር'], answer: 0, explanation: 'ደ-ብ-ተ-ር።' }
      ],
      matching: {
        items: [
          { left: 'ጠመኔ', answer: 'ለ', explanation: 'ሰሌዳ ላይ መጻፊያ።' }, { left: 'ላጲስ', answer: 'ሀ', explanation: 'ስህተት ማጥፊያ።' },
          { left: 'ቦርሳ', answer: 'መ', explanation: 'ደብተር መያዣ።' }, { left: 'መምህር', answer: 'ሐ', explanation: 'እውቀት የሚያስተምር።' },
          { left: 'መጽሐፍ', answer: 'ሠ', explanation: 'ለማንበብ።' }
        ],
        choices: [{ key: 'ሀ', text: 'ማጥፊያ' }, { key: 'ለ', text: 'ሰሌዳ መጻፊያ' }, { key: 'ሐ', text: 'አስተማሪ' }, { key: 'መ', text: 'መያዣ' }, { key: 'ሠ', text: 'ማንበቢያ' }]
      },
      fillBlank: [
        { q: 'ወደ ትምህርት ቤት በ________ መግባት አለብን።', answer: ['ሰዓቱ'], explanation: 'በሰዓቱ።' },
        { q: 'በሰሌዳ ላይ በ________ እንጽፋለን።', answer: ['ጠመኔ'], explanation: 'ጠመኔ።' },
        { q: 'የተሳሳተውን በ________ እናጠፋለን።', answer: ['ላጲስ'], explanation: 'ላጲስ።' },
        { q: 'መጽሐፍትን በ________ መያዝ አለብን።', answer: ['ቦርሳ', 'ጥንቃቄ'], explanation: 'ቦርሳ/ጥንቃቄ።' },
        { q: '________ን ማክበርና ማዳመጥ አለብን።', answer: ['መምህራችን', 'መምህር', 'መምህራን'], explanation: 'መምህር።' }
      ],
      conceptual: [
        { q: '«ትምህርት ቤት» ማለት ምን ማለት ነው?', options: ['እውቀትና ሥነ-ምግባር የምንማርበት ቦታ', 'ገበያ', 'ወንዝ', 'ጫካ'], answer: 0, explanation: 'ማንበብ፣ መጻፍና መልካም ባህሪ የምንማርበት ነው።' },
        { q: '«ሥነ-ምግባር» ማለት ምን ማለት ነው?', options: ['መልካም ጠባይ፣ አክብሮትና ትህትና', 'ጸብ', 'ውሸት', 'ስንፍና'], answer: 0, explanation: 'ጥሩ ልማድና መከባበር።' },
        { q: 'እጅ አውጥቶ መመለስ ለምን ይጠቅማል?', options: ['በሥርዓት ለመማርና ሌሎችን ለማክበር', 'ለመጮህ', 'ለመጣላት', 'ምንም'], answer: 0, explanation: 'ሥርዓትና ትህትና ያሳያል።' }
      ]
    }),
    makeAmharicChapter({
      id: 'amh-ch4', number: 4, title: 'ምዕራፍ 4፡ ጓደኝነት', subtitle: 'መልካም ጓደኛ፣ መረዳዳት፣ ይቅርታ መጠየቅ እና አብሮ መማር', pages: 'ገጽ 53–69',
      sec1: { heading: '4.1 መልካም ጓደኝነት', callouts: [{ type: 'mint', title: 'የመልካም ጓደኛ ባህሪ', text: 'እውነተኛ ጓደኛ ይረዳል፣ ያካፍላል፣ እውነት ይናገራል፣ ሲሳሳት «ይቅርታ» ይላል።' }, { type: 'blue', title: 'አጋዥ ቃላት', text: '«እባክህ/ሽ»፣ «አመሰግናለሁ» እና «ይቅርታ» ጓደኝነትን የሚያጠናክሩ ውብ ቃላት ናቸው!' }] },
      tf: [
        { q: 'መልካም ጓደኛ በችግር ጊዜ ይረዳል።', answer: true, explanation: 'ትክክል!' },
        { q: 'ስንሳሳት «ይቅርታ» ማለት መጥፎ ነው።', answer: false, explanation: 'ሐሰት! ይቅርታ መጠየቅ ጨዋነት ነው።' },
        { q: 'አንድ ነገር ሲሰጠን «አመሰግናለሁ» እንላለን።', answer: true, explanation: 'ትክክል!' },
        { q: 'ጓደኛን መዋሸት ጓደኝነትን ያጠናክራል።', answer: false, explanation: 'ሐሰት! እውነት መናገር ያጠናክረዋል።' },
        { q: 'ከጓደኛ ጋር መረዳዳትና ማካፈል መልካም ነው።', answer: true, explanation: 'ትክክል!' }
      ],
      mcq: [
        { q: 'ስንሳሳት የምንለው ቃል የቱ ነው?', options: ['ይቅርታ', 'ሂድ', 'ዝም', 'አይ'], answer: 0, explanation: 'ይቅርታ።' },
        { q: 'ስጦታ ወይም እርዳታ ሲደረግልን ምን እንላለን?', options: ['አመሰግናለሁ', 'ደህና ሁን', 'ይቅርታ', 'ና'], answer: 0, explanation: 'አመሰግናለሁ።' },
        { q: 'የመልካም ጓደኛ ባህሪ የቱ ነው?', options: ['ማካፈልና መረዳዳት', 'መጣላት', 'መዋሸት', 'መግፋት'], answer: 0, explanation: 'ማካፈልና መረዳዳት።' },
        { q: 'አንድ ነገር በትህትና ስንጠይቅ ምን እንላለን?', options: ['እባክህ/ሽ', 'ስጠኝ', 'አምጣ', 'ዝም'], answer: 0, explanation: 'እባክህ/ሽ።' },
        { q: '«ጓደኛ» ማለት ምንድን ነው?', options: ['የምንወደውና የምንጫወትበት ወዳጅ', 'ጠላት', 'ዕቃ', 'ድንጋይ'], answer: 0, explanation: 'ወዳጅ።' },
        { q: 'ጓደኛችን ቢወድቅ ምን እናደርጋለን?', options: ['እንረዳዋለን', 'እንስቅበታለን', 'እንሮጣለን', 'እንገፋዋለን'], answer: 0, explanation: 'መርዳት።' }
      ],
      matching: {
        items: [
          { left: 'ስንሳሳት', answer: 'ለ', explanation: 'ይቅርታ እንላለን።' }, { left: 'እርዳታ ስናገኝ', answer: 'ሀ', explanation: 'አመሰግናለሁ እንላለን።' },
          { left: 'ስንጠይቅ', answer: 'መ', explanation: 'እባክህ/ሽ እንላለን።' }, { left: 'መልካም ጓደኛ', answer: 'ሐ', explanation: 'እውነት ይናገራል።' },
          { left: 'ማካፈል', answer: 'ሠ', explanation: 'ፍቅርን ያሳድጋል።' }
        ],
        choices: [{ key: 'ሀ', text: 'አመሰግናለሁ' }, { key: 'ለ', text: 'ይቅርታ' }, { key: 'ሐ', text: 'እውነት ይናገራል' }, { key: 'መ', text: 'እባክህ/ሽ' }, { key: 'ሠ', text: 'ፍቅር ያሳድጋል' }]
      },
      fillBlank: [
        { q: 'ስንሳሳት ________ እንላለን።', answer: ['ይቅርታ'], explanation: 'ይቅርታ።' },
        { q: 'እርዳታ ሲደረግልን ________ እንላለን።', answer: ['አመሰግናለሁ'], explanation: 'አመሰግናለሁ።' },
        { q: 'በትህትና ስንጠይቅ ________ እንላለን።', answer: ['እባክህ', 'እባክሽ', 'እባክዎ'], explanation: 'እባክህ/ሽ/ዎ።' },
        { q: 'መልካም ጓደኛ ሁልጊዜ ________ ይናገራል።', answer: ['እውነት'], explanation: 'እውነት።' },
        { q: 'ከጓደኞቻችን ጋር ________ መኖር አለብን።', answer: ['በፍቅር', 'በሰላም', 'ተረዳድተን'], explanation: 'በሰላም/በፍቅር።' }
      ],
      conceptual: [
        { q: '«ይቅርታ» ማለት ምን ማለት ነው?', options: ['ስህተታችንን አምነን ሰላም መጠየቅ', 'መጣላት', 'መዋሸት', 'መሸሽ'], answer: 0, explanation: 'ይቅርታ የተበላሸውን ሰላም ያድሳል።' },
        { q: '«ማካፈል» ማለት ምን ማለት ነው?', options: ['ካለን ላይ ለጓደኛችን መስጠት', 'ሁሉንም መደበቅ', 'መንጠቅ', 'መስበር'], answer: 0, explanation: 'ማካፈል ፍቅርና ደስታን ያመጣል።' },
        { q: 'እውነተኛ ጓደኛ ለምን ያስፈልጋል?', options: ['በደስታና በችግር አብሮ ለመሆን', 'ለመጣላት', 'ለመዋሸት', 'ምንም'], answer: 0, explanation: 'መልካም ጓደኛ ሕይወትን ያሳምራል።' }
      ]
    }),
    makeAmharicChapter({
      id: 'amh-ch5', number: 5, title: 'ምዕራፍ 5፡ ተክሎች', subtitle: 'የተክል ክፍሎች፣ ጥቅማቸው እና ተክሎችን መንከባከብ', pages: 'ገጽ 70–79',
      sec1: { heading: '5.1 ተክሎችና ጥቅማቸው', callouts: [{ type: 'mint', title: 'የተክል ክፍሎች', text: 'ሥር፣ ግንድ፣ ቅጠል፣ አበባ እና ፍሬ።' }, { type: 'blue', title: 'ጥቅም', text: 'ምግብ (ፍራፍሬ/አትክልት)፣ ንጹህ አየር፣ ጥላ እና ውበት ይሰጡናል።' }] },
      tf: [
        { q: 'ተክሎች ንጹህ አየር እና ጥላ ይሰጡናል።', answer: true, explanation: 'ትክክል!' },
        { q: 'ዛፎችን ያለ ምክንያት መቁረጥ ጥሩ ነው።', answer: false, explanation: 'ሐሰት! ዛፎችን መንከባከብ አለብን።' },
        { q: 'ሥር ተክሉን በአፈር ውስጥ ያጸናል።', answer: true, explanation: 'ትክክል!' },
        { q: 'ተክሎች ውሃ አያስፈልጋቸውም።', answer: false, explanation: 'ሐሰት! ውሃና ብርሃን ያስፈልጋቸዋል።' },
        { q: 'ችግኝ መትከል አካባቢን ያስውባል።', answer: true, explanation: 'ትክክል!' }
      ],
      mcq: [
        { q: 'በአፈር ውስጥ ያለው የተክል ክፍል የቱ ነው?', options: ['ሥር', 'ቅጠል', 'አበባ', 'ፍሬ'], answer: 0, explanation: 'ሥር።' },
        { q: 'ተክሎች እንዲያድጉ የሚያስፈልጋቸው የቱ ነው?', options: ['ውሃና ፀሐይ', 'ድንጋይ ብቻ', 'ፕላስቲክ', 'ወረቀት'], answer: 0, explanation: 'ውሃ፣ አፈር እና ፀሐይ።' },
        { q: 'የተክል ጥቅም የቱ ነው?', options: ['ምግብና ጥላ', 'ቆሻሻ', 'በሽታ', 'ጨለማ'], answer: 0, explanation: 'ምግብ፣ ንጹህ አየርና ጥላ።' },
        { q: '«አበባ» የሚጀምረው በምን ፊደል ነው?', options: ['አ', 'በ', 'ለ', 'መ'], answer: 0, explanation: 'አ-በ-ባ።' },
        { q: 'ትናንሽ ተክሎችን መትከል ምን ይባላል?', options: ['ችግኝ መትከል', 'ማጥፋት', 'መስበር', 'መቅደድ'], answer: 0, explanation: 'ችግኝ መትከል።' },
        { q: 'ብርቱካንና ሙዝ የተክል ምን ክፍል ናቸው?', options: ['ፍሬ', 'ሥር', 'ግንድ', 'አፈር'], answer: 0, explanation: 'ፍሬ።' }
      ],
      matching: {
        items: [
          { left: 'ሥር', answer: 'ለ', explanation: 'ውሃ ይመጥጣል።' }, { left: 'ቅጠል', answer: 'ሀ', explanation: 'አረንጓዴ ክፍል።' },
          { left: 'ፍሬ', answer: 'መ', explanation: 'የምንበላው።' }, { left: 'ችግኝ', answer: 'ሐ', explanation: 'ትንሽ ተክል።' },
          { left: 'ዛፍ', answer: 'ሠ', explanation: 'ጥላ ይሰጣል።' }
        ],
        choices: [{ key: 'ሀ', text: 'አረንጓዴ ክፍል' }, { key: 'ለ', text: 'በአፈር ውስጥ ያለ' }, { key: 'ሐ', text: 'ትንሽ ተክል' }, { key: 'መ', text: 'የምንበላው ክፍል' }, { key: 'ሠ', text: 'ጥላ ይሰጣል' }]
      },
      fillBlank: [
        { q: 'ተክሎች ንጹህ ________ እና ጥላ ይሰጡናል።', answer: ['አየር'], explanation: 'አየር።' },
        { q: 'በአፈር ውስጥ ያለው የተክል ክፍል ________ ነው።', answer: ['ሥር', 'ስር'], explanation: 'ሥር።' },
        { q: 'ተክል እንዲያድግ ________፣ አፈር እና ፀሐይ ያስፈልገዋል።', answer: ['ውሃ', 'ውኃ'], explanation: 'ውሃ።' },
        { q: 'ብርቱካን እና ማንጎ ________ ናቸው።', answer: ['ፍሬ', 'ፍራፍሬ'], explanation: 'ፍሬ።' },
        { q: 'አረንጓዴ አካባቢ ለመፍጠር ________ መትከል አለብን።', answer: ['ችግኝ', 'ዛፍ'], explanation: 'ችግኝ።' }
      ],
      conceptual: [
        { q: '«ተክል» ማለት ምን ማለት ነው?', options: ['በአፈር ውስጥ የሚበቅል ህይወት ያለው (ዛፍ፣ አበባ፣ ሣር)', 'ድንጋይ', 'መኪና', 'ቤት'], answer: 0, explanation: 'ተክሎች ህይወት አላቸው።' },
        { q: 'ለምን ዛፎችን መንከባከብ አለብን?', options: ['ምግብ፣ ንጹህ አየርና ጥላ ስለሚሰጡን', 'ለማጥፋት', 'ምንም ጥቅም የላቸውም', 'ለመቆሸሽ'], answer: 0, explanation: 'ዛፎች ለሰውና ለምድር ጠቃሚ ናቸው።' },
        { q: '«ችግኝ» ማለት ምን ማለት ነው?', options: ['ገና የሚተከል ትንሽ ተክል', 'ትልቅ ድንጋይ', 'ውሃ', 'መጽሐፍ'], answer: 0, explanation: 'ትንሹ ተክል ሲያድግ ዛፍ ይሆናል።' }
      ]
    }),
    makeAmharicChapter({
      id: 'amh-ch6', number: 6, title: 'ምዕራፍ 6፡ የመንገድ ትራፊክ', subtitle: 'የትራፊክ መብራቶች፣ የዜብራ መስመር እና የመንገድ ደህንነት', pages: 'ገጽ 80–90',
      sec1: { heading: '6.1 የትራፊክ ሕግጋትና ጥንቃቄ', callouts: [{ type: 'mint', title: '3ቱ የትራፊክ መብራቶች', text: 'ቀይ = ቁም! ቢጫ = ተዘጋጅ! አረንጓዴ = ሂድ!' }, { type: 'blue', title: 'መንገድ ማቋረጥ', text: 'ሁልጊዜ በዜብራ መስመር፣ ግራ → ቀኝ → ግራ ተመልክተን እናቋርጣለን!' }] },
      tf: [
        { q: 'ቀይ መብራት «ቁም» ማለት ነው።', answer: true, explanation: 'ትክክል!' },
        { q: 'ቢጫ መብራት «ሩጥ» ማለት ነው።', answer: false, explanation: 'ሐሰት! ቢጫ «ተዘጋጅ» ማለት ነው።' },
        { q: 'አረንጓዴ መብራት «ሂድ» ማለት ነው።', answer: true, explanation: 'ትክክል!' },
        { q: 'መንገድ ላይ መጫወት አደጋ ያስከትላል።', answer: true, explanation: 'ትክክል!' },
        { q: 'መንገድ ስናቋርጥ ግራና ቀኝ ማየት አያስፈልግም።', answer: false, explanation: 'ሐሰት! ሁልጊዜ ማየት አለብን።' }
      ],
      mcq: [
        { q: 'የመኪና መንገድ የምናቋርጠው በየትኛው መስመር ነው?', options: ['ዜብራ መስመር', 'መሃል መንገድ', 'ጨለማ ቦታ', 'ማቆሚያ'], answer: 0, explanation: 'ዜብራ መስመር።' },
        { q: 'ቀይ መብራት ሲበራ ምን ማለት ነው?', options: ['ቁም', 'ሂድ', 'ሩጥ', 'ዝለል'], answer: 0, explanation: 'ቁም።' },
        { q: 'አረንጓዴ መብራት ምን ያሳያል?', options: ['ሂድ', 'ቁም', 'ተኛ', 'ተመለስ'], answer: 0, explanation: 'ሂድ።' },
        { q: 'ቢጫ መብራት ምን ያሳያል?', options: ['ተዘጋጅ', 'ቁም', 'ሂድ', 'ሩጥ'], answer: 0, explanation: 'ተዘጋጅ።' },
        { q: 'እግረኞች መሄድ ያለባቸው በየት ነው?', options: ['በእግረኛ መንገድ (ዳር)', 'መኪና መሃል', 'በመጠምዘዣ', 'የትም'], answer: 0, explanation: 'በእግረኛ መንገድ ዳር።' },
        { q: 'መንገድ ከማቋረጥ በፊት ወዴት እናያለን?', options: ['ግራና ቀኝ', 'ወደ ሰማይ', 'ወደ ታች', 'አናይም'], answer: 0, explanation: 'ግራ፣ ቀኝ፣ ግራ።' }
      ],
      matching: {
        items: [
          { left: 'ቀይ', answer: 'ለ', explanation: 'ቁም።' }, { left: 'ቢጫ', answer: 'ሀ', explanation: 'ተዘጋጅ።' },
          { left: 'አረንጓዴ', answer: 'መ', explanation: 'ሂድ።' }, { left: 'ዜብራ', answer: 'ሐ', explanation: 'መቋረጫ መስመር።' },
          { left: 'እግረኛ', answer: 'ሠ', explanation: 'በእግሩ የሚጓዝ።' }
        ],
        choices: [{ key: 'ሀ', text: 'ተዘጋጅ' }, { key: 'ለ', text: 'ቁም' }, { key: 'ሐ', text: 'መቋረጫ መስመር' }, { key: 'መ', text: 'ሂድ' }, { key: 'ሠ', text: 'በእግር የሚጓዝ' }]
      },
      fillBlank: [
        { q: 'ቀይ መብራት ________ ማለት ነው።', answer: ['ቁም'], explanation: 'ቁም።' },
        { q: 'አረንጓዴ መብራት ________ ማለት ነው።', answer: ['ሂድ'], explanation: 'ሂድ።' },
        { q: 'መንገድ በ________ መስመር እናቋርጣለን።', answer: ['ዜብራ'], explanation: 'ዜብራ።' },
        { q: 'ቢጫ መብራት ________ ማለት ነው።', answer: ['ተዘጋጅ'], explanation: 'ተዘጋጅ።' },
        { q: 'መንገድ ከማቋረጥ በፊት ________ እና ቀኝ እናያለን።', answer: ['ግራ'], explanation: 'ግራ።' }
      ],
      conceptual: [
        { q: '«እግረኛ» ማለት ምን ማለት ነው?', options: ['በእግሩ የሚጓዝ ሰው', 'መኪና', 'አውቶቡስ', 'መንገድ'], answer: 0, explanation: 'በመንገድ ዳር በእግሩ የሚሄድ ሰው ነው።' },
        { q: '«የትራፊክ ሕግ» ለምን ያስፈልጋል?', options: ['የመኪና አደጋን ለመከላከልና ሕይወትን ለመጠበቅ', 'መንገድ ለመዝጋት', 'ለመጣላት', 'ምንም'], answer: 0, explanation: 'ሁሉም በሰላም እንዲጓዝ ይረዳል።' },
        { q: '«ዜብራ መስመር» ምን ያሳያል?', options: ['እግረኞች በጥንቃቄ መንገድ የሚያቋርጡበት', 'መኪና ማቆሚያ', 'የእንስሳ ቤት', 'መጫወቻ'], answer: 0, explanation: 'ነጭና ጥቁር መስመር ነው።' }
      ]
    }),
    makeAmharicChapter({
      id: 'amh-ch7', number: 7, title: 'ምዕራፍ 7፡ ታሪኮች', subtitle: 'ተረትና አጫጭር ታሪኮችን ማዳመጥ፣ መረዳት እና ዋና መልዕክት መለየት', pages: 'ገጽ 91–102',
      sec1: { heading: '7.1 ታሪኮች እና መልዕክታቸው', callouts: [{ type: 'mint', title: 'ታሪክ ማዳመጥ', text: 'አጫጭር ታሪኮችንና ተረቶችን ስናነብ «ማን?»፣ «ምን?»፣ «የት?» እና «ምን ተማርን?» ብለን እንጠይቃለን!' }] },
      tf: [
        { q: 'ተረቶች እና ታሪኮች መልካም ትምህርት ይሰጡናል።', answer: true, explanation: 'ትክክል!' },
        { q: 'ታሪክ ስናነብ ማዳመጥና ማስተዋል አያስፈልግም።', answer: false, explanation: 'ሐሰት! በትኩረት ማዳመጥ ያስፈልጋል።' },
        { q: 'እያንዳንዱ ታሪክ ገጸ-ባህሪያት (ተዋናዮች) አሉት።', answer: true, explanation: 'ትክክል!' },
        { q: 'ታሪክን በራሳችን ቃል መተረክ የንግግር ችሎታን ያዳብራል።', answer: true, explanation: 'ትክክል!' },
        { q: 'መጽሐፍ ማንበብ አእምሮን አያሳድግም።', answer: false, explanation: 'ሐሰት! ንባብ እውቀትን ያሰፋል።' }
      ],
      mcq: [
        { q: 'ታሪክ ውስጥ ያሉ ሰዎች ወይም እንስሳት ምን ይባላሉ?', options: ['ገጸ-ባህሪያት', 'ቁጥሮች', 'ቀለማት', 'ዕቃዎች'], answer: 0, explanation: 'ገጸ-ባህሪያት።' },
        { q: 'ታሪክ ስናነብ መጀመሪያ የምናውቀው ምንድን ነው?', options: ['ርዕሱን', 'ዋጋውን', 'ቀለሙን', 'ክብደቱን'], answer: 0, explanation: 'የታሪኩ ርዕስ።' },
        { q: 'ተረት ብዙ ጊዜ ምን ያስተምረናል?', options: ['መልካም ሥነ-ምግባር', 'ጸብ', 'ውሸት', 'ስንፍና'], answer: 0, explanation: 'ጥበብና መልካም ሥነ-ምግባር።' },
        { q: '«መቼ?» የሚለው ጥያቄ ምን ይጠይቃል?', options: ['ጊዜውን', 'ቦታውን', 'ሰውን', 'ቀለሙን'], answer: 0, explanation: 'ጊዜ።' },
        { q: '«የት?» የሚለው ጥያቄ ምን ይጠይቃል?', options: ['ቦታውን', 'ጊዜውን', 'ሰውን', 'ቁጥሩን'], answer: 0, explanation: 'ቦታ።' },
        { q: '«ማን?» የሚለው ጥያቄ ምን ይጠይቃል?', options: ['ሰውን / ገጸ-ባህሪውን', 'ቦታውን', 'ጊዜውን', 'ቀለሙን'], answer: 0, explanation: 'ሰው/ባለታሪክ።' }
      ],
      matching: {
        items: [
          { left: 'ማን?', answer: 'ለ', explanation: 'ገጸ-ባህሪ።' }, { left: 'የት?', answer: 'ሀ', explanation: 'ቦታ።' },
          { left: 'መቼ?', answer: 'መ', explanation: 'ጊዜ።' }, { left: 'ርዕስ', answer: 'ሐ', explanation: 'የታሪኩ ስም።' },
          { left: 'ተረት', answer: 'ሠ', explanation: 'አስተማሪ ታሪክ።' }
        ],
        choices: [{ key: 'ሀ', text: 'ቦታውን' }, { key: 'ለ', text: 'ሰውን' }, { key: 'ሐ', text: 'የታሪኩ ስም' }, { key: 'መ', text: 'ጊዜውን' }, { key: 'ሠ', text: 'አስተማሪ ታሪክ' }]
      },
      fillBlank: [
        { q: 'ታሪክ ውስጥ ያሉት ሰዎች ወይም እንስሳት ________ ይባላሉ።', answer: ['ገጸ-ባህሪያት', 'ገጸ ባህሪያት', 'ባለታሪክ'], explanation: 'ገጸ-ባህሪያት።' },
        { q: '«የት?» የሚለው ________ን ይጠይቃል።', answer: ['ቦታ', 'ቦታውን'], explanation: 'ቦታ።' },
        { q: '«መቼ?» የሚለው ________ን ይጠይቃል።', answer: ['ጊዜ', 'ጊዜውን'], explanation: 'ጊዜ።' },
        { q: 'የታሪኩ ስም ________ ይባላል።', answer: ['ርዕስ'], explanation: 'ርዕስ።' },
        { q: 'ተረት ________ ያስተምራል።', answer: ['ትምህርት', 'ጥበብ', 'ሥነ-ምግባር', 'ምክር'], explanation: 'ትምህርት/ሥነ-ምግባር።' }
      ],
      conceptual: [
        { q: '«የታሪክ መልዕክት» ማለት ምን ማለት ነው?', options: ['ከታሪኩ የምንማረው ዋና ትምህርት', 'የገጹ ቁጥር', 'የወረቀቱ ቀለም', 'መጨረሻ ቃል'], answer: 0, explanation: 'ከታሪኩ የምንቀስመው ዋና ቁምነገር ነው።' },
        { q: '«ማዳመጥ» ለምን ይጠቅማል?', options: ['ታሪኩንና መልዕክቱን በትክክል ለመረዳት', 'ለመተኛት', 'ለመጮህ', 'ምንም'], answer: 0, explanation: 'በትኩረት ማዳመጥ መረዳትን ያሳድጋል።' },
        { q: '«መተረክ» ማለት ምን ማለት ነው?', options: ['ታሪክን በራስ ቃል መንገር', 'መቅደድ', 'መደበቅ', 'መርሳት'], answer: 0, explanation: 'የንግግር ችሎታን ያዳብራል።' }
      ]
    }),
    makeAmharicChapter({
      id: 'amh-ch8', number: 8, title: 'ምዕራፍ 8፡ ምግብ', subtitle: 'ጤናማ ምግቦች፣ ፍራፍሬና አትክልት እና የምግብ ሥርዓት', pages: 'ገጽ 103–113',
      sec1: { heading: '8.1 ጤናማ ምግብ', callouts: [{ type: 'mint', title: 'ለምን እንበላለን?', text: 'ምግብ ኃይል ይሰጠናል፣ ያሳድገናል እና ከበሽታ ይጠብቀናል!' }, { type: 'blue', title: 'ምሳሌ', text: 'እንጀራ፣ ዳቦ፣ ወተት፣ እንቁላል፣ ፍራፍሬ (ብርቱካን፣ ሙዝ) እና አትክልት (ካሮት፣ ጎመን)።' }] },
      tf: [
        { q: 'ፍራፍሬና አትክልት ለጤና በጣም ጠቃሚ ናቸው።', answer: true, explanation: 'ትክክል!' },
        { q: 'ምግብ ከመብላታችን በፊት እጅ መታጠብ አያስፈልግም።', answer: false, explanation: 'ሐሰት! እጃችንን በሳሙና መታጠብ አለብን።' },
        { q: 'ወተት እና እንቁላል ለእድገት ይጠቅማሉ።', answer: true, explanation: 'ትክክል!' },
        { q: 'ቁርስ መብላት ለትምህርት ኃይል ይሰጠናል።', answer: true, explanation: 'ትክክል!' },
        { q: 'ቆሻሻ ምግብ መብላት ጤናማ ነው።', answer: false, explanation: 'ሐሰት! ንጹህና ትኩስ ምግብ መብላት አለብን።' }
      ],
      mcq: [
        { q: 'ከሚከተሉት ውስጥ ፍራፍሬ የቱ ነው?', options: ['ብርቱካን', 'ድንጋይ', 'ወንበር', 'እርሳስ'], answer: 0, explanation: 'ብርቱካን፣ ሙዝ፣ ማንጎ።' },
        { q: 'ጠዋት የምንበላው ምግብ ምን ይባላል?', options: ['ቁርስ', 'ምሳ', 'እራት', 'ውሃ'], answer: 0, explanation: 'ቁርስ።' },
        { q: 'ቀን የምንበላው ምግብ ምን ይባላል?', options: ['ምሳ', 'ቁርስ', 'እራት', 'መክሰስ'], answer: 0, explanation: 'ምሳ።' },
        { q: 'ማታ የምንበላው ምግብ ምን ይባላል?', options: ['እራት', 'ቁርስ', 'ምሳ', 'ምንም'], answer: 0, explanation: 'እራት።' },
        { q: 'ምግብ ለምን ያስፈልገናል?', options: ['ለኃይል፣ ለእድገትና ለጤና', 'ለመታመም', 'ለመድከም', 'ምንም'], answer: 0, explanation: 'ኃይል፣ እድገትና ጤና።' },
        { q: 'ከመብላታችን በፊት ምን ማድረግ አለብን?', options: ['እጃችንን በሳሙና መታጠብ', 'መሮጥ', 'መተኛት', 'መጮህ'], answer: 0, explanation: 'እጅ መታጠብ።' }
      ],
      matching: {
        items: [
          { left: 'ቁርስ', answer: 'ለ', explanation: 'ጠዋት የሚበላ።' }, { left: 'ምሳ', answer: 'ሀ', explanation: 'ቀን የሚበላ።' },
          { left: 'እራት', answer: 'መ', explanation: 'ማታ የሚበላ።' }, { left: 'ብርቱካን', answer: 'ሐ', explanation: 'ፍራፍሬ።' },
          { left: 'ካሮት', answer: 'ሠ', explanation: 'አትክልት።' }
        ],
        choices: [{ key: 'ሀ', text: 'ቀን የሚበላ' }, { key: 'ለ', text: 'ጠዋት የሚበላ' }, { key: 'ሐ', text: 'ፍራፍሬ' }, { key: 'መ', text: 'ማታ የሚበላ' }, { key: 'ሠ', text: 'አትክልት' }]
      },
      fillBlank: [
        { q: 'ጠዋት የምንበላው ምግብ ________ ይባላል።', answer: ['ቁርስ'], explanation: 'ቁርስ።' },
        { q: 'ቀን የምንበላው ________ ይባላል።', answer: ['ምሳ'], explanation: 'ምሳ።' },
        { q: 'ማታ የምንበላው ________ ይባላል።', answer: ['እራት'], explanation: 'እራት።' },
        { q: 'ፍራፍሬ እና ________ ለጤና ይጠቅማሉ።', answer: ['አትክልት'], explanation: 'አትክልት።' },
        { q: 'ምግብ ከመብላታችን በፊት ________ እንታጠባለን።', answer: ['እጃችንን', 'እጅ'], explanation: 'እጃችንን።' }
      ],
      conceptual: [
        { q: '«ጤናማ ምግብ» ማለት ምን ማለት ነው?', options: ['ንጹህ፣ ትኩስና ለሰውነት ጠቃሚ የሆነ ምግብ', 'ቆሻሻ ምግብ', 'የተበላሸ', 'ምንም'], answer: 0, explanation: 'ፍራፍሬ፣ አትክልት፣ ወተትና እንጀራ ምሳሌዎች ናቸው።' },
        { q: 'ቁርስ ሳንበላ ወደ ት/ቤት ብንሄድ ምን ሊሆን ይችላል?', options: ['ይደክመናልና ትኩረት ማድረግ ይከብደናል', 'በጣም ጎበዝ እንሆናለን', 'ምንም አይሆንም', 'እንሮጣለን'], answer: 0, explanation: 'ቁርስ ለአእምሮና ለሰውነት ኃይል ይሰጣል።' },
        { q: 'ምግብ ከመብላት በፊት እጅ መታጠብ ለምን አስፈላጊ ነው?', options: ['ጀርም ወደ ሆዳችን እንዳይገባ', 'ለመቆሸሽ', 'ለመታመም', 'ምንም'], answer: 0, explanation: 'ሳሙና ጀርሞችን ያጠፋል።' }
      ]
    }),
    makeAmharicChapter({
      id: 'amh-ch9', number: 9, title: 'ምዕራፍ 9፡ የግል ንጽሕና', subtitle: 'እጅ፣ ጥርስ፣ ፀጉር፣ ገላ እና ልብስ ንጽሕና', pages: 'ገጽ 114–125',
      sec1: { heading: '9.1 ንጽሕናችንን መጠበቅ', callouts: [{ type: 'mint', title: 'የግል ንጽሕና ተግባራት', text: 'ገላ መታጠብ፣ ጥርስ መቦረሽ፣ ጥፍር መቁረጥ፣ ፀጉር ማበጠር እና ንጹህ ልብስ መልበስ!' }] },
      tf: [
        { q: 'ጥርሳችንን በቀን ሁለት ጊዜ መቦረሽ አለብን።', answer: true, explanation: 'ትክክል!' },
        { q: 'ረጅምና ቆሻሻ ጥፍር ለጤና ጥሩ ነው።', answer: false, explanation: 'ሐሰት! ጥፍር ቆሻሻና ጀርም ይይዛል።' },
        { q: 'ንጹህ ልብስ መልበስ ከበሽታ ይጠብቀናል።', answer: true, explanation: 'ትክክል!' },
        { q: 'ገላችንን መታጠብ አያስፈልግም።', answer: false, explanation: 'ሐሰት! ገላን መታጠብ ንጹህ ያደርገናል።' },
        { q: 'ሳሙና እና ንጹህ ውሃ ለንጽሕና ያስፈልጋሉ።', answer: true, explanation: 'ትክክል!' }
      ],
      mcq: [
        { q: 'ጥርሳችንን ለማጽዳት የምንጠቀመው የቱን ነው?', options: ['የጥርስ ብሩሽ', 'መጥረጊያ', 'ማንኪያ', 'እርሳስ'], answer: 0, explanation: 'የጥርስ ብሩሽ።' },
        { q: 'ፀጉራችንን ለማበጠር የምንጠቀመው የቱን ነው?', options: ['ማበጠሪያ', 'ሳህን', 'ኩባያ', 'ጫማ'], answer: 0, explanation: 'ማበጠሪያ።' },
        { q: 'እጃችንን ለመታጠብ የምንጠቀመው ምንድን ነው?', options: ['ውሃና ሳሙና', 'አፈር', 'ዘይት', 'ቀለም'], answer: 0, explanation: 'ውሃና ሳሙና።' },
        { q: 'ጥፍራችንን ስንቆርጥ ምን እንከላከላለን?', options: ['ጀርምና ቆሻሻ መያዙን', 'ጤናን', 'ንጽሕናን', 'ምንም'], answer: 0, explanation: 'ጥፍር ማሳጠር ጀርምን ይቀንሳል።' },
        { q: 'ከመጸዳጃ ቤት ከወጣን በኋላ ምን እናደርጋለን?', options: ['እጃችንን በሳሙና እንታጠባለን', 'ምግብ እንነካለን', 'እንተኛለን', 'ምንም'], answer: 0, explanation: 'እጅን መታጠብ።' },
        { q: 'ንጹህ ልብስ መልበስ ምን ያደርጋል?', options: ['ጤናማና ውብ ያደርገናል', 'ያቆሽሸናል', 'ያሳምመናል', 'ምንም'], answer: 0, explanation: 'ጤናና ውበት።' }
      ],
      matching: {
        items: [
          { left: 'ጥርስ', answer: 'ለ', explanation: 'በብሩሽ መቦረሽ።' }, { left: 'ፀጉር', answer: 'ሀ', explanation: 'በማበጠሪያ ማበጠር።' },
          { left: 'እጅ', answer: 'መ', explanation: 'በውሃና ሳሙና መታጠብ።' }, { left: 'ጥፍር', answer: 'ሐ', explanation: 'አሳጥሮ መቁረጥ።' },
          { left: 'ልብስ', answer: 'ሠ', explanation: 'አጥቦ ንጹህ መልበስ።' }
        ],
        choices: [{ key: 'ሀ', text: 'ማበጠር' }, { key: 'ለ', text: 'መቦረሽ' }, { key: 'ሐ', text: 'መቁረጥ' }, { key: 'መ', text: 'በሳሙና መታጠብ' }, { key: 'ሠ', text: 'አጥቦ መልበስ' }]
      },
      fillBlank: [
        { q: 'ጥርሳችንን በ________ እንቦርሻለን።', answer: ['ብሩሽ', 'የጥርስ ብሩሽ'], explanation: 'የጥርስ ብሩሽ።' },
        { q: 'ፀጉራችንን በ________ እናበጥራለን።', answer: ['ማበጠሪያ'], explanation: 'ማበጠሪያ።' },
        { q: 'እጃችንን በውሃና በ________ እንታጠባለን።', answer: ['ሳሙና'], explanation: 'ሳሙና።' },
        { q: '________ ቆሻሻ እንዳይይዝ አሳጥረን እንቆርጣለን።', answer: ['ጥፍር', 'ጥፍራችን'], explanation: 'ጥፍር።' },
        { q: 'ንጽሕና ከ________ ይጠብቀናል።', answer: ['በሽታ'], explanation: 'በሽታ።' }
      ],
      conceptual: [
        { q: '«የግል ንጽሕና» ማለት ምን ማለት ነው?', options: ['የራሳችንን ሰውነትና ልብስ ንጹህ አድርጎ መጠበቅ', 'ቤት ማቆሸሽ', 'ሳይታጠቡ መብላት', 'ምንም'], answer: 0, explanation: 'ራስን ከበሽታ መከላከያ ነው።' },
        { q: 'ለምን ጥርሳችንን እንቦርሻለን?', options: ['እንዳይበሰብስና ንጹህ እንዲሆን', 'ለመስበር', 'ለማቆሸሽ', 'ምንም'], answer: 0, explanation: 'ጤናማ ጥርስ እንዲኖረን።' },
        { q: '«ጀርም» ማለት ምን ማለት ነው?', options: ['በዓይን የማይታይ በሽታ የሚያመጣ ረቂቅ', 'ትልቅ እንስሳ', 'ፍራፍሬ', 'አበባ'], answer: 0, explanation: 'በቆሻሻ ውስጥ የሚገኝ በሽታ አምጪ ነው።' }
      ]
    }),
    makeAmharicChapter({
      id: 'amh-ch10', number: 10, title: 'ምዕራፍ 10፡ ለማዳ እንስሳት', subtitle: 'ላም፣ በሬ፣ በግ፣ ፍየል፣ ዶሮ፣ ውሻ፣ ድመት እና ጥቅማቸው', pages: 'ገጽ 126–137',
      sec1: { heading: '10.1 ለማዳ እንስሳትና ጥቅማቸው', callouts: [{ type: 'mint', title: 'ለማዳ እንስሳት', text: 'ከሰው ጋር በቤት የሚኖሩና የሚጠቅሙ እንስሳት ናቸው።' }, { type: 'blue', title: 'ጥቅማቸው', text: 'ላም → ወተት | ዶሮ → እንቁላል | በሬ → እርሻ | ውሻ → ጥበቃ | አህያ → ጭነት!' }] },
      tf: [
        { q: 'ላም ወተት ትሰጠናለች።', answer: true, explanation: 'ትክክል!' },
        { q: 'ዶሮ ወተት ትሰጠናለች።', answer: false, explanation: 'ሐሰት! ዶሮ እንቁላል ትሰጠናለች።' },
        { q: 'ውሻ ቤታችንን ይጠብቃል።', answer: true, explanation: 'ትክክል!' },
        { q: 'ለማዳ እንስሳትን መንከባከብና ማብላት አለብን።', answer: true, explanation: 'ትክክል!' },
        { q: 'አንበሳ እና ነብር ለማዳ እንስሳት ናቸው።', answer: false, explanation: 'ሐሰት! የዱር እንስሳት ናቸው።' }
      ],
      mcq: [
        { q: 'ወተት የምትሰጠን እንስሳ የቱ ናት?', options: ['ላም', 'ዶሮ', 'ውሻ', 'ድመት'], answer: 0, explanation: 'ላም።' },
        { q: 'እንቁላል የምትሰጠን የቱ ናት?', options: ['ዶሮ', 'ላም', 'በግ', 'አህያ'], answer: 0, explanation: 'ዶሮ።' },
        { q: 'ለእርሻ ሥራ የሚረዳን የቱ ነው?', options: ['በሬ', 'ድመት', 'ዶሮ', 'ውሻ'], answer: 0, explanation: 'በሬ።' },
        { q: 'ቤት የምትጠብቅ/የሚጠብቅ እንስሳ የቱ ነው?', options: ['ውሻ', 'በግ', 'ፍየል', 'ዶሮ'], answer: 0, explanation: 'ውሻ።' },
        { q: 'አይጥ የምትይዝልን እንስሳ የቱ ናት?', options: ['ድመት', 'ላም', 'በሬ', 'በግ'], answer: 0, explanation: 'ድመት።' },
        { q: 'ከሚከተሉት ውስጥ ለማዳ እንስሳ ያልሆነው የቱ ነው?', options: ['አንበሳ', 'ላም', 'በግ', 'ዶሮ'], answer: 0, explanation: 'አንበሳ የዱር እንስሳ ነው።' }
      ],
      matching: {
        items: [
          { left: 'ላም', answer: 'ለ', explanation: 'ወተት።' }, { left: 'ዶሮ', answer: 'ሀ', explanation: 'እንቁላል።' },
          { left: 'በሬ', answer: 'መ', explanation: 'እርሻ።' }, { left: 'ውሻ', answer: 'ሐ', explanation: 'ጥበቃ።' },
          { left: 'ድመት', answer: 'ሠ', explanation: 'አይጥ ትይዛለች።' }
        ],
        choices: [{ key: 'ሀ', text: 'እንቁላል' }, { key: 'ለ', text: 'ወተት' }, { key: 'ሐ', text: 'ጥበቃ' }, { key: 'መ', text: 'እርሻ' }, { key: 'ሠ', text: 'አይጥ መያዝ' }]
      },
      fillBlank: [
        { q: 'ላም ________ ትሰጠናለች።', answer: ['ወተት'], explanation: 'ወተት።' },
        { q: 'ዶሮ ________ ትሰጠናለች።', answer: ['እንቁላል'], explanation: 'እንቁላል።' },
        { q: 'በሬ ለ________ ሥራ ያገለግላል።', answer: ['እርሻ'], explanation: 'እርሻ።' },
        { q: 'ውሻ ቤታችንን ________።', answer: ['ይጠብቃል'], explanation: 'ይጠብቃል።' },
        { q: 'አህያ ________ ትሸከማለች።', answer: ['ጭነት', 'ዕቃ'], explanation: 'ጭነት።' }
      ],
      conceptual: [
        { q: '«ለማዳ እንስሳት» ማለት ምን ማለት ነው?', options: ['ከሰው ጋር በቤት የሚኖሩና የሚጠቅሙ እንስሳት', 'በጫካ የሚኖሩ አውሬዎች', 'ተክሎች', 'ድንጋዮች'], answer: 0, explanation: 'እንደ ላም፣ በግ፣ ፍየል፣ ውሻና ዶሮ ያሉ።' },
        { q: 'ለማዳ እንስሳትን ለምን መንከባከብ አለብን?', options: ['ህይወት ስላላቸውና ብዙ ጥቅም ስለሚሰጡን', 'ምንም ጥቅም የላቸውም', 'ለመምታት', 'ለማስፈራራት'], answer: 0, explanation: 'ምግብ፣ ውሃና መጠለያ መስጠት አለብን።' },
        { q: '«ለማዳ» እና «የዱር» እንስሳት ልዩነታቸው ምንድን ነው?', options: ['ለማዳ ከሰው ጋር፣ የዱር በጫካ ይኖራሉ', 'ሁለቱም አንድ ናቸው', 'የዱር በቤት ይኖራሉ', 'ለማዳ በጫካ ይኖራሉ'], answer: 0, explanation: 'የሚኖሩበትና ከሰው ጋር ያላቸው ግንኙነት ይለያያል።' }
      ]
    })
  ]
};

window.G1_SUBJECTS = window.G1_SUBJECTS || {};
window.G1_SUBJECTS.amharic = amharicSubject;
})();

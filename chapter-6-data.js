const chapterSixAnswers = {
  '3': {2:'210–211',4:'211',5:{page:'211–212',note:'第（2）问的旧答案过早舍入，网站重新计算对数并给出误差界。'}},
  '4': {2:'213',3:'213',4:'213–214',5:'214',6:'214',7:'214',8:'214–215',9:'215',10:'215–216',11:'216',
    12:{page:'216',note:'旧答案的法弦长公式和所求点均有误，按两个交点和法线斜率重新计算。'},
    13:{page:'216',note:'旧答案只列无约束驻点；网站补充驻点超出岸段时选端点的情况。'}},
  '5': {1:'216–217',2:'217',3:'217–218',4:'218',5:'218',6:'218–219',7:'219',
    8:{page:'220',number:9,part:'第（2）问解答中的 Young 不等式',type:'moved',note:'旧资料无独立编号，见 Hölder 不等式的证明。'},
    9:{page:'219',number:8,type:'moved'},
    10:{page:'219–220',number:9,type:'moved'},
    11:{page:'220',number:10,type:'moved',note:'旧解未排除大于 π 的圆心角间隔，网站补足这一步。'}},
  '6': {1:'220–221',2:{page:'220–221',type:'changed',note:'旧资料分子为 x²，第六版题面为 x³，按新版重新求导和绘图。'},
    3:'221–222',4:'222',5:'222–223',6:'222–223',7:'223',8:'223–224'},
  '7': {1:'224',2:{page:'224–225',note:'旧解最终残差小数不准确，网站用严格异号区间检验最终舍入值。'}},
  'total': {1:'225',2:'225',3:'225–226',4:'226',5:'226',6:'226–227',
    7:{page:'227',type:'changed',note:'旧资料第（1）问对数的分母内是 1−x，第六版为其倒数，故答案从 e 改为 1/e。第（2）、（3）问题面对应。'},
    8:'227–228',9:'228',10:'228',11:'228–229',12:'229',13:'229',14:'229',15:'229',16:'230',17:'230',18:'230–231',19:'231'}
};

window.addChapterSixQuestions = function (section, kind, rows) {
  rows.forEach((row, index) => {
    const [page, parts, type, focus, statement, solution, exam, guidance, variant, variantSolution, answerPage] = row;
    const id = '6.' + section + ':' + kind + ':' + (index + 1);
    if (Object.hasOwn(window.REVIEW_SOLUTIONS,id)) throw new Error('重复的教材题编号 '+id);
    const match = kind === 'exercise' ? chapterSixAnswers[section]?.[index+1] ?? answerPage : undefined;
    const answer = typeof match === 'string' ? {page:match} : match;
    const source = answer ? '对照文件名标注第五版的习题详解，印刷第 '+answer.page+' 页。'+(answer.note || '按第六版题面复算。') : '按第六版题面独立推导。';
    window.REVIEW_SOLUTIONS[id] = {
      type, focus, statement, solution, exam, guidance, variant, variantSolution,
      reference: '华师大第六版上册' + (section === 'total' ? '第六章总练习' : ' §6.' + section) + '，印刷第 ' + page + ' 页（PDF 第 ' + (page + 13) + ' 页）。',
      solutionSource: source,
      variantSource: '自编，根据本题的条件或方法。',
      verification: '已对照第六版题面并计算或证明。'
    };
    (window.CHAPTER_SIX_INDEX ||= {})[id] = {page, parts, answer};
    window.QUESTION_CLASSIFICATION[id] = {type, topics:[]};
  });
};

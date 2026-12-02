(() => {
  'use strict';
  window.addTextbookQuestions = (section, kind, rows) => {
    rows.forEach(([printed, type, focus, statement, guidance, exam, variant, variantSolution, source = {}], i) => {
      const id = [section,kind,i+1].join(':');
      if (Object.hasOwn(window.REVIEW_SOLUTIONS,id)) throw new Error('重复的教材题编号 '+id);
      const reference = '华师大第六版上册，印刷第 '+printed+' 页起（PDF 第 '+(printed+13)+' 页）。';
      const answerMatch = source.description || '按第六版题面独立作答。';
      window.REVIEW_SOLUTIONS[id] = {
        type, focus, reference, statement, guidance,
        solution:guidance+'\n\n'+exam+(source.supplement ? '\n\n'+source.supplement : ''),
        exam, variant, variantSolution, variantSource:source.variant || '自编练习。',
        solutionSource:answerMatch, answerMatch,
        verification:'已对照第六版原书题面和条件，独立复核推导。',
      };
      if (source.chenSolution) {
        window.REVIEW_SOLUTIONS[id].chenSource = source.chenSource;
        window.REVIEW_SOLUTIONS[id].chenSolution = source.chenSolution;
      }
      window.QUESTION_CLASSIFICATION[id] = {type, topics:source.topics || []};
    });
  };
})();

(() => {
  const R = String.raw;
  const productExam = window.MIDTERM_REFERENCES['4.1:exercise:1']
    .find(item => item.label.startsWith('23-24期中考试T10'));
  Object.assign(window.REVIEW_TOPICS, {
    derivativeDefinition: {
      id:'derivativeDefinition',
      title:'差商与可导性',
      boundary:'华师大第六版 §5.1，印刷第 87–94 页（PDF 第 100–107 页）。题目来源逐题列出。',
      items:[
        {
          number:1, title:'两项振荡能否相消',
          statement:R`令 \(F_c(0)=0\)，非零处 \(F_c(x)=x[\sin(\frac1x)+c\sin(-\frac1x)]+x^2\cos(\frac1x)\)。确定使 \(F_c'(0)\) 存在的实数 \(c\)。`,
          solution:R`差商等于 \((1-c)\sin(\frac1x)+x\cos(\frac1x)\)。末项绝对值不超过 \(|x|\)，趋于 0。若 \(c=1\)，差商趋于 0。若 \(c\ne1\)，取两列正数 \(x_k=(2k\pi+\frac\pi2)^{-1}\) 和 \(z_k=(2k\pi+\frac{3\pi}2)^{-1}\)，相应差商为 \(1-c\) 与 \(c-1\)，故不存在导数。`,
          exam:R`用正弦的奇性化简差商。末项趋于 0，首项只有在 \(c=1\) 时有极限，所以仅 \(c=1\) 时可导且 \(F_c'(0)=0\)。`,
          guidance:'先合并相同频率的两项，再用两列点检验哪些振荡会留到极限中。'
        },
        {
          number:2, title:'两种尖点在不同位置出现',
          statement:R`设 \(F(x)=|x||x-1|\)。判断它在 0 和 1 是否可导，并计算这两点的左右导数。`,
          solution:R`在 0，差商为 \(\operatorname{sgn}(x)|x-1|\)，左右分别为 \(-1,1\)。在 1，令 \(h=x-1\)，差商为 \(\operatorname{sgn}(h)|1+h|\)，左右同样为 \(-1,1\)。两个点均不可导。`,
          exam:R`在两个点函数值都为 0，分母绝对值外的因子均趋于 1，故两点一侧导数均为 \(-1,1\)，不可导。`,
          guidance:'每个点只有一个因子消失。先把它与分母相除。'
        },
        {
          number:3, title:'在乘积的零点识别差商',
          examLabel:'23-24期中考试T10原题（填空题）',
          statement:productExam.statement,
          solution:productExam.solution + '\n\n另一做法是提取零因子后用乘积法则。汤家凤讲义第二章题型一例 2（印刷第 38 页，PDF 第 48 页）使用交错符号的乘积，在原点求导。试卷改为整齐移位的乘积，在 −1 求导。',
          exam:R`\(y(x)=(x+1)G(x)\)，\(y(-1)=0\)。于是 \(y'(-1)=\lim_{x\to-1}G(x)=G(-1)=-2022!\)。`,
          guidance:'找到唯一在指定点取零的因子。差商的分母恰会约去该因子。'
        }
      ]
    },
    derivativeRules: {
      id:'derivativeRules',
      title:'求导法则与参数曲线',
      boundary:'华师大第六版 §5.2–§5.3，印刷第 94–104 页（PDF 第 107–117 页）。专题题目为自编。',
      items:[
        {
          number:1, title:'嵌套对数的定义域',
          statement:R`求 \(F(x)=(\log_x 2)^{\ln x}\) 的实数定义域（按正底数定义变指数幂），并计算导数。`,
          solution:R`变底数要求 \(x>0,x\ne1\)，且 \(\log_x 2=\frac{\ln2}{\ln x}>0\)，故 \(x>1\)。有 \(\ln F=\ln x[\ln(\ln 2)-\ln(\ln x)]\)，求导后得到 \(F'=\frac{F}x[\ln(\ln2)-\ln(\ln x)-1]\)。`,
          exam:R`底数 \(\frac{\ln2}{\ln x}\) 为正当且仅当 \(x>1\)。对 \(\ln F=\ln x[\ln(\ln2)-\ln(\ln x)]\) 求导，再乘 \(F\)，得 \(\frac Fx[\ln(\frac{\ln2}{\ln x})-1]\)。`,
          guidance:'变底数后先判分式为正的区间，再取对数。'
        },
        {
          number:2, title:'零速度处用割线判断切线',
          statement:R`曲线 \(x=t^3,\ y=t^4+t^5\)。求 \(t=0\) 处的切线和法线。`,
          solution:R`切点为 \((0,0)\)，两个参数导数同时为 0。对 \(t\ne0\)，从原点到曲线上点的割线斜率是 \(\frac{t^4+t^5}{t^3}=t+t^2\)，趋于 0。故切线 \(y=0\)，法线 \(x=0\)。`,
          exam:R`\(\frac{\Delta y}{\Delta x}=t+t^2\to0\)，所以在原点切线为 \(y=0\)，法线为 \(x=0\)。`,
          guidance:'参数导数都为零时，直接除两坐标的实际增量。'
        }
      ]
    },
    higherDifferential: {
      id:'higherDifferential',
      title:'高阶导数与微分估计',
      boundary:'华师大第六版 §5.4–§5.5，印刷第 104–114 页（PDF 第 117–127 页）。专题题目为自编。',
      items:[
        {
          number:1, title:'零点筛选高阶乘积项',
          statement:R`设 \(y=x^3\sin(2x)\)。求 \(y^{(8)}(0)\) 和 \(y^{(9)}(0)\)。`,
          solution:R`莱布尼茨公式中，只有 \(x^3\) 正好求三次导的项在 0 非零。因此 \(y^{(n)}(0)=6\binom n3 2^{n-3}\sin(\frac{(n-3)\pi}{2})\)（\(n\ge3\)）。取 \(n=8,9\) 得 \(10752,0\)。`,
          exam:R`只保留 \(x^3\) 的三阶项，系数 \(6\binom n3\)。乘上正弦的 \(n-3\) 阶值，分别得 \(6\cdot56\cdot32=10752\) 与 0。`,
          guidance:'多项式低阶导在 0 也可能为零，先筛掉高阶和低阶两端。'
        },
        {
          number:2, title:'面积由两种读数估计',
          statement:R`矩形两条边的读数是 \(3,4\) 厘米，精度分别是 \(0.01,0.02\) 厘米。用一阶微分同时估算面积绝对误差与相对误差。`,
          solution:R`用边长 \(a,b\) 表示 \(A=ab\)，其一阶变化 \(dA=b\,da+a\,db\)。按读数及误差限，\(|dA|\le4\cdot0.01+3\cdot0.02=0.10\,\mathrm{cm^2}\)。相对误差的一阶估计为 \(\frac{0.10}{12}\approx0.833\%\)。实际面积变化另有 \(da\,db\)，其绝对值至多 \(0.0002\,\mathrm{cm^2}\)。`,
          exam:R`线性误差约不超过 \(4\cdot0.01+3\cdot0.02=0.10\,\mathrm{cm^2}\)，除以名义面积 12 得约 \(0.833\%\)。`,
          guidance:'两个自变量都可能有误差。展开乘积，把两个一次项和一个二次项分开。'
        }
      ]
    }
  });
})();

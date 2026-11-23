(() => {
  const R = String.raw;
  Object.assign(window.REVIEW_TOPICS, {
    derivativeDefinition: {
      id:'derivativeDefinition',
      title:'差商与可导性',
      boundary:'华师大第六版 §5.1，印刷第 87–94 页（PDF 第 100–107 页）。专题题目为自编。',
      items:[
        {
          number:1, title:'参数改变振荡项的量级',
          statement:R`对 \(F_\alpha(0)=0\)、\(F_\alpha(x)=|x|^\alpha\sin(\frac1x)\)（\(x\ne0\)），判定 \(\alpha>0\) 时哪些值使 \(F_\alpha\) 在 0 可导。`,
          solution:R`差商为 \(\operatorname{sgn}(x)|x|^{\alpha-1}\sin(\frac1x)\)。\(\alpha>1\) 时绝对值受 \(|x|^{\alpha-1}\) 控制并趋于 0，故导数为 0。\(\alpha\le1\) 时，取正数 \(x_k=\frac1{2k\pi}\) 和 \(z_k=\frac1{2k\pi+\frac\pi2}\)；第一列差商为 0，第二列在 \(\alpha=1\) 时为 1，在 \(\alpha<1\) 时趋于 \(+\infty\)。故可导当且仅当 \(\alpha>1\)。`,
          exam:R`考察差商 \(\operatorname{sgn}(x)|x|^{\alpha-1}\sin(\frac1x)\)。若 \(\alpha>1\) 由夹逼得 0，否则沿正弦为 0、1 的两列正数得到不同的极限行为，无导数。`,
          guidance:'把振荡因子的上界与振幅分开。临界值处选两列点。'
        },
        {
          number:2, title:'两种尖点在不同位置出现',
          statement:R`设 \(F(x)=|x||x-1|\)。判断它在 0 和 1 是否可导，并计算这两点的左右导数。`,
          solution:R`在 0，差商为 \(\operatorname{sgn}(x)|x-1|\)，左右分别为 \(-1,1\)。在 1，令 \(h=x-1\)，差商为 \(\operatorname{sgn}(h)|1+h|\)，左右同样为 \(-1,1\)。两个点均不可导。`,
          exam:R`在两个点函数值都为 0，分母绝对值外的因子均趋于 1，故两点一侧导数均为 \(-1,1\)，不可导。`,
          guidance:'每个点只有一个因子消失。先把它与分母相除。'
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

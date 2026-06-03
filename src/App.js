import React from 'react'

const todaySteps = [
  { label: '晨读', value: '12 min' },
  { label: '默写', value: '8 句' },
  { label: '赏析', value: '3 则' },
]

const studyModes = [
  {
    title: '诵读跟练',
    text: '按句切分节奏，配合停顿提示，把声调和气息慢慢读稳。',
    meta: '适合 5-10 分钟',
  },
  {
    title: '逐句释义',
    text: '先看关键词，再看整句意思，最后回到原文感受语气。',
    meta: '适合课前预习',
  },
  {
    title: '默写回想',
    text: '隐藏原文，只留下首字和意象线索，练习更像真正记住。',
    meta: '适合睡前复习',
  },
]

const poems = [
  { title: '春夜喜雨', author: '杜甫', tag: '春雨 / 体察' },
  { title: '钱塘湖春行', author: '白居易', tag: '湖光 / 早春' },
  { title: '兰亭集序', author: '王羲之', tag: '文气 / 雅集' },
]

const h = React.createElement

function App() {
  return h(
    'main',
    { className: 'page-shell' },
    h('div', { className: 'alpine-sky', 'aria-hidden': 'true' }),
    h(
      'nav',
      { className: 'nav-bar', 'aria-label': '主导航' },
      h(
        'a',
        { className: 'brand', href: '#top', 'aria-label': '七诗也古诗文学习首页' },
        h('span', { className: 'brand-mark' }, '诗'),
        h('span', null, '七诗也'),
      ),
      h(
        'div',
        { className: 'nav-links' },
        h('a', { href: '#today' }, '今日'),
        h('a', { href: '#practice' }, '练习'),
        h('a', { href: '#library' }, '诗库'),
      ),
    ),
    h(
      'section',
      { className: 'hero', id: 'top' },
      h(
        'div',
        { className: 'hero-copy' },
        h('p', { className: 'eyebrow' }, '古诗文学习 / 春日计划'),
        h('h1', null, '在清新的春天里，把古诗文读进心里。'),
        h(
          'p',
          { className: 'hero-text' },
          '每天一篇原文，一段释义，一次默写。像瑞士小镇的清晨一样安静、明亮、有秩序。',
        ),
        h(
          'div',
          { className: 'hero-actions' },
          h('a', { className: 'button button-primary', href: '#today' }, '开始今日学习'),
          h('a', { className: 'button button-secondary', href: '#library' }, '浏览诗文库'),
        ),
      ),
      h(
        'aside',
        { className: 'study-card', id: 'today', 'aria-label': '今日学习卡片' },
        h('div', { className: 'card-label' }, '今日篇目'),
        h('h2', null, '好雨知时节，当春乃发生。'),
        h('p', null, '《春夜喜雨》杜甫'),
        h(
          'div',
          { className: 'verse-panel' },
          h('span', null, '随风潜入夜'),
          h('span', null, '润物细无声'),
        ),
        h(
          'div',
          { className: 'daily-steps' },
          todaySteps.map((item) =>
            h(
              'div',
              { className: 'daily-step', key: item.label },
              h('span', null, item.label),
              h('strong', null, item.value),
            ),
          ),
        ),
      ),
    ),
    h(
      'section',
      { className: 'spring-view', 'aria-label': '春日山景插画' },
      h('div', { className: 'sun' }),
      h('div', { className: 'mountain mountain-back' }),
      h('div', { className: 'mountain mountain-front' }),
      h('div', { className: 'meadow' }),
      h('div', { className: 'path' }),
    ),
    h(
      'section',
      { className: 'practice-grid', id: 'practice', 'aria-label': '学习练习方式' },
      h(
        'div',
        { className: 'section-heading' },
        h('p', { className: 'section-kicker' }, '学习节奏'),
        h('h2', null, '先读懂，再记住，最后能用自己的话说出来。'),
      ),
      studyModes.map((mode) =>
        h(
          'article',
          { className: 'mode-card', key: mode.title },
          h('span', null, mode.meta),
          h('h3', null, mode.title),
          h('p', null, mode.text),
        ),
      ),
    ),
    h(
      'section',
      { className: 'library-panel', id: 'library', 'aria-label': '诗文库推荐' },
      h(
        'div',
        null,
        h('p', { className: 'section-kicker' }, '诗文库'),
        h('h2', null, '春天主题推荐'),
      ),
      h(
        'div',
        { className: 'poem-list' },
        poems.map((poem) =>
          h(
            'article',
            { className: 'poem-row', key: poem.title },
            h('div', null, h('h3', null, poem.title), h('p', null, poem.author)),
            h('span', null, poem.tag),
          ),
        ),
      ),
    ),
  )
}

export default App



const Config = {
  Assets: {
    JaggerLogo: '/src/assets/jagger_logo_128.png',
    SoundOn: '/src/assets/sound.png',
    SoundOff: '/src/assets/nosound.png',
  },

  Select: {
    Evolution: {
      Host: 'evo-games',
      PageTitle: 'div[class^=="table-info"] > span[data-role="table-name"]',
      Bankroll: 'span[class^="amount"] > span[data-role="balance-label-value"]',
      Bet: 'span[class^="amount"] > span[data-role="total-bet-label-value"]', 
    },
    PragmaticPlay: {
      Host: 'pragmaticplaylive',
      PageTitle: '#logo-limits > div:nth-child(1)',
      Bankroll: '#game-container app-classic-rla-desktop app-footer div.footer-balance-total > span',
      Bet: '#game-container app-classic-rla-desktop app-footer div.footer-balance-bets > span',
    },
  },

  CSS: {
    IDRootElement: 'jaxxerroot',
  },
}

export default Config
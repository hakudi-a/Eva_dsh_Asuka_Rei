window.__ModuleLoader__.load({
  id: 'dsh-theme-asuka',
  factory: () => {
    const graphite = '#19191D'
    const sidebar = '#202024'
    const panel = '#26252A'
    const raised = '#2D2B31'
    const overlay = '#363239'
    const ivory = '#F0E8E2'
    const muted = '#C6B9B7'
    const subdued = '#AE9EA2'
    const red = '#F18185'
    const redFill = '#B42943'
    const redHover = '#C0324C'
    const redTint = '#482931'
    const orange = '#F5A864'
    const green = '#A6C879'
    const greenFill = '#A8CB6B'
    const greenHover = '#BFDB83'
    const blue = '#315A83'
    const blueFill = '#3A6390'
    const blueHover = '#2D527D'
    const blueTint = '#DDE9F6'

    const asuka = {
      '--dsw-alias-bg-base': graphite,
      '--dsw-alias-bg-layer-1': panel,
      '--dsw-alias-bg-layer-2': raised,
      '--dsw-alias-bg-layer-3': overlay,
      '--dsw-alias-bg-overlay': overlay,
      '--dsw-alias-bg-module-platform': raised,
      '--dsw-alias-bg-multi-select': redTint,
      '--dsw-alias-card-fill': panel,
      '--dsw-alias-card-fill-hover': raised,
      '--dsw-alias-settings-card-fill': panel,
      '--dsw-alias-settings-card-stroke': '#463C43',
      '--dsw-specific-sidebar-fill': sidebar,
      '--dsw-specific-sidebar-nav-item-active': redTint,
      '--dsw-specific-sidebar-nav-item-active-accent': redTint,
      '--dsw-specific-sidebar-wash-top': '#B2414F1A',
      '--dsw-specific-sidebar-wash-top-clear': '#B2414F00',
      '--dsw-specific-sidebar-wash-bottom': '#E18B5010',
      '--dsw-specific-sidebar-wash-bottom-clear': '#E18B5000',
      '--dsw-specific-input-major': panel,
      '--dsw-specific-selector': raised,
      '--dsw-menu-surface-fill': '#302A30F2',
      '--dsw-alias-menu-icon': muted,
      '--dsw-alias-menu-group-header-fill': panel,
      '--dsw-alias-label-primary': ivory,
      '--dsw-alias-label-primary-bluish': ivory,
      '--dsw-alias-label-secondary': muted,
      '--dsw-alias-label-tertiary': subdued,
      '--dsw-alias-label-caption': '#A39397',
      '--dsw-alias-label-deep-diving': orange,
      '--dsw-alias-label-deep-diving-shimmer': '#F5A86480',
      '--dsw-alias-border-l1': '#3B343B',
      '--dsw-alias-border-l2': '#463C43',
      '--dsw-alias-border-l3': '#594951',
      '--dsw-alias-border-l4': '#715963',
      '--dsw-alias-border-selected': red,
      '--dsw-alias-appearance-selected-fill': redTint,
      '--dsw-alias-appearance-selected-border': red,
      '--dsw-focus-ring-color': red,
      '--dsw-alias-brand-primary': red,
      '--dsw-alias-brand-primary-invert': red,
      '--dsw-alias-brand-primary-new-colorprimary-new-color': red,
      '--dsw-alias-brand-text': red,
      '--dsw-alias-link': red,
      '--dsw-alias-button-primary-fill': redFill,
      '--dsw-alias-button-primary-hover': redHover,
      '--dsw-alias-button-primary-dimmed': '#513238',
      '--dsw-alias-button-info-fill': greenFill,
      '--dsw-alias-button-info-hover': greenHover,
      '--dsw-alias-button-ghost-active-border': '#92505C',
      '--dsw-alias-button-ghost-active-fill': redTint,
      '--dsw-alias-button-ghost-active-hover': '#503139',
      '--dsw-alias-interactive-bg-hover-accent': redTint,
      '--dsw-specific-bubble': '#37272E',
      '--dsw-specific-bubble-highlight': '#59343F',
      '--dsw-alias-markdown-code-block': '#212025',
      '--dsw-alias-markdown-code-block-banner': panel,
      '--dsw-alias-markdown-inline-code': raised,
      '--dsw-alias-markdown-citation': redTint,
      '--dsw-alias-markdown-tag': raised,
      '--dsw-alias-state-business-primary': red,
      '--dsw-alias-state-business-tertiary': redTint,
      '--dsw-alias-state-error-primary': '#FF7377',
      '--dsw-alias-state-error-secondary': '#FF9193',
      '--dsw-alias-state-warn-primary': orange,
      '--dsw-alias-state-warn-secondary': '#FFC18C',
      '--dsw-alias-state-warn-label': orange,
      '--dsw-alias-state-warn-tertiary': '#423025',
      '--dsw-alias-state-done-primary': green,
      '--dsw-alias-state-success-primary': green,
      '--dsw-alias-state-success-secondary': '#C0D998',
      '--dsw-alias-state-success-tertiary': '#2D3928',
      '--dsw-alias-trajectory-accent': orange,
      '--dsw-alias-toast-action': red,
      '--dsh-eva-new-session-text': '#FFF1ED',
      '--dsh-eva-new-session-border': '#F18185',
      '--dsh-eva-send-icon': '#17230E',
    }

    const rei = {
      '--dsw-alias-bg-base': '#F7F9FC',
      '--dsw-alias-bg-layer-1': '#FFFFFF',
      '--dsw-alias-bg-layer-2': '#EFF4FA',
      '--dsw-alias-bg-layer-3': '#E4EDF7',
      '--dsw-alias-bg-overlay': '#EBF2FA',
      '--dsw-alias-bg-module-platform': '#E8F0F9',
      '--dsw-alias-bg-multi-select': blueTint,
      '--dsw-alias-card-fill': '#F1F5FA',
      '--dsw-alias-card-fill-hover': '#E5EDF7',
      '--dsw-alias-settings-card-fill': '#F1F5FA',
      '--dsw-alias-settings-card-stroke': '#C0D0E0',
      '--dsw-specific-sidebar-fill': '#E8EFF8',
      '--dsw-specific-sidebar-nav-item-active': '#D4E4F5',
      '--dsw-specific-sidebar-nav-item-active-accent': '#D4E4F5',
      '--dsw-specific-sidebar-wash-top': '#8EAED84D',
      '--dsw-specific-sidebar-wash-top-clear': '#8EAED800',
      '--dsw-specific-sidebar-wash-bottom': '#B98EA118',
      '--dsw-specific-sidebar-wash-bottom-clear': '#B98EA100',
      '--dsw-specific-input-major': '#F7FAFE',
      '--dsw-specific-selector': '#E5EDF7',
      '--dsw-menu-surface-fill': '#F4F8FDF5',
      '--dsw-alias-menu-icon': '#405872',
      '--dsw-alias-menu-group-header-fill': '#E8F0F9',
      '--dsw-alias-label-primary': '#243248',
      '--dsw-alias-label-primary-bluish': '#243248',
      '--dsw-alias-label-secondary': '#435970',
      '--dsw-alias-label-tertiary': '#51657E',
      '--dsw-alias-label-caption': '#576C84',
      '--dsw-alias-label-deep-diving': '#8B415A',
      '--dsw-alias-label-deep-diving-shimmer': '#8B415A70',
      '--dsw-alias-border-l1': '#D5DFEB',
      '--dsw-alias-border-l2': '#C6D3E3',
      '--dsw-alias-border-l3': '#B3C4D8',
      '--dsw-alias-border-l4': '#92A9C2',
      '--dsw-alias-border-selected': '#597FA9',
      '--dsw-alias-appearance-selected-fill': blueTint,
      '--dsw-alias-appearance-selected-border': blue,
      '--dsw-focus-ring-color': blue,
      '--dsw-alias-brand-primary': blue,
      '--dsw-alias-brand-primary-invert': blue,
      '--dsw-alias-brand-primary-new-colorprimary-new-color': blue,
      '--dsw-alias-brand-text': blue,
      '--dsw-alias-link': blue,
      '--dsw-alias-button-primary-fill': blueFill,
      '--dsw-alias-button-primary-hover': blueHover,
      '--dsw-alias-button-primary-dimmed': '#CAD9E9',
      '--dsw-alias-button-info-fill': blueFill,
      '--dsw-alias-button-info-hover': blueHover,
      '--dsw-alias-button-ghost-active-border': '#8CABC9',
      '--dsw-alias-button-ghost-active-fill': blueTint,
      '--dsw-alias-button-ghost-active-hover': '#D2E3F5',
      '--dsw-alias-interactive-bg-hover-accent': blueTint,
      '--dsw-specific-bubble': '#E2EDF9',
      '--dsw-specific-bubble-highlight': '#C4DAF2',
      '--dsw-alias-markdown-code-block': '#EFF4FA',
      '--dsw-alias-markdown-code-block-banner': '#E2EBF6',
      '--dsw-alias-markdown-inline-code': '#E9EFF7',
      '--dsw-alias-markdown-citation': blueTint,
      '--dsw-alias-markdown-tag': '#E9EFF7',
      '--dsw-alias-state-business-primary': blue,
      '--dsw-alias-state-business-tertiary': blueTint,
      '--dsw-alias-state-error-primary': '#8B415A',
      '--dsw-alias-state-error-secondary': '#9D4B64',
      '--dsw-alias-state-warn-primary': '#8D581F',
      '--dsw-alias-state-warn-secondary': '#865727',
      '--dsw-alias-state-warn-label': '#7B4818',
      '--dsw-alias-state-warn-tertiary': '#FAECDC',
      '--dsw-alias-state-done-primary': '#386C65',
      '--dsw-alias-state-success-primary': '#386C65',
      '--dsw-alias-state-success-secondary': '#477469',
      '--dsw-alias-state-success-tertiary': '#DDEEEA',
      '--dsw-alias-trajectory-accent': '#8B415A',
      '--dsw-alias-toast-action': '#C9DEF7',
      '--dsh-eva-new-session-text': '#FFFFFF',
      '--dsh-eva-new-session-border': '#3A6390',
      '--dsh-eva-send-icon': '#FFFFFF',
    }

    const tokens = Object.fromEntries(
      Object.entries(asuka).map(([name, dark]) => [name, { light: rei[name], dark }]),
    )

    // DSH 0.3 uses CSS modules. Scope decoration to the main conversation.
    const styles = `
      body div[data-phase][class$="_root"]:has([data-composer-seat]) {
        --dsh-eva-art-wash: color-mix(
          in srgb, var(--dsw-alias-bg-base) var(--dsh-eva-portrait-cover), transparent
        );
        background-image:
          linear-gradient(var(--dsh-eva-art-wash), var(--dsh-eva-art-wash)),
          var(--dsh-eva-portrait);
        background-position: center, right 12px bottom 10px;
        background-size: 100% 100%, auto min(37%, 340px);
        background-repeat: no-repeat;
      }

      body div:is([data-phase="blank"], [data-phase="hero"])[class$="_root"]:has([data-composer-seat]) {
        --dsh-eva-figure-space: min(24%, 244px);
        --dsh-eva-art-wash: color-mix(
          in srgb, var(--dsw-alias-bg-base) var(--dsh-eva-figure-cover), transparent
        );
        background-image:
          linear-gradient(var(--dsh-eva-art-wash), var(--dsh-eva-art-wash)),
          var(--dsh-eva-figure);
        background-position: center, left bottom;
        background-size: 100% 100%, auto min(85%, 760px, 56vw);
      }

      body div:is([data-phase="blank"], [data-phase="hero"])[class$="_root"] [class$="_composerHero"] {
        margin-inline-start: var(--dsh-eva-figure-space, 0px);
        max-inline-size: calc(100% - var(--dsh-eva-figure-space, 0px) - 16px);
      }

      body:not([data-ds-dark-theme]) {
        --dsh-eva-portrait: url("/plugins/dsh-theme-asuka/assets/rei-linework-78183ab7.png");
        --dsh-eva-figure: url("/plugins/dsh-theme-asuka/assets/rei-full-figure-61e2890d.png");
        --dsh-eva-portrait-cover: 89%;
        --dsh-eva-figure-cover: 72%;
      }

      body[data-ds-dark-theme] {
        --dsh-eva-portrait: url("/plugins/dsh-theme-asuka/assets/asuka-linework-a4b42298.png");
        --dsh-eva-figure: url("/plugins/dsh-theme-asuka/assets/asuka-full-figure-c68af75b.png");
        --dsh-eva-portrait-cover: 64%;
        --dsh-eva-figure-cover: 22%;
      }

      body button[class$="_newSession"][type="button"][aria-label] {
        background: var(--dsw-alias-button-primary-fill);
        border-color: var(--dsh-eva-new-session-border);
        color: var(--dsh-eva-new-session-text);
      }

      @media (hover: hover) {
        body button[class$="_newSession"][type="button"][aria-label]:hover {
          background: var(--dsw-alias-button-primary-hover);
        }
      }

      body [data-composer-seat] button[class$="_primary"] {
        color: var(--dsh-eva-send-icon);
      }

      body[data-ds-dark-theme] [data-composer-seat] button[class$="_primary"]:disabled:not([data-sending]) {
        opacity: 0.68;
      }
    `

    return {
      name: 'dsh-theme-asuka',
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(
          () => ctx.theme.overrideTokens('dsh-theme-asuka', tokens),
          'Asuka Shikinami and Rei Ayanami palettes',
        )
        ctx.effect(() => {
          const stylesheet = document.createElement('style')
          stylesheet.textContent = styles
          document.head.append(stylesheet)
          return () => stylesheet.remove()
        }, 'Evangelion chat artwork and buttons')
      },
    }
  },
})

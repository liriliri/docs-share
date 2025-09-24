import * as fs from 'fs'
import * as path from 'path'
import { HeadConfig } from 'vitepress'

export const icon = (name: string) => {
  return fs.readFileSync(path.resolve(__dirname, `${name}.svg`), 'utf8')
}

export const kofi = {
  icon: {
    svg: icon('kofi'),
  },
  link: 'https://ko-fi.com/surunzi',
}

export const wechatpay = {
  icon: {
    svg: icon('wechatpay'),
  },
  link: 'https://surunzi.com/wechatpay.html',
}

export const logo = {
  src: '/logo.png',
  width: 48,
  height: 48,
}

export const shareAlias = {
  find: '@share',
  replacement: path.resolve(__dirname),
}

export const googleAnalytics = function (id: string): HeadConfig[] {
  return [
    [
      'script',
      {
        async: '',
        src: `https://www.googletagmanager.com/gtag/js?id=${id}`,
      },
    ],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${id}');`,
    ],
  ]
}

import React, { useState, useEffect } from 'react';
import { CreditRegistrationModal, CreditStatus, creditRequest } from './CreditAccess.jsx';
import { ESC_PROFILES, ESC_AREAS } from './esc-rules.js';
import { 
  Calculator, ShieldCheck, Zap, Clock, CheckCircle2, ArrowRight, 
  Menu, X, ChevronRight, Lock, Smartphone, MessageCircle, 
  Star, Users, CreditCard, Info, FileText, ShieldAlert, HelpCircle,
  Building2, UserCheck, Briefcase, Wallet, Share2, Globe, Layout
} from 'lucide-react';

const LOGO_HUBCRED = 'data:image/png;base64,' + [
  'iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAYAAACLz2ctAAA7I0lEQVR4nO29e5AkyX3f9/llVff0PHdm37t3e4fF3h0OOOJF4AgD',
  'BwIgJVAy7KBCpkIOEpQtORSyQhE0ww9FMPSHHFTIISGCshwWLcEyCYEhyqRJUaQp0qRokQeSoiSINEDicM+9u727vd273dmd3Xn3',
  'oyp//iMzq7Kqu2d6pntmZ4/4bfROV3VVZmXWt76/R/4ySwDlwMVAMocki5AcAzMLMgWSAIJquISdLkV2+E0Hny7187T+44i/DTpm',
  '0LUN+X1g0YPq36mNo1zHoGvauRzRHmgG2kbzTbB3IV9DtHMYwEA4MACKA1t6BpIlMDNA4mu0NVzsBMA93JSRbvQuZezp+GFl7Fb0',
  'uHXE9QwC/17Ll+ijoF2wa5AtQ3YbtD3mte5c82QBKKkDXXoOkgXHcqplNQNrPIxn7Vuys0SgFSlviXYcCLPrkN89kFonc/clgfQ8',
  'NB72bGf9J65m0JN5VME3THW/k0XKPwrlPTOAhfwWdF+DfHWiNY7fu+lJaF5yKldtVORuRR+gBbBv2Yv9904E6U7q2wAZZG9D9wrY',
  '8VXzeAiQKZh61KlbwDHeXoo7agAczXAffuxRast+ZYQ+kATsNnQuOzCOWdv+ei05AVPvgWTWsx57KGonD/Reym6dvxP44t/3WGdF',
  '5R0FGeVB9BfduwbdV0B7+65p761uvguaj/gNu+9i7l8G3AtT7lLfwGjAvZadwkq13yRxNmH7WbCb+6ppD602MPUYNC7400a19e4H',
  'mURoJJb7WRvsERZinD3YfhbyOwdVk4GpJ6BxDsjYNfh6X8m9At87SQQ0h/Y3nbc8+lmj9JaB1vu8s5GPftp9I5ME4Lj9Uves76e+',
  '9iDsfBOy0UBoRip06r0R+OD+6ZBR5Si35yhfW13U2YRTT7jRrxFkdwA23w2N85TOxk4iIxxzlCW2awdtM2D7oK7hsIB3AOaHpDD1',
  'Pj8gsbPsDMDGeWhexDHfXjplP406CsCtP0DR+OjI7d9vO+5V+ycx/j2gTDPtQCjJjkcOB6BZcHG+PT2J4zy991LVyI6bB1+3RN/v',
  'hdQTGSahySwki9C4tONRgwEoCUw9DqTcXzbIbjKI3aR/147nweGryXslEwBh84JLThkigwHYfJcb1y2cjvtZ6kDb4ekeG1f7Oblu',
  'c95rOYBrmLrkhm0HSD8AzbzLaCkyWfYrwuTo/ChIvQ2TbNdRAF4sk2R4BZlxzuwA6Qfg1LtxqhfGS2zcqxw1oO7V+91tnHiv9b2T',
  'xLoBjAGhmSoA0+OQnGTy8b6dUtkPGni7hVUGHa+174POGVbOOxlI44jx5Cb1vZE0Hva7xvFkx4mbHdTNGyW+N065f9xBN0ofWDCL',
  'LosqkhKAyQIkx5mM4zHqjdE9HHsQcthBZjh6psYkZNQ2CTQeqhxbAjA9x0gjc+84OcwHoB4GOmg5agxtIT3mIyxOHOIk9bbfuJ7v',
  't2S43EvWO0qMm/ihXScOgMkimBbfAuBByTAAHJbzdZREnaknTSAAMD3F0XpKxpWdOr9udx70jRolgWMScq/t6VFFQVre3wCDJCDH',
  'KOd1vFNkLx75IFCOcjMndaPvxcN/D8Eq4mZSAilmBpIWbj7CO4UFd1J5+w0v7Td1fli/TjLGGmftjHL8KPsOEAtqwSwg0sBg5nFL',
  'ZrxTwHdQMmjMdtQ+O6hwTz2LZafjBrDdPSNBBTOFmllSkgXur7TvCYmqa7LV8vtOEucyGOM++8ql228/73CeqmuHxf0ddnx8uUNJ',
  'T9xIbAIHqxENmDlSMbN/fKBnFXo55BamDLI4C0uzMNeCNCmBGKZHSgRM9f9tddDr67C+BVPp4HoGyji9PARMXSBXaMH0CcPMqWmm',
  'T7QwTQDr7P3icAFVRMTv86SjgogWNeSZcvvyBls3Mg/CSckArZEcI8W0agQ4Kq3fR5JZ6OZwfAb5jovwXY8jH30ILp5CFltoM8VN',
  'qLHuhhaMolV2UdAsQ167Bf/L/4v+ynPQOOiLr7GsVehYzKzhzHfOc/F7jvPAx49x8tIc08ebSEtQcdMn3L+yFHBhD1OUKP67syEV',
  'yMm5e2Wbn/sz3+TO5Q1IJ4mBalliZkiVlOETou9Xx8Rfd26hmyGPnEZ+4GPw559EHj+Ne7S98ZNZJLdg1bFE/DCKYw0kUIlCowHv',
  'OQ//4Aeh88/gN56B5kSpYnB7VKCd0zze4LH/8iwf+EvnOPntsySJ+NYacg0PDGhtDk89G7L8SMGKjvyV4xdnOf6+Ke48t+o0w0Qw',
  'MMCJM03SMvngnSIeWNtd5Owi8t/8SeS/+iRy8hiQQZ6D7aEEVivZTvy2WkWsuoUzbWwrRse3Gsj3fxj919844PYIZG4q7GPff5qP',
  '/chFTj0x49jKKr08kIR7gArOqyiyUumGZ6nyUZDghIrQ7Skb13qQlFy5f4lVb5XQlJR09wqOEgvu5n16cHQz5Hs/RPKFP488eg7o',
  'oXnX23gxsILhbiMwgvjfJbBJDFL1250MTi1Bq+nsyrGjCPW2+e2OMn2mwae/8Cjv/YEzzvTLtTjC2Xaglfq1uN/x7S7BJ/0g9Ecl',
  'xrB6bZM7r657AE5KBpGcYQQr+qiBL/5eu7bMghHM3/4+zP/wp5DEILbrAOPZKwZT5RPAGLGeehBKHwjVecG5Re0BBvC3c45/cI7P',
  'ffkJTr5/jp61pZ8U9YKK47+K/RD8KL8xCHDVjztfgDuXO3RXLKSTAODOEZYBAIyfwHHAdxihnaj8zCKtJvLjP0Dy+acwZNg8R/Gg',
  'qwOs9tFBILTqTMAKW/rvqaJXbkInh8a4NmD94RJoKyc+Msd/8vPvZ+mhGbq5xXo1G59R/auVfRIVGZyNALYqC7rtUPrbz2xBzwxE',
  'x/5keCB+hyompVImJTUVE0uu0ExIvvQXMX/2SdBuMbKokd2mdgAIc1tRu/1AxLFcxRa0qDXw6p0DyN9Q6CoLj83wuZ99P3MPtdjO',
  '3Vo8tmi7FFBT3zcV6NW6Rwp+C0wo/SBUp58two1nVp1heAjarwbA3WysIygeOObv/eeYP/skol2cVtTC5ivBFzMe1eBtPexSgG2w',
  'upaeRV+8jitgJwbcoybIIZ1VPv2PH2H+4jS93PplAarsFr4XezXeW62/BF4/+CpuhoDtZqw8tw7mUAF4OJVNTqKbut1D/rvvIfnL',
  'nwHteeYr1W4FeHkNZIUDEgOMfhDWPwK6to2+dsuHKSbYnq7l/T96kbNPLVaYzw4AYLFdIb7qEWWQJvKEASPuNxeB82A0wtqNNmuv',
  'tydk/w2T8hpTPPWOZOTfM6lfj9/uZPDkRczf/F6E3AGuAJ91YMzdiEAAn9aZLgbmAPUbVC455e8AN9fh5oa7kyNf+y5M2FWWnlzg',
  '2/7aA/TUVoDnLslDrCgq9nGr969+VSEqGFhQVTGRag7XePeVbXp3c9+uSZtR9JU5MTPTyU4DjfuV+oPhu1EtTKWYL/w5zPwM2K7X',
  'uIH5QHMXz+tTsyHsUmFHW2U8pcaU5bmaGLi+Cuvbk31GNefb/voDpLMJvVyxaGFiqodYYLzBPVzurUbdSkAGtWsJoyIS/abcenYL',
  'OsD0BNs14PqCpJX9Y3fmQTwxlaGJsp52D/n8U5hPvw/RbulsBLVbZ7w60/V9aqAsABjt898lNeiVG9DtujjgSLI7+y1+ZJ7zn1uk',
  'bXPUq171vqlGJWjlW/9DXx+AC3ZfsActUsz+iUEKcOuZde+AHI5UGfDImoK1i1KFmSbmhz7j7BivGvtjfHZ38OV1GzCy/WJGjO3D',
  '3MLlZZBJ2Unu+i78wCmklZJ59gswsAX/DTKUNNrqjxSUQebS440n3prgkIgh71nuPL91qHPTJqyCD0k6GXzuA/CRi2C73uGNGC8G',
  'lQ+zDARaPgCEdfCpP85vqwLbPXj97gj234hiITlmOPfZ42TkztxEakHnfgDi95RD+QoSInqlveeyYMptS2n/hVMTY2jf7LD52hYk',
  'h8dCJQArdR5GEHk/EqmZz38MEYNGnm0BvoLtbI35atu5Vo/tY0H6wi+IIBsd7Nt39gjAHezjTFl4YpaZSy26frQjMKB6OCl4J6vu',
  'eMTlCSGzPbbrQBANnm+4u65c69WyEWHj9R7d212f63gQGOjvrx1GQo6aLvadkedwfgH51COgvdLuy6sA09y6hIK8Bq48Yrw+tRwB',
  'NGbCCOSSJvD2KtwdxQMecP2DJFfmPzpP3hDyLAKf1pyP4OFH28PqkMg8CHE/o6YIwVhs4YAEtbzy/Ba01Tsgh0FAej+o4FpH9BR5',
  '8lE4s4TmvQhItvirntmKEYy6qs3rzFhTybbmERfhGCBR9OptaHcnMAQX2qfMfGiWLhm5d3Fj/JdHBnUbGJEaT5R2o/jkU3BRQAOo',
  'OPcjnFbmzwgZcOebaz7GcxjirnQfALzH6lkVPvGocwBi8GV11Wpr4LSRyt0FgH3ODKVHnAi8etPtn4gItAzTl1r0sOTWwUO1DMHg',
  '7UHXfAfYovYYkLViAwgNWoZdxGJVMCJe/YIIWM1YfWFjgP036dBa9ampAXAU9N8L8EWdkAJPnHaB5wpwrGe9CHxZAF7Jjjt7xBED',
  '1kMyAYQdhddvM7FJXBbSxZTkfEovt77K0rGoKFyvi+MwDMSkVfCf/198zE+d2tUAwsJU9CMg0Fntsvlq54AdEK39DQA8auZen/gL',
  'tooszCHvPgF55gHmAKeB9SoOiK2CcCj4qIHTRvs1ckUVtjP0rbuTu1G5kJxtoieglyk2p1DDces1+qLO7UdDvE7iIAsgPvcvgE6o',
  'eL4W91s4JhFh660uveVshxDMwWi+tATfkUehA8eZReTUvJvjkTtnowRZpF4LQFo0KwEoBcDoZ7+geishG8q/IuitDbi9HjFglXV2',
  'l9rxeUbz4Vl0Ruh2SgascJ/64zXiPrUF8wn463Hp9WgIPCtihAQ3FhzUcDjHiM85wLD1che73vNzXIa1ZfIgvA+ckGhQKcvh4QW0',
  '1US6vXLEI1azFRDaYs6HBjAWw3ODVC+DveEAyCSFt+/CZhtMmFcSS317BFBaZepSE2sg9ypYNXi+FT3s1WaVGuPjDAYxpowDCogV',
  'rBgSEYw4dnVQVXe894jvPrvm09p2i0JPFoRpvyd1FMU32lr0iXNIglO5WY398uCMVAGodTuwHgscpJIHqGy1mRsDzgvqiGTUmxJu',
  'oP8YQ+OxGbp5hs21GM8OuX+OAYeVLaiU9qKIdY6HN+5EBBHvePhtU+yD3FgfmM7ZfHFrh5GdmLUnAb6ynPuAAaFotDHwbQ+6VPks',
  'd2Crgy+AzQNTI2dEBoVgim0GOCU1JkTg2goD4h+RyC6/145tCvJwQta12Fw9A9oK5uo+bgk4X4aEeKEDlwNe/aMkYjBiEAneMUgi',
  'ZNuW9kvtIWmNOuT7ZOQ+AGCkf2ankUunkHbmwFb3ciPWI6jdTP20ywiodVuxsAHZMU4oFvStO1AkocY3RGrfRwChFWTWYk6n5F1L',
  'lqsLw9QYrxiGG6DhJQIgnt3wY7veLPSMp6i4Z1hEEONI3Aj0VjK61zpgYivxcKTMhjmyathfmAVOTyNngwNia2wXs5b3int+zu8O',
  'Dkp1nJj+0E4WACHo+iYsb0AyyP7bT5ss5lSKHjd0uhablSrYSWThVU0/ihgKWvpDEeAIk9PFIMYNtVlRjFrEOKfEYDBGaV/tkK/k',
  'kxvb3oMc0TDMAGbJc+ShEzA/45yRmO2yyF6L9kmFISOQZrXtaPgO60IYxXGRB8zyOrq+HSVrliOr/U/xsE4Nx7lrTS5MY1tgOy6B',
  'Nox2qJsPOrgvwvd6dSKICSzo6jECooIKWLFOBati1GCwGAxbz2+4BIvWfkZ2xgtUp0cPfINEXNzv0VPQTGG7XQVfzGiZOrD2SjUs',
  'mR3AftrPikWYZoCTYgRZ2UK7PW8rxUlNew3BBLMiQc4bepqjuQdgyOoOsb7C4HOnFXafUoaCRIrJHUbDQQ6IVqx/TIx3QhRRg5A7',
  'FrSGzvM9yjTrvQJiL+f0H3cEbcD6k+Rvsgg8etKzn4WerXnBHki9vNwXlt2ogM5W2S0CpVRUcM0BSQz61i0H2CQwxV6BV9uninko',
  'IcszNPNZ3EoNfNG53ubTYhANijwrdc6G9cdIACWCWCkdDzEuMwbBqiLtjO7lzTHV737YzwE+PagI90RFFRopXDqLtjPHblneD8Cs',
  '9on311VvXgdgjfEqOYLqQi8313yoYi83a1jfCiSgDwhZZtGuLVhI8UOKhKr8/OQ4jTkQTxiRsbgMmMgLLsfogmp2DGhU3biICLqW',
  '0Xs1zIIb17bdTULZfWGYo6SH42vR8s98Ezm3gHazkgVjoGW2ur8Xgy0O2QxTxXW1GwE12IS3NwtAjN1nCjRz9Lgh38rQDE+KHvC+',
  'eFUlrKkhOaXaDffS+rCzuDhgGA0R44N9Li7jWNAI1qgDYW4RY8jfzrBvywQcq7023skAFTyBzp2YhAC0wpklOO48YM0s0qs7InmN',
  'AfOqfdhnLzqgqbXO7hsEwuBRA2x10bXtSFWN0k873FCryKKgJxJs16I9p+od82mx3IZalzYaTDQpQi1O1RpxIx9F/A9BjAETHA9Q',
  'E8CHU8u5cfZfkpC91oW7BpKsaleO3MbxZMjE9KMk4uyzh044NbzVgcwlmkqvxoS9ASCsB6nrTsswpyMK3YgIurLunJ/K/YhVyqD9',
  'dQk31CFDlxrkTYXNvFi/Rvx0yWaS0EyaTLemmG40aSUNZptTtBoNWmlKy6RMJSmtJCEV8UNt6rWy09UWS2YtOUqOpW0zOpqzkXfZ',
  'tjlbac7q2m3WLk6xta501hVtK+R+ZazEOK0cnP2dmrbXe+rlCDohA8Ra9NJxN5wegUuDk5Hl3inJq85J3UEZMGxXxAkHZsV4VSwC',
  'y3ch6w1ZL6/OFDW7OqjwHFeGCIiheXGOhbk5ZqTJsZl55pszLLVmmZ2aZipt0EoaTKUNUuNGLZyStKFADOr8DLUUyQdhH/jvUWIC',
  'brxYvWeMQu8HM3p/rkv7TpftGxk3X1nh+jeXufVMj+XLHdau3kW3c0hTaBjftAkRlewrH/AeSGKQS6fRbu5YrhfifHXg+b95YMKI',
  '6bIYhDED9scDy6wYf5wBbgcHZNB6ijXAWXxd3ltoGVpnWyy8e4nF9y1y4okTLL7nOPPvmWfq9BSpJDQl8QBxwCnmNwOZdcDKKjVK',
  'sdppOdM3WmpDXfDZXW0JQCEvgSlgGoZGo0Frvsnxh5TzT87xYR7GomxuZiw/t8Lrv32LK7+5xrWv3aG7lbN/OqzhS48sA9bYY2YK',
  'zi/CdvCAg7r1gOtFAIzVr/UgiOxBzQNreuekkqBANQwT2NAIrPUoO3AAw2UKmYOIOTbF7MVjLH7oJMc/eoalD57k2KVjTJ+cJjGG',
  'oCAFF3dUhZ5qBYAlYEqwlftivvNsVrk2W4QKVXC5gAYaOJCnnku7vQ699R7rKxts3mnTubXN+vIW7eWMjeUNtu92yNpN8k3FZpA0',
  'U9iKXmbpwz/j6OUjCMBaY6xFjh+DU/PQzcr1nrO8tPl6OXRjx6MWggmgzZ3Dof4vRYDaB+DqSQrF3BCBzaxcGV/V7fOZNzLfYPY9',
  'ixx/8iynPvEgix85xczFedKZ1I/vO7hYq2ieV6ASWCxMFo+sxMontjbLxYXCrI6IW/zUtwSXB2jJyba7tG+3Wbu6ysord1i90mHl',
  'pWXuXl1l606b9t02vY5BO0DehCxx5oIaEL9+tojLFayQ3/ga8wgCMBZxLHV2AWamYbtbMl4WMV8v9+PDfjswWgjF9CIwhhStSnKq',
  '/1sMvcWq2KIbbXRz0wNcIFEaZ5ssfOQ8J777AkufPMfCY0u0ZpqlCrUuu6UElBTfYxtNo/3OsisZr7qqVVkOFDFmjBFSP+nIANub',
  '22y8vcbaK3e5+fU3ufnNm6y+0WH9rS3aN+/Alj9xPodTx+BGAnYWSN3IDAZNgm6sQ59yu8DeePbgEQegB8LDS84OjEc6Auh60aee',
  'H9ir2YIFC9qS5WJVGzsk3nGwOfD2Gmxv0HrkGMc/dZFTf/oi8x89QfP8rM82dpkyWZYXC34LIBovheZDJRqt1RctDh5C0OFcSx14',
  'uFw+A4lPJcjJaC9vsvLyLVa+sczyH1znxjevs7Gc0Vvvwsama3vaghmDPDSNfOQs8qEZ5OMn4Os52Q+97F434RNdQ0zR4SoG2wCg',
  'TcAXOWQA7mYv1H9TMCk8cg46Pa+C8wh8Dojazb1DkpeORsgX7EV2XiVxwVYBZ0sgajd3Iy5Nw8yDLU58+lGW/u6Hmf3wSaYXWpiw',
  'blWmxepVxWKPSjnfgpixpLZAePglnI+HVXUhITGQSuJT6nO6y5usPHeDm1+9yo3ff4uVF2+zdWMVugKauxNUEVE4t4A8PoN8+zF4',
  '8jjy2DFkKXV1t1KyX7yJCw7qaLelT+OOj8BDBGDUrfUnrHJMzbhvJnB+yWVrdHPoZe5vsAO7uYsH9mIAhu+l5yu5A0zV8ShVrvYy',
  'tJ0jBqbPT7PwwdMc+/hpjj22QHMqcea7WvLcxdUcmKTGVp7pIqBBqX4N8f4SuKU74VjOGPFqWOlsbLN++S1WvvoWb//Oq6w8u8zW',
  'jQ33QIpAahBSEOumCZyfQ55oIR+bhydPYh6acfOXrYAm0AFNDeSCvrgaTa4adC/Cfun7Opl44D2dmL5bC7wbNwMcm/Igy9y6MMHj',
  'jQEZWK8ejA6jGX3jwN4r9uemx1NmP77E8afOsvjEIq2ZBviRCJs7J6JwEqLJ26XaDE5EvBJVn29aDKSUToRTzcYYDAkZlvZba6z8',
  'wTVuPf0at752g/VXbqJbfsmMBMdurabrBwVONxzLfXIJ84FF5MyUA10GZIKQuKCyiPub+t/e6hHyBke+PxMBXlnQIQJQB37d8fg8',
  'R06fQeanHQN2vNrt5k4d9zLn/fay0tOtJynEY8Se8dSXYZqGmcdnWfjkWRaePE7reNOpQYUstxUGg3iINlhx4feSuyseKVUAuglA',
  '5Xfj12Dp5j3aL6+w8rtXufmbL3P3j96me6vjA9/Grfbf8i6oDyfJYoJ8cAk+dQL50Dycdq8bEytoLogmYNy5GOMSFRIDiaBpgi53',
  '0Ou9EaeXxtS3p5u4qxxtJ0TVqd8kgc2OZ8DIBgwMWAlC29IzDhnNfg6xdnK0l9M43WTuO86x+J1nmXtknsQYZz95r9UqIKVNBz7c',
  '5ScAlevtUfBYrIJByvevaQk4AUzimc722HzpFitPv8GN37jMxrPLZHc7QO5YriFIo1k6SJmgLZDHZ+BTp5AnlzAXWm4pXQ86F39J',
  'EJO4ZITEuG0JQBT3aaXYm1voSmcPkZSJUV9FDmCF1HEutHauClxY8iDLnfotAJhVPeCKF+zsQO35uGHHImKZvjTL3GfOsPCxU7QW',
  'Ww4YVrEh44VyLWUb2XGmtl22NYwyROpWqoyoPlQikqDkbF1ZYe3pN7n5r15i7evXydd6YEBSwbQSipQon8GjYpCzDfjYIvLUceTS',
  'NDKdoiqoFcg8sxn3V0UQkxRv9CzB5wGYCKbRwL5m3SoPU+PH8saRMQFYt0gnCD5w9+LcArrdRTpZqXq7WRmCCXZfMRISwjQW3c4w',
  'LWX6YydY+uyDzL1vgcS/FVPzukkgw64CG4VHwpGB1YqohZS/EUIsxvm0m7c3WP2dq9z+lVdY++pVspU2iGIagplOXUFqcTYnkIFM',
  'p/D+aeQ7TyLfvogspp6FQXMPKCnBJ5GNJ+F1stFHEoMaP1HJJNiXtgPVj3HPxpcxAVi3evYLwCExplYKx7z917UOeJ2sZMDAgoXd',
  'p9DNsFtd0oWEuc+cY+5PnGbq4TkaJGCVPLc+EDzImhsUf4vBpxV1WrfrACQRICHr9tj6+lvc/pWXWfnXr9J9Y8393jQOdEU7HfDI',
  'cbbdySZ89BjyqZPwsFexilOxaQCclKxnIsAlxucBGp8RHY5PQEyRI6jWoC+tHfYEuIFyBGzAIaC1Fo7NwsK0U7vtLrQj9gtOiFe/',
  '2smgnZGcaTH/n76Luc+cpnFqmsTfXOsjdmGJComqHsYD9cerDj7wqQmeVQyG7au3uPvrr7D8L19m+9kVtJMhDYOZbuLGaP1dVwsi',
  'aNdNJufCDDx1HPPkIpxs+jK9AZAE8PlcvyR8T5AkKYCnpgSZO04KgIpxDEhi0E2Lvrp2T2bB1WWCANwv+w2xG61FzpxwhvjatgNf',
  'J+tnvnaGbvdITjeY/hMPMP2pM0wda2FwY77We7XhCktjoapWq+2oDo/VVS944BnBSgJ5xtq/v8rdn3uB1a+8Tu/tdWf8NxJMq1GO',
  'IeNZyWUfOA/3vQvIJxbhAwsw1/COi3cWAthSKW24oG6TmPWSEnQ++bQIu/jULy1UdoLe2ESvd95pAJywqMDZJQeyTq9Uu+2u82jb',
  'jvHMqYTp/+xhZj91huZ8E1XrnAo8SKIgv4vF1YFXNx+q4CuOkHJNFRKDkpCvbnP31y9z5+deYOsPb6JbbWg1kdlWeaIYVJx7g8U9',
  'REbhg0vIU4vI43PQNH6h9eC5Gsd4haqlBF1F9QZgJp7h/FwQEe+MSHFsAKI0mnDtDtwJ2d33tQ0IB+WeIwpLDdjqOrboeiB2cnSr',
  'h1k0NL/3AaY+dYrGwhSiSp7npRfrL80tzigVcyfkkJS8pH2MV10o1AWhbeJWF82urrLy88+x/kuv0H11FciQqQYyN+O9YGcYas+i',
  'WQ49dXM+ckW3e8h3LiJ/+SFn2xkHTC281ARJIyAaSiBGrEcMLq9+C6AFIBrPfuJtQjEgDezlLWjnMH2v+WfskZAJh13i3akiizPQ',
  '7jngbXfRjR4yrUx97jTTf/IM6VLL2VJ+3oYixTzaEJGzlCCMVSmEFE6thE/6WiaASclRes8us/LT32Dz114lu9mGBkgrAZ0qx5i7',
  'FtuzPp1JKVaCLObrJvDIkltpK/PAS2rMl5T7nDql6liYmAlLO4/geRvx435SAC+AUEnQFzeIUlcPUerWtowDQImoYsIsqBbm5+DY',
  'vAPe6haiSuMTS0z9qROkZ2cwis+tq8Jq0MCS26fFUbF3G15r4H4rg8p+qIJcc7b/3RusffmPaH/lTexGF1JBUgNdRTdzxM/ppTKV',
  'Mq4tgM+BSR6cAdNAG5QhkuBkJBEAC+bz3qtEToiJWVAcwIp9wVPyjokElhREDfrS6j20/6og3CcApSxrrAsZIlaQxQU3bLbZJn3P',
  'LFN/+hTppTnXr3m/3xocjGGPQ/WdQvHMshKYgJvcbVLyvEfnt19j/aeeZfvpV9CtzAV1bYJuKZr1CorU6jMwpI3iHqyWwIV5JG26',
  'nyuOhWe9SqjFg8mIG7rrC79IwXzFFEw8swYGLNhTkC2F1+7coxBMP+jvkQ24yzl5DlMJctzQ/DNnSL99kcQkXtXKEJDFYxLlVvi/',
  'uqRzgGMApTfcTYrkOZu/cZm1f/zv6X31Nmw6C1LyxDsKefBK9q7BcoWlJpxZcMykRLPPvEebENl4wROOPNskci6ktPlKj9exYWgT',
  'he0HJAnZjTXs9UGLkd8bmUAgesLndKx7CeH3P0jrrzxAY9bdeM3DGidlORpBMXwrIRpJtFn1dUMMz6B5xuZvvMzWl75B75m7MN1A',
  'rHHjxyYK4Oz7vjl3XC4swfy08+SNV+WV8ImU6jdWqYkp1LBzMsI5UbjFq+LCC5bAzm5unJUEe3Ub1vIx2jFZ2efSHAfg+VpcWOUT',
  'Z2j8nadofPI8If/OVFivVL/Bey1dDg8rKcd2neEdA8+dawBNDDmWzr95g/ZPPkPna29DI0XOLkBjCr26DXQZbFnuVcSh/aFjkDRc',
  'nLNgNOc4aEIlnhczoBbboY3BqYick8CABSOaom7XOw24vOacuukjMAzCUYkDdnKYSWn8yJM0/tsPIXNTiM1xi21LRZkCBeychOV6',
  'tJgn4W5Qmb9XP9bF8Qy955fZ+PIzdJ++CiTI8QV3kxtJmSsok6IK/xhcmHMesGpVxSbGzQGKkgYK9RpsuMKrJVKt3gGh3C+Y0ukB',
  'x5oCkGBfWIFd3/J+eHLIANT+ze0e8v6TpH//PyL9rocxWDTPolliWgHhINvPiUTp8W6/rR9pAEnQtzZp/9PnaP/qFex2hrRapY3V',
  'SN3nzhb0uhGLTECSDLkw7xlQS6DFnm4YSqNkPAgORWC50HK/D6+ai2XZhFIblA9xbi16+bYfmTkacu8Y0Cp0FfNfPEbjCx/HnJ6F',
  'PIvGKeo8V3XgS9UbQFr1c6GMATq7KcFu9uj84ot0f/Yl7I0taKWY2abLN/S5cyQJpIkbaZkkUVh1i2s+eBI0cTZAIi55oQgoU7Hn',
  'yu+R/RfWhqk4HcWMFLddOCCB8/15ax14bdW19YhIujd7bj/2Iv3n9BSmDMn/9GHSH/6g69A8I/Za6YNUNDBWfNUIlCU/lmcreWJQ',
  'tWS/fYPul54je+E2NBJkrlUM1pfgMy5dvdlwztAkLXULcnoeTswBpY2nhf3mPVVDYdNpoXI9o0VqtVDHBLYTN1UgeOgagRHQJEWX',
  '19C3Vt1Q4D3xQiqDm8BY74rbJxg7Fjk3Q/LFp0j/43eBzdyEmci+K7zYaJmy0gWp8yLRfimOFAMqhuzlVbKffJ7sd28Cisw2I8bx',
  'gCtGIRK3BspUA7YyX9yEbpZV9IEFZGbKpV1VHI2Y8ehTpQXAwneh/E50TGGvlnPuisdTUvSNDVh3gfR+2S+5jCd7BOCYF7idI+9b',
  'JP2nn8J88LRnvWrZFfBVec9tqTu2v7tKW0cTQ77ZI/u/XqX3s6+i612X4JmkZWgjqQMvKQCoipsCENhkbBGwOXJxEW00EZ+K1R/D',
  '89UZ44k+YsCY/SLQxeAs46ASuimyARvw4opLYUsb/ddX+RtOHkX6WW33h7Ys+/BswO0M+chJ0p/5Lsy7F7y9F1IHPH8pxZb0NUgr',
  '32MFGTpeExeWyL56k94/fBb7whrSSkrWi1StJAlaAZ/7TZspbHbR7d4EG++Z/NJpJGmA5MWafbFTUQGWEDGgy2RWKY9xAJPCSYoZ',
  'srT9fO0+XGOfX+7rtYORUcvddzLCXuhaoW2Rj54g+fnvxlyYK8Zw42fWFavF4L0W6U+B+9xvpZ0Xw1SwCeidNtlPvkL2y2+65IDZ',
  'RpXpklLlapoMYL8EmW6itzeh15vceKkCrQY8fMJNBI+djZh9KqAL+7xhWPRRbK6Ie2iDjahhiDGcF6o3blrqSzeGDMHVwbhXv2D/',
  'sk8A7gF8HYu87xjpz3w35sIsmrvlvaojEr4DtAwsg8ejx3pwKsq3qKlb5iIxWBHy372B/fEXsa9swGyKTDcKj7Yv0yQGXSNxqjn1',
  '+1sNZL3tht0mBkALi/PI+RM4L8Or2JCz5+2+KutLwXgFsxVgC30UOR2F6eKoUikZU41xtt+bqzt4wGPY9SPJoHKLbJgDouMMODlF',
  '8uVPkFyc8+ALHRCrVYoV4eMusFI+61Xm899TA2tdsp+4Qv4LV92ytwte3QZAhdBKI/J0GwmSJmijDLs47zeFVhO9s1l00ET6J1c4',
  'PQOLc64c48scyHZRjRrtCx6uliqWyEkJJ6lI1K2OFTEJeuMuemNtl4fqMMHndh/cIuU+0p/8gycxHz6J+jBLMQbr/9dyg9K2c85G',
  '6YbUbUAHPvuNu+Q/9hL6/DrMpG5oy9tykjobTyKmi20+bSR96pdm6v7ebVNMeYtv8H7FKnLprFvnsJ1FmCvZr2CysF3ULiWwCgmM',
  'WAWwCuWqDZFdqSZFr9yBja5/HetRkQNbmkNhK0N++FGS73sIsRnWOxwSA0ljMAJ++dmIF1ENQWZ3vCQ+7e5nbpD/xFW3fOxco5ic',
  'E6tY8WynjbRkuoZ3OAIAw+hHmrhVonoWVjsVNhq7L2wOj552ql78+IwHnVYCy0EHBJEyj7W+PwJeNeQSsWHRuQa9vOymNzSOxugr',
  'AMJBqGCFrrP7zN/4AFYtRnEzvyJFGkfuioBzmBsbGK84x61IQAp6N0N//E3y/+cWNAWm0zKJM3WzxDSNmS6y79K0BF8fAxqYbqIb',
  'm+jmtnfJJzRikAg8dCLyWkvGq4AvYj+IvgdbLnwtWE7K7aCWNcpPDF0N8NLyZNqyZ9lJrY+VET2ocN/y3CI/8l6SUy1sFhKkgvNR',
  'xOYhAKsCOj9PVksQqipMGfTFLezffQN9cRuZ8WAypdolMYVq1djJqDsdjfpvxoFzpgW33oJOZ3JMocBsC3n4hE+qKQFYxvioavoY',
  'iJHNJjU1XI58UAFlbLsquGkNl5drOYAHYHbtQ8bo5UHI9uz35EnM9z2E2qwIkzixJfiK11DFusJSvK+K8M5ci00M8pU17N+/hq70',
  'kLm0jOsFYCUhlhfUa2C7tAq44pNG4HP2n7ZSuHGnZluNKdbC0jE46wFYYVVTBVtFSnDFtmA4tgzYRyAM5yjl9ScGXdtGX79xZJJQ',
  'Y5m8QZBbzF+4gJkWNCvZTrXKfAFklTdCBuBZr4rFuhy5X7pD/sWbjllnmwPjeiUQzRDgpW6twfC9BkpNDUwlcGuz5oCM3x9ybgEW',
  'Zl2md6xW40wbKVkreMQSuiTkmRXnxVQZi3jnOprnl6bw9jrcXOXwp2Hu7lWn5eu3x61MnHdwYhr57Fkgi+yVAL4IcGHGmIakKUUr',
  '7KcuE/mnV9GfXi0cigrjFcCrhlgKRyP1oEs94JqRp9vHiIlj1eXtCd4jdbGkS+f9IpG1GxJ7v5V9UsZAQ1ilpmrL8eBKgdGBXs2n',
  'Cfa1FdjsubaH6zoUIBZ0PFQm+77gTJH3zmEuTlO8Yw13DRIA1gc+x47lb4H9gH+yiv3n627qY+pz4RKJVG4cxzMuzNLwzkgAawBc',
  'YMBm1R4swjEzTbi7jd66MyJThMbtcpzm6KWTzksPHnA4reJkFDvdaREhSuX3uOoh2965cZrYwIvLbppo5eDDAiEMBqIzvaI3po97',
  'QerUzaOzSOqXvA0RByhfvBKxHMU+9RFAZyOqKHx5HfuLm9CqhUxiWy8CH2mCpOUQmzbTIuBcMF8jRQuApgVYaSQuRvfyDZeEYJIB',
  'HbbHvgh9mSry2DmKCUShR6QOAamCcmCxVcBqvFGUUpZdoPCFG2O0ZRzR2t9+mawNqCAPNLH0XOwrNvegYD21eRkPVBt9FNsU+D/e',
  'Qn9tCplrllnDaaQ6I/tPUw+yeJgtsu+0GcCWFDagRMdI6sE6lcKNDegBzVHAt5t6UZ+EOgcPn/YOSEKRcRGKoAqq8qdB+2sHVUg4',
  'MGepmFVwK4tdvn4PHJBd+tD/HKngvV7gYFpVY1Fyl34UObqg/k2QDmwaqWE3o8O6UMvPvA7/82vIx56sTc4elDrlAFQFo7f9GsbF',
  'AL2aFQ9ACWq34YAs/jedTuGNW5FHvt8bFvWJtXBqyX0sFAsTDTst8n20yo21fh8k/fslMejKFlxbHTAGfJCAHF17pKXHtx8ZcO5K',
  'BliwuVvBMzgdNg67OLZTm3swWhdU/sMN+NErsHjc2WRqy7HcwvbzqrdRVb8OjFKx76SRoqkpwKexJ5wabzd6ZkyMA+CeAtBDwicB',
  'RbnCg8dhbtrl4dWhVFO3ZYxU4p1VH6WfKgcTo+D65Noaenv9ECeij4glj7vJvi/YCPp6u1yf2fsVQcWGYTVn9+Xe8fDvwl3L4W88',
  'g97aRB5/HKanEOvmzjqGiwLPfaEWU7Jf5Alr4WjEIZjE235ROc0U6ebo9ZUJzQHx/WcVefcp9wD0orm4EcvFPV0HZHkcBTBdfkJQ',
  'zxofVgIvfJIE+/XXYHPbpYMdOREfhnHxEgY+TiMUUip0g76wAbe6MO97LrzySj3beQbUYPeJunWK/+Gb6FdXkRbIQssFhsGx3VA1',
  'bAoASiOp2YDR96ngkJT7NDV+26CtFL28jN7cnjBT5PCecxTzN8JCRcFJiILNfd1Z5wFPzEU6RxSGKSwov0/9i0qsVfTpF9n7Pd2v',
  'DLronSXyguMT9gnCRODKJvq1NcxnF9Be7jVuULt55AF7VkyB57fRn7jugDI9BSeW3MSgeH2UAoBJqVbTGtACoOoAbZaMWIKwTNmS',
  '2SnsH70Om223dsskRNUx6yNny7WYI3OnDDoMdiziW7nrLRWKub/BUbapQa+uoL/3ouuDicownAzbHgbESWfDCG4tvF+8iX52DtRP',
  'OKoBUGNHBIEvXYdbbed9zrRgaaFUt2HydpHfVzKXczxMYe8FtSoFwLx6jhhR/bnSKI/RRoL828uoWCYTGFBngizMwoWTiI2DeZ4J',
  'i3sV29GR41F3gnfyPWqKS0Wg2YRff9YtRjk9aQAWNe1wYbEM9zMmOOLuZSrB/ss78Nc2kHc33BRMcAC0zubza5k5e+vNLvqvVpGp',
  'FGwXFmbcJ7ypPEzcroRaDHUHJHZKNJGSEZOgoiMgJsaHZxI3A+6NFfQ/vOYAOSl1ZRXOLMHJRW/7DlC3hdEWy4D6K/e57Ov+1D9x',
  'o0epcVnd/+R3fPhlhDr2LWP4DDoRi6eG7ETgdhf9e9ccw0mkbmPbz1pIFX5zBW62wVhQQc6dhummM5pbDfd9plnum26g0000/NZq',
  'uLcITaXQStEpH9Nruo/4bW2mSIj3tRr+e4IutOCXvgYrmxNcM09cUP7iGZhrefvNq2CBImNl4LYU2xLv76/Bf6lORAdBp5rYX/ga',
  '+rUrzvyYuOy1nwaxn9MCExiKG0CvU6C/sAzfswDfdwzW89IZIfqbKfrbqxSLuJgUHj7vkgKsiVaP8nZfwWxJyYRhccfavtIejNW1',
  'V7sN7zW3Uri+iv70702W/cC18b0PODaqDJkNsosGsGP008BgdPFazvIYNbjRnmt30C/8ypHMfqmIQjqZPq+B0AC5Qf/m28hjU/Bo',
  '6maphVlvqm5QYNWir/RKNdFM0bPHy0HzEP+reL/OBtSKV1wDXrwv2g62YRiO0+kW/K+/DG/chun4deATEJPApTOlvVdxOjx4YgzW',
  'nuGK46EUDkwoolxwyB9sKENQf+uX4KVrTnP0yQRZfqxxZQHRsDzbpC4oupiGwPUO9q9ewXzpAjzccK+GCuPxIujNLtzpuYF6cOr1',
  'xBwy3fT2nynjgEkZ61O/pIbWwVasMppAWOg7OB0RE5IaZK6F/vo30Z942qnlScuUgYsnKMBWZ7Ey136gjecmpQ9ApQiV4TxDscSH',
  'tqbQ//230J/6Hf9A1U/er9TYuk92KrsSpeyTA+j5qLKWwrNt9L9+E/nig/CuBmxawvvlZdOiuZ+onfWQxVnkxLyzz6QKvkLdhrBM',
  '4fEGcEplqbMiOybxajx4xYlBpqdc3O+H/xl0ez5MMUH2sxZOtOBdJxme7lZd6VUIh0pFI8e5sRKrXEMBRjUCsy30n38V/ZGfpXhH',
  'SOWejCN1tquXuRsDDgvDjJySX69sVBGYTtA/6qI/eBXzY2fh49OwrW6BnJbPwcsyt0zHhbOw5KdvhkV7YrWaxCznbcIkceBLTKGG',
  'tFC5EtmI/oUurSm4sgyf/yJcuem84ImKutfMnj2FnDjm33IY3cDoXvVp4EhVF1OzYhuvAjxcPmuaoDNN9P/8PfSHfgo63R3m/o7R',
  'pj7bdVQcDGK/ct8IAKwje5ARvYu0gCtt7F+8ivz3p5C/sOBU5IJBWjm0FZEmPPIu5zW2u4UKlqRkshKMAXARwxm3NEfMiqQxUyaQ',
  'tNB/exn+6pfQ568d3PCUGLCpy4lMEweawvSoHVsnD4m/aAG0ggmDr5SIU7OdDP3Rf4H+2K+6+g4k6WAnD2k3qXB83zm7AHCnCobr',
  '9YHSTGAL9H+8iX5lC/PXF5EPTqOPpfDvcjBNePiMV4fNcvmyYixY+hiwAGa80GMq5XxgzxCStmCri37x19C/88uwtnWwY6OJQV9/',
  'E64uI48/iLYzp3Ctlh5/zHaK2wjx6di5CA5HAJ4RF1ZKBP0Pr6B/61+gTz/rJ95PmvkGyWAg7Xz8oO9OJjwpqV5RPUboP09vYP9g',
  'E/nBJcx3nML+/m3oduHuKjrfQtpZGUKorCIawBexYfD+wgv9QjpWkgIG7qzBr/4B+o9+C/39V92Nah6A6Ru3XRTubqH/6Lfgf/tL',
  'MC1uGeLwLpGKFguRAan2mFAu2xFsWGPQdge++jL65a+g//f/5xINJm5GjNDGiZU09907IGk/huVu4s+zCl2Q46l7/Va3Cw+dQP72',
  '5+GRc1VjO7z1MZGS9dLwPg0Kb1mMoJ0cltfhuWvwb16B33wOfelNV2fzsG6UZ4gM+P5PIH/lu+Ch07V4IGVINLIPKxoY3CJJdzfg',
  'jVvo19+A33oG/cPXYLvrHiRTP+F+EkWY+7QOz0GS8k8f3vYDwAEuuSrFyHyu0HLv0ZA0KbN7pRbDLUYMIvtCcGOuG110ZcOpWYuf',
  'fnkYqqku/traXZfuf/aEm14QAcV5vqWz0ZfrZ9WZDmubsLHtsrVDzmNfHuf9B0AhR5j9uCLTOx7WD8D9gm+Uw9QZ06Hu+NxRigiL',
  'PlaG1e7FzYku1mqUkBv9PMplxQtZuh0D6rj/wIcIYtukTk/s4lDsV9tWaxytMPFP+D2VQa7qGNL3QExK6mC8T4Ao4UozjNg2e+vg',
  'cdF42J10kGGI3c45iLYOisPtNTZ3FETAbmPUbjF6SGVSDTyomzOhOvpOHafdk27nTip4j6GxgXJYIBbUbpGSb7i0KLfvkGVYhSMZ',
  'e/s4517JKObHIPDsFocNspMzshfVfEh9qOKSf/MNDHYDZwfudFE1A3okGQfNws4MNmj/BFl1P80dSYTd2xYfu5dyR5HdGjainT4J',
  '0RzsOga7DTasCLoXqYXrB3buQVLqYTHeQdYzjMX2K4PKiEE1KvAnfd/qwHf2H3Yb4+bwru+j0sNUefVOOQyj+8BosCbDbvhebfLd',
  'gHMUPOToevO7gPVx9Pz2ZAo9ENkpnreTHTgOgO6FPblX5jnKNu8gD732e74ChIGcfBV0nBezDOuMw+6k/TLJUZW6/b1fe/ywZNC1',
  'xuIfMu14BgwALHaMQ9M64HMQMqoR/06Towo6GO1+h/tlHPt5wisHSbMb+3BEjqLc7+A8YA//notC7+1iqwRgvuI8k4ESsc47AqTv',
  'BDkqoNxLzNY4h9erX78nlNOD3lV2bdRR1gSF3EfjogNlWLzwfjM/Blxr7yplenh9YnrvbWcPDvQuYz1/H3fAHzs5jCjFTrHgIAbs',
  'hjP1qnsj0S70rlFZvb2vov1e0GHLfUHVhyBHZchSoPeGGwGJpB9pvTch32Tn+NuAwo8k23wLhP2y11jjJCIaCZLfqTgfQfoBqD3o',
  'vlyrdIQL2BV/hwnOo/Yg3O8y7rh+jnZfJrb9ggzOVc9uQu8mOy8XWruokR6Ue6WKv8WE+5MJaDVJoHu14vnGMnyyRPdlsHVV3Fe6',
  '/zsoCH0vb/y3AHc0xEB2B3pXdjpiiGgbOi/g37DH0DG9Iy+DnuJvseLBt984p7bzPOjwdL+dp4vlK9C5THkT98Ju+znnoOUoXMNR',
  'koMcLlVHYHZjxyN3n6/YexO6V9ifLTDpBu4G5EG/7ZS69ccZjKPYd/shDl9u5yXnS+wio02Y7b7iQVid17qzHAT4gtRtz93qG5KV',
  'MdS0OOqyW1sn1aa9ko5f9qz7sh/x2F1GX6Oi+wqg0Ly4x4saVwZl8u63g4cN9B+2HBTo66Gzw2yb57LuS9B9feSz9k4BjQdg6jHK',
  'VXYOSgax1rBjRmnGfk2Ig7iJk+y30PZBfTDutQ/SOoPEALlTu71re6phfzooOQ6t94KZ6RtamZwMuqxB3mysjofJfjKNJ3XzDjpJ',
  'dtgtnMSDMwqgExcxaT+3r8z6/RtBpgVT74H0tCtC+6Pc48mwy6oDbr/sV3+6h93E/bLgMACOA7769Uya8QbJMBYUXHLpLei8CHZr',
  'X6WPb4U3HoSpS2CmPBv64sZ+yA/akN5r+XsF4zBwjAvAYeXXf5+k1B+mxKfvvebtvf23aTJuoJmG5rsgPQuSUryMeiw5SACOW/Yg',
  'Fp50HTvVvZt2OCjxS71my9B91Y+UjSeTjUOYeWhecGpZmvgVGfdYw6Rv3GGA4wilPPXJuDatV7VkkK24lKr8zj7LGlz65HvLzELj',
  'HKSnnKOCoXg5za7V3cubN054Z8i54zjSozqhe7meHQuKQ14+yqFtyG5Bdh3ytb1cxEhysJFYSSA5BskpSBY9GEOGzbAA8g43Ekbz',
  'Jw5S4ojHXp3yXXt71FsxRiMlPn9AzqdmoB2wa07V5ndBu/uvb4TLOSTKMQ6AyYJjSDMHMg3SoJqBXXNiQofVbcr7ahBjVBrcDwD3',
  'qGLD++cAwTpw2W3QbTRfdyynWwcYXqvK/w9UrYCMadAh8AAAAABJRU5ErkJggg==',
].join('');

const Brand = ({ dark = false }) => (
  <a href="#" aria-label="Hubcred - início" className="flex items-center gap-3 shrink-0">
    <img src={LOGO_HUBCRED} alt="Hubcred" className="w-12 h-12 rounded-xl" />
    <span className={`text-2xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-[#030D38]'}`}>
      Hub<span className={dark ? 'text-[#00E58A]' : 'text-emerald-700'}>cred</span>
    </span>
  </a>
);

const HubeCredLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSimulatorVisible, setIsSimulatorVisible] = useState(false);
  const [loanAmount, setLoanAmount] = useState(5000);
  const [installments, setInstallments] = useState(24);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [formStep, setFormStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activePage, setActivePage] = useState(null);
  const [pendingCredit, setPendingCredit] = useState(null);
  const [creditProtocol, setCreditProtocol] = useState('');

  const [formData, setFormData] = useState({
    perfil: 'MEI',
    municipio: '',
    objetivo: 'Capital de giro',
    renda: '',
    nome: '',
    cpf: '',
    email: '',
    telefone: ''
  });

  useEffect(() => {
    // Taxa de 2,89% ao mês conforme solicitado
    const monthlyRate = 0.0289; 
    const payment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, installments)) / 
                   (Math.pow(1 + monthlyRate, installments) - 1);
    
    setMonthlyPayment(payment.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }));
  }, [loanAmount, installments]);

  // Em telas pequenas, evita cobrir o simulador com o botão flutuante.
  useEffect(() => {
    const simulator = document.getElementById('simulador');
    if (!simulator || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsSimulatorVisible(entry.isIntersecting);
    }, { threshold: 0 });
    observer.observe(simulator);
    return () => observer.disconnect();
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = (e) => {
    if (e.currentTarget.form.reportValidity()) setFormStep(prev => Math.min(prev + 1, 3));
  };
  const prevStep = () => setFormStep(prev => Math.max(prev - 1, 1));

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (formStep < 3) {
      if (e.currentTarget.reportValidity()) setFormStep(prev => prev + 1);
      return;
    }
    
    // Na nova área, os dados só são enviados depois da confirmação do e-mail.
    setPendingCredit({ ...formData, valor: loanAmount, prazo: installments, consentimento: true });
  };

  const registerVerifiedCredit = async (token) => {
    const result = await creditRequest('registrar', { dados: pendingCredit }, token);
    setCreditProtocol(result.protocolo);
    setPendingCredit(null);
    setIsSubmitted(true);
  };

  const pagesContent = {
    sobre: {
      title: "Sobre a Hubcred",
      icon: <Info className="text-emerald-500" />,
      content: (
        <div className="space-y-4">
          <p className="font-bold text-lg">Conectando você ao capital que impulsiona sonhos.</p>
          <p>A Hubcred oferece soluções de crédito empresarial com recursos próprios para microempreendedores individuais, microempresas e empresas de pequeno porte, dentro de sua área de atuação.</p>
          <p>A análise e a validação dos dados empresariais são realizadas por nossa equipe. A simulação não representa aprovação.</p>
        </div>
      )
    },
    privacidade: {
      title: "Privacidade e Dados",
      icon: <ShieldAlert className="text-emerald-500" />,
      content: (
        <div className="space-y-4 text-sm">
          <p className="font-bold text-lg">Proteção dos seus dados.</p>
          <p>Coletamos o CNPJ, nome do representante, e-mail, celular, faturamento declarado, porte, localização, valor e prazo solicitados para registrar, analisar e acompanhar o pedido. O e-mail é confirmado por código e os dados identificadores do formulário são armazenados com criptografia.</p>
          <p>As solicitações ficam disponíveis para consulta por 15 dias corridos. A eliminação e guarda de documentos ficam sujeitas às obrigações aplicáveis. Utilizamos Vercel para hospedagem, Supabase para dados e autenticação, Resend para comunicações de segurança e Cloudflare para proteção contra abuso.</p>
          <p>Para dúvidas sobre dados, acesso, correção e demais solicitações de privacidade: contato@hubecred.com.br.</p>
        </div>
      )
    },
    termos: {
      title: "Termos de Uso",
      icon: <FileText className="text-emerald-500" />,
      content: (
        <div className="space-y-4 text-sm">
          <p className="font-bold text-lg">Condições do Serviço.</p>
          <p>As simulações são estimativas. A aprovação final depende da análise de crédito, da validação dos dados empresariais e das condições finais da operação.</p>
        </div>
      )
    },
    faq: {
      title: "Dúvidas Frequentes",
      icon: <HelpCircle className="text-emerald-500" />,
      content: (
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="font-bold text-[#030D38]">Quem pode solicitar?</p>
            <p className="text-sm text-slate-600">MEIs, microempresas e empresas de pequeno porte na área de atuação. O porte e o endereço serão verificados pela equipe antes de qualquer decisão.</p>
          </div>
          <div className="space-y-2">
            <p className="font-bold text-[#030D38]">Qual o prazo de liberação?</p>
            <p className="text-sm text-slate-600">O prazo depende da análise, das condições finais e da formalização adequada da operação.</p>
          </div>
        </div>
      )
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#030D38] overflow-x-hidden">
      {pendingCredit && <CreditRegistrationModal email={pendingCredit.email} onClose={()=>setPendingCredit(null)} onVerified={registerVerifiedCredit}/>}
      {activePage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#071846]/80 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-[#071846] p-6 flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                {pagesContent[activePage].icon}
                <h3 className="text-xl font-bold">{pagesContent[activePage].title}</h3>
              </div>
              <button onClick={() => setActivePage(null)} className="p-2 hover:bg-[#123065] rounded-full"><X size={24} /></button>
            </div>
            <div className="p-8 max-h-[70vh] overflow-y-auto text-slate-600">{pagesContent[activePage].content}</div>
            <div className="p-6 bg-slate-50 border-t text-right">
              <button onClick={() => setActivePage(null)} className="bg-[#071846] text-white px-6 py-2 rounded-xl font-bold">Fechar</button>
            </div>
          </div>
        </div>
      )}

      <a href="https://wa.me/5561947573740" target="_blank" rel="noopener noreferrer" className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[90] bg-emerald-500 text-white p-3 sm:p-4 rounded-full shadow-2xl hover:scale-110 transition-all group ${isSimulatorVisible ? "hidden sm:flex" : "flex"}`}>
        <MessageCircle size={32} />
      </a>

      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
          <Brand />
          <div className="hidden md:flex items-center gap-5">
            <a href="#contratar" className="text-sm font-semibold text-emerald-700">Contratar Crédito</a>
            <a href="#solucoes" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Soluções</a>
            <a href="#como-funciona" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Como Funciona</a>
            <a href="#simulador" className="bg-gradient-to-r from-[#00CFC0] to-[#00E58A] text-[#030D38] px-6 py-2.5 rounded-full text-sm font-semibold hover:brightness-110 transition-all shadow-md">
              Simular Agora
            </a>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 absolute w-full animate-in slide-in-from-top duration-300">
            <div className="px-4 py-6 space-y-4">
              <a href="#contratar" onClick={()=>setIsMenuOpen(false)} className="block text-base font-semibold text-emerald-700 py-2">Contratar Crédito</a>
              <a href="#solucoes" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-600 py-2">Soluções</a>
              <a href="#como-funciona" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-600 py-2">Como Funciona</a>
              <a href="#simulador" onClick={() => setIsMenuOpen(false)} className="block w-full text-center bg-[#071846] text-white py-3 rounded-xl font-semibold">Simular Agora</a>
            </div>
          </div>
        )}
      </nav>

      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 relative overflow-hidden bg-gradient-to-br from-[#030D38] via-[#071846] to-[#064B50]">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#00CFC0] rounded-bl-full opacity-10 pointer-events-none"></div>
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-sm font-semibold border border-emerald-200">
              <Zap size={16} />
              <span>Crédito empresarial com capital próprio</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight text-white">
              O capital que <br />
              <span className="text-[#00E58A]">você precisa,</span><br />
              sem burocracia.
            </h1>
            <p className="text-lg text-slate-200 max-w-xl leading-relaxed">
              Crédito para MEIs, microempresas e empresas de pequeno porte, sujeito à análise e à confirmação da área de atuação.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#simulador" className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#00CFC0] to-[#00E58A] text-[#030D38] px-8 py-4 rounded-2xl text-lg font-bold hover:brightness-110 transition-all shadow-xl group">
                Simular meu Crédito
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" 
                alt="Financial Success" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs animate-bounce-slow">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 p-3 rounded-full">
                  <CheckCircle2 className="text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#030D38]">Crédito para pequenos negócios</p>
                  <p className="text-xs text-slate-500">Análise flexível e humana</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="solucoes" className="scroll-mt-20 py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#030D38] mb-4">Para quem é a Hubcred?</h2>
            <p className="text-slate-600">Conheça as soluções de crédito para o seu perfil.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Briefcase className="text-emerald-500" />, title: "MEI", desc: "Capital de giro rápido para impulsionar seu pequeno negócio.", color: "bg-cyan-50" },
              { icon: <Building2 className="text-emerald-500" />, title: "Microempresas", desc: "Capital de giro e apoio ao fluxo de caixa de pequenos negócios.", color: "bg-slate-50" },
              { icon: <Wallet className="text-emerald-500" />, title: "Empresas de pequeno porte", desc: "Crédito empresarial para as necessidades do seu negócio.", color: "bg-teal-50" },
            ].map((item, idx) => (
              <div key={idx} className={`${item.color} p-8 rounded-3xl border border-transparent hover:border-emerald-300 hover:shadow-lg transition-all group cursor-pointer`}>
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-[#030D38] mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="simulador" className="scroll-mt-20 py-14 sm:py-24 px-3 sm:px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto w-full min-w-0">
          <div className="bg-[#071846] rounded-3xl sm:rounded-[3rem] shadow-2xl overflow-hidden border border-slate-800 w-full min-w-0 grid grid-cols-1 lg:grid-cols-2">
            <div className="min-w-0 p-4 sm:p-8 lg:p-12 xl:p-16 bg-[#030D38] text-white">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Simule seu Capital</h2>
              <div className="space-y-8 sm:space-y-10">
                <div className="space-y-4">
                    <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3 mb-2 min-w-0">
                      <label htmlFor="loan-amount" className="font-medium opacity-90">Valor do Crédito</label>
                      <span className="font-bold text-xl sm:text-2xl text-emerald-400 tabular-nums whitespace-nowrap shrink-0">R$ {loanAmount.toLocaleString('pt-BR')}</span>
                    </div>
                    <input 
                      id="loan-amount" type="range" min="1000" max="100000" step="500" 
                      value={loanAmount} 
                      onChange={(e) => setLoanAmount(parseInt(e.target.value, 10))}
                      className="block w-full min-w-0 max-w-full h-6 sm:h-3 cursor-pointer accent-emerald-400"
                    />
                </div>
                <div className="space-y-4">
                  <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3 mb-2 min-w-0">
                    <label htmlFor="loan-term" className="font-medium opacity-90">Prazo de Pagamento</label>
                    <span className="font-bold text-xl sm:text-2xl text-emerald-400 tabular-nums whitespace-nowrap shrink-0">{installments}x</span>
                  </div>
                  <input 
                    id="loan-term" type="range" min="6" max="60" step="6" 
                    value={installments} 
                    onChange={(e) => setInstallments(parseInt(e.target.value, 10))}
                    className="block w-full min-w-0 max-w-full h-6 sm:h-3 cursor-pointer accent-emerald-400"
                  />
                </div>
                <div className="bg-[#071846] min-w-0 w-full p-4 sm:p-6 xl:p-8 rounded-2xl sm:rounded-3xl border border-slate-800 text-center">
                  <p className="text-sm opacity-80 mb-2">Parcela estimada:</p>
                  <p aria-live="polite" className="text-[clamp(1.5rem,6.5vw,3rem)] lg:text-[clamp(1.5rem,3vw,3rem)] leading-tight font-black text-emerald-400 tabular-nums whitespace-nowrap">{monthlyPayment}</p>
                  <p className="text-xs mt-4 opacity-60">Simulação a 2,89% ao mês. Sujeita à análise de crédito.</p>
                </div>
              </div>
            </div>
            <div className="min-w-0 p-4 sm:p-8 lg:p-12 xl:p-16 bg-white">
              {!isSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-8">
                  <div className="flex flex-wrap justify-between items-center gap-3 mb-6 sm:mb-8">
                    <h3 className="text-2xl font-bold text-[#030D38]">Solicitação</h3>
                    <div className="flex gap-2">
                      {[1,2,3].map(step => (
                        <div key={step} className={`h-2 w-6 sm:w-8 rounded-full transition-all ${formStep >= step ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                      ))}
                    </div>
                  </div>
                  {formStep === 1 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Seu Perfil</label>
                        <select 
                          value={formData.perfil}
                          onChange={(e) => handleInputChange('perfil', e.target.value)}
                          className="w-full min-w-0 max-w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                        >
                          {ESC_PROFILES.map(perfil => <option key={perfil}>{perfil}</option>)}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Faturamento mensal da empresa</label>
                        <input required type="text" placeholder="R$ 0.000,00" value={formData.renda} onChange={(e) => handleInputChange('renda', e.target.value)} className="w-full min-w-0 max-w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700" htmlFor="municipio">Localização da empresa</label>
                        <select id="municipio" required value={formData.municipio} onChange={e=>handleInputChange("municipio",e.target.value)} className="w-full min-w-0 px-4 py-3 rounded-xl border border-slate-200 bg-white">
                          <option value="">Selecione a localização</option>
                          {ESC_AREAS.map(area=><option key={area}>{area}</option>)}
                        </select>
                        <p className="text-xs text-slate-500">Área inicial de atendimento: Distrito Federal; a equipe confirma a localização cadastrada.</p>
                      </div>
                      <button type="button" onClick={nextStep} className="w-full bg-[#071846] text-white py-4 rounded-2xl font-bold text-lg hover:bg-[#123065] transition-all flex items-center justify-center gap-2">
                        Próximo Passo <ChevronRight size={20} />
                      </button>
                    </div>
                  )}
                  {formStep === 2 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">Nome do representante</label>
                          <input required type="text" placeholder="Ex: João Silva" value={formData.nome} onChange={(e) => handleInputChange('nome', e.target.value)} className="w-full min-w-0 max-w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">CNPJ da empresa</label>
                          <input required type="text" placeholder="00.000.000/0000-00" maxLength={18} value={formData.cpf} onChange={(e) => handleInputChange('cpf', e.target.value)} className="w-full min-w-0 max-w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">E-mail</label>
                        <input required type="email" placeholder="seu@email.com" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} className="w-full min-w-0 max-w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <button type="button" onClick={prevStep} className="w-full sm:flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">Voltar</button>
                        <button type="button" onClick={nextStep} className="w-full sm:flex-[2] bg-[#071846] text-white py-4 rounded-2xl font-bold hover:bg-[#123065] transition-all flex items-center justify-center gap-2">
                          Quase lá <ChevronRight size={20} />
                        </button>
                      </div>
                    </div>
                  )}
                  {formStep === 3 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">WhatsApp</label>
                        <input required type="tel" placeholder="(00) 00000-0000" value={formData.telefone} onChange={(e) => handleInputChange('telefone', e.target.value)} className="w-full min-w-0 max-w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                      </div>
                      <div className="flex items-start gap-3 py-4">
                        <input type="checkbox" required className="mt-1 w-4 h-4 accent-emerald-500" />
                        <p className="text-xs text-slate-500 leading-relaxed">
                          Autorizo o tratamento dos dados para análise da solicitação de crédito empresarial e contato de atendimento. <button type="button" className="underline text-emerald-700" onClick={()=>setActivePage('privacidade')}>Aviso de privacidade</button>.
                        </p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <button type="button" onClick={prevStep} className="w-full sm:flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">Voltar</button>
                        <button type="submit" className="w-full sm:flex-[2] bg-gradient-to-r from-[#00CFC0] to-[#00E58A] text-[#030D38] py-4 rounded-2xl font-bold hover:brightness-110 transition-all flex items-center justify-center gap-2">
                          Finalizar Pedido <CheckCircle2 size={20} />
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in duration-500">
                  <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-3xl font-bold text-[#030D38]">Solicitação Enviada!</h3>
                  <p className="text-slate-600 max-w-xs">
                    Recebemos sua solicitação. <span className="block text-xs break-all mt-2">Protocolo: {creditProtocol}</span> 
                    <br /><br />
                    <strong className="text-[#030D38]">Acompanhe o resultado pela área de contratação.</strong>
                  </p>
                  <a href="#contratar" className="font-bold text-emerald-700 hover:underline">Consultar solicitação</a>
                  <button onClick={() => {setIsSubmitted(false); setFormStep(1); setCreditProtocol('');}} className="text-emerald-600 font-semibold hover:underline">
                    Nova Simulação
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <CreditStatus />

      <section id="como-funciona" className="scroll-mt-20 py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#030D38] mb-4">Jornada de Aprovação</h2>
            <p className="text-slate-600">Transparência total do início ao fim.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
            {[
              { step: "01", title: "Simulação", desc: "Escolha o valor e o prazo ideal para sua realidade.", icon: <Calculator /> },
              { step: "02", title: "Análise", desc: "Nossa equipe confirma os dados empresariais e realiza a análise manual.", icon: <Smartphone /> },
              { step: "03", title: "Liberação", desc: "Formalização da operação após análise e confirmação das condições.", icon: <CreditCard /> },
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center space-y-4 group">
                <div className="w-20 h-20 bg-white border-4 border-slate-100 text-[#030D38] rounded-full flex items-center justify-center shadow-lg group-hover:border-emerald-400 group-hover:text-emerald-600 transition-all duration-300">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-black text-emerald-600 uppercase tracking-widest">{item.step}</span>
                  <h3 className="text-xl font-bold text-[#030D38]">{item.title}</h3>
                  <p className="text-slate-600 max-w-xs mx-auto">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#030D38] text-white pt-20 pb-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2 space-y-6">
              <Brand dark />
              <p className="text-slate-400 max-w-sm leading-relaxed">
                Soluções de crédito empresarial com recursos próprios, mediante análise.
              </p>
              <div className="flex gap-4">
                <a href="https://wa.me/5561947573740" className="p-3 bg-[#071846] rounded-xl hover:bg-[#123065] transition-colors border border-slate-800">
                  <MessageCircle size={20} className="text-emerald-500" />
                </a>
                <a href="#" className="p-3 bg-[#071846] rounded-xl hover:bg-[#123065] transition-colors border border-slate-800">
                  <Share2 size={20} className="text-slate-400" />
                </a>
                <a href="#" className="p-3 bg-[#071846] rounded-xl hover:bg-[#123065] transition-colors border border-slate-800">
                  <Globe size={20} className="text-slate-400" />
                </a>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-lg font-bold">Institucional</h4>
              <div className="flex flex-col gap-3 text-slate-400">
                <button onClick={() => setActivePage('sobre')} className="text-left hover:text-emerald-500 transition-colors">Sobre Nós</button>
                <button onClick={() => setActivePage('faq')} className="text-left hover:text-emerald-500 transition-colors">FAQ</button>
                <button onClick={() => setActivePage('privacidade')} className="text-left hover:text-emerald-500 transition-colors">Privacidade</button>
                <button onClick={() => setActivePage('termos')} className="text-left hover:text-emerald-500 transition-colors">Termos de Uso</button>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-lg font-bold">Contato</h4>
              <div className="flex flex-col gap-3 text-slate-400">
                <p className="flex items-center gap-2"><Smartphone size={16} /> (61) 94757-3740</p>
                <p className="flex items-center gap-2"><MessageCircle size={16} /> contato@hubecred.com.br</p>
                <div className="text-xs opacity-60 leading-relaxed pt-2 border-t border-slate-800">
                  <p className="font-bold text-slate-300 mb-1">Hube Cred Soluções Financeiras</p>
                  <p>CNPJ: 24.261.708/0001-64</p>
                  <p>Brasília, DF</p>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-900 text-center text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} Hube Cred. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HubeCredLanding;

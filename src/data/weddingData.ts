export type LangMode = 'bn' | 'en';
export type PageView = 'invitation' | 'schedule' | 'story' | 'rsvp';

export const IMAGES = {
  medallionBn:
    'https://lh3.googleusercontent.com/aida/ALJJyrBrqvtkGQHqtEAZClP9MdmFMmoXV7uBcRcD4zpgnSehcoH40jUU20L3dRcoZm2cVwxmbnKEdzqyV76lCo67l3LMum3nnvGMVvXhetuSwMWZwYEI6aw2_tQKOn0jiAFFjJqgjLidhTpR8vx_FV0SZjB5GeYH5eLdSEw75mc8IHa9qe4HNq0WGsTl9oOxbZs568CZ3wx-KaytGxtKrtXrDmJvovO4hFRpn20pW4JDm4zK3gDz8cKTYJAiU8P7ubd6-BWnZA',
  medallionEn:
    'https://lh3.googleusercontent.com/aida/ALJJyrDmG4afljwA81iDa7NKyV-JK0aibTYszHThj-rdNLLosbf55InA1Z-WlTL8E0MYqE1wTaZqcUHX8rWWAdcp_LRFaFzJaY_vANlXI55oPGuZFQWJWvUcFNU004wPSf89Vn84R6EFux3V8MATYlE5VHotNSj7QueLiB5bi2gXyaUly5N5D94_VdiG1ys-MbMj7Oq-XOkTED7w7E5nUc5EOxfeauVMsWQ2ovxV0Ru-EOK-Q6fI4LGpgZmTFQVcDlE',
  mandapBg:
    'https://lh3.googleusercontent.com/aida/ALJJyrCd6IKf7EH-K7mFy9xKeqAdG0Man6g938Oy1IDOzKuoWA1BYTrkGolwJCJn_5kQ7jSVQyuHo-kb9gTM2fqL7QxNbzqKGPlzPvxdSP8RdT5ZbP9-NVk8qLzCSrNMEBQ8AZmUnDRi3GDy0ptKbk268ucJDnVljR5k339qnnLzU-NGK75zUOf-NHITMQavhePcklTr8ZozM-auSXDHeFbQ3lhdx0Hyr0psS19V2d9yEgHpdSgSVEj0El4MkBXS',
  pillarLeft:
    'https://lh3.googleusercontent.com/aida/ALJJyrACAN0Ia_k9fV565qsWqtoviwX6V6Svsx7z22z-YQuLMv08cdlUiJ_3gRhbg6QJ1oycB5_KQN4PqBkkAkauEoSSddDPhKGrhQ_JNBcBbVmYVGqFi9Nd_zP1IvRT5WzpK640qauEc6TOyCO7ouuDGcHa7izHjiDv1YcAHtUd38qtafpxElPVFSsVgFkJxzoS0u086IteKD2VW_DvFxanXb30nxiw_M89eQXuRjtKlWNk7Xkbh6HmN2ViFXKAHLsdMhyr-NoZuDmqAl0',
  pillarRight:
    'https://lh3.googleusercontent.com/aida/ALJJyrDWv1LSOQlm4eSKOZyinr-ZIDWeUa9xwe8pB46ovL9tkI3JXjJzfPUZPrK9eV32ihmBPJgiWCGQuMxC9eWteJqJzVYnBev4_1dbFCo-eHKxy2ObtdYomu6NlPwb4xE0gdSmGBeOI9RJAY9DxFmKtT3to5ky1YZ1X8QmtQK1_dCh9wabvEkYzrP80hk0pCvWNm-cLtV5gY6jw6VOw7AD4KD8PsrRCjkfJWsBYYmwsRONv_lE2m6Qu8Hao5Cob3q6vsBMYXdrD86c26mHUA',
  chandelier:
    '/assets/aistudio/bacd43dc-ce12-405e-ba6b-7189c591f437_8ec5c9ac.webp',
  butterfly1:
    'https://lh3.googleusercontent.com/aida/ALJJyrC3VnQjBGUJ8deekmdv31UCg9JofI0gnnwoTu4E-f3b5tnXjXbxPbuutMWhtvhICMdfJ9hxfEDurz5XXTdQiuvy7wVAukOUj-kiG4ze0fRSs5-yO2ZhI4GajcKaFdJsVNa_xhMUUPNjebE1eb5QBDWyAWWtzVLz6tIMTHDYfHWN0WeClYAAtGLr3NLDOpBBTxQal4iLrp8InKiAhPvhWlyybgbq63YDmFJZCgyeVPSA06HxP8xv',
  butterfly2:
    'https://lh3.googleusercontent.com/aida/ALJJyrCGFyemmSW0xRd5_BXZ2N2ebcgtRZsFrl1mNcN644J_Q79kiB7MfQANI6-0fDqK8f_oFENzJo3v3mFBQomBQ_KvW0gdlXswzOshSMc8ZbjfCGUkjGrXHuHlQyMy0zlLCNZk0i03Ky93-H5bm5kFh8p97cky2Hp1rfEzDHbOKECeYtXBN4YmDFmlZRy2Imug4i3Da08WERZe_ukD_XERaKDMIEV5bNuMi_54YnZUWIriqPfZsDvm',
  heroCalligraphyBn:
    'https://lh3.googleusercontent.com/aida/ALJJyrDheDNPdZ81EjaoZG1w9SH9MygEWhfOLV2pMd2tffSiqNrukNX5WDbZBtdMzcyXfjDFW6OrdO-yw5VX8KDhwrDTVbZN5bIJOh2UCRJ9707FFu130tbbQr8btu-TKB5hmZSI82X2Q6bBujTPPm89oDG9pNO2_r5ujyHW5pvv6JpbFp-KW2UG4oK7xld1aqEg9N4fa4fOPpdzQ2hmdcujwqVr9kIK0SocyowCvpWbzFaiKYN5G30qoKu0IUHT3HuLrazx5sTC5lYvDL5nGcmR',
  heroCalligraphyEn:
    'https://lh3.googleusercontent.com/aida/ALJJyrDt89MfhdTU1j_WB9SjTvJLmrLVJQ6SCEht-qGS26CHxL8XTHkmI3ziNdzxNjWpU8fg9M_SNbWUW9eIDRqDsS3d-JQ6-Zsj-OWqiDm7kczx_bdVZ0a7VA4fhjB3GCiLIBckscS8EJpdGgE-gVAeW39-nuR9iS78xx0PfmecIv_LiHNOKRWXhdB7PJi3iu-jtEfWvfKQOUKVyNxuG8KjyfTmrp7pExsDlLAr73-FD8CQdjAJ44qjLlnVGAcJZF66deF7YJQvt4qihH8z8foSUA9I',
  swastik:
    'https://lh3.googleusercontent.com/aida/ALJJyrDroPR3s8AeoC6Bpan0uGaIKSb4awOf4Amu3KMasruM0iwgMlZVfLr_4tqxaeoH13p5oqTNn4taFG2gkUpiv1zu4kmGPCiPOI_yRFt9uJL4tc5Z_b7kKBRra-H960XasmM3KKt6moP5TBukacGZL2RVR18AuoBZDZ2GHdLdCo1uohaWZ-LKvdLni8vq_uEeCQCdJZ2N0Buh3XC5SZKdfQx6PIpfqPe97e17DCBpCwdmbng',
  topor:
    'https://lh3.googleusercontent.com/aida/ALJJyrDB8f3XGJTV0KIfSkGzDUiQ0s0nhIWd4YSLtddSyDbY6aUNz36VV7u78--VkEUGSnoT2ZgIureccU_TRdKj2tUt8i14ivBpdEZp_tZpmkrWCdW38J2TkmpISy3HY6J9pRW0-v7iFYyrOCJkAHCvQL-KW6ewB938TeJvWXokwfM4kmtnDA26pU6PPOqv0mZ2J1v8hTPa9lgjX_FwcauZx3BXNAXU_TX81O03RhTij0UQ',
  groom:
    'https://lh3.googleusercontent.com/aida/ALJJyrCAly6cPJlN2iDJBNSTXf0SMaaMq1k14II6kSOXUiZleCvLBBHZwCavhlNOv7IVzYjb2DwMJ--ShOz_Rly-qjDz56hOWfqunElAtCETBj23bgYN6ELdclkUUOMe_TSLRB4ZbogjddUvnDO-grzk2tjhP8E3s_X65Ur5JmfOM69-Y1EFlOhdILPSeZzv8-ZrjhqCafxHbHwH6KUWSuyrz6lW1JP_aBuQzA5ZyGJym72QeC7CgyGM5y3praUE',
  bride:
    'https://lh3.googleusercontent.com/aida/ALJJyrCyzquiUMGOmJPZdPPVz_sYl8Kdw7QEzcrpLzw5HPeIfbKe-5Mrwf-R7U8ND0yjODOZHcgsltNdDJubUadiq_GnvkJ919VcL9vS5O_eCEIRlzB0LNwfHGgguMZSEaxcgr_BZKNVW3Q8doJn0fo6ILRE3rCyMsbjA8XH9hZrHYz6_N1wZ7N_7bIlddx1hFwYgvU8WQspswlJYOEyfQycRaZFur7hq2Eq56cMMnFHKlvlKcg2ylvng4H-3bMf',
  ornateLabel:
    'https://lh3.googleusercontent.com/aida/ALJJyrDcvokLeoMOuwb2_wcAiZX3lz1MY5PAIlF3B8nETWNjz8-IGLVYM-QzNGs0nQW-dx88uYhP1SjRdIg8CMjcFeNiTm64-oX0haNMzXVcGzVguLPzjZVWeFBrZICtWrLLQzoNH4PMv21qOaG_5E4v40hqbWpcwumkQEAymqUPosNjHHvqyaPjUWmvhCaAh61Rf6mVs6qUBtZggF-EWCVyv8mhGaTu1UAod17jgTFB7V6xXGIpmFBMqeM6PoipxZ8jpBzvy_hi5-SEfQ',
  mangalKalash:
    'https://lh3.googleusercontent.com/aida/ALJJyrBJELH7CDdJYwuQJo1L2kvhqnF3xPoZfJbmBdVQBVM-zgszz7meCmgDu_CbRxwUOYaxGHb1NWC-o7hmuLE7WIGL04GSykTUQW_llzmc6BSxAlfASaOFyOX82cff-NERH-0cEBQBni8VH3ZinGJTBH6tUaH0tr9P19bJD4HxYYVNy4dgFsX-xSugjDaIhTFMKlm1Y5MBw9S49OVmPe0yItPd0IurfIslsG7fLh27GaRUjM_iMRhF0Arr',
  sindoorKouto:
    'https://lh3.googleusercontent.com/aida/ALJJyrAxehQCLUkoCufOEihDLKmEk6Eh8ugrP1aF3xn5dSA96OoyvxazMy2ciDJ_LiqHRb6rXoO992DP9_hgTwhnDsLD8_6v34S-0plWQ5wOl4ATmK5yQmIkCBH6vPY-41V_Fd-tFRbx5oPjFtAacHd0mLuEyGyC-6VrBx7sXRahyF_3_DBsj-bD-RvRbaGLKipSbM2VSWIVCGidu2lgIWoDPOKz0hpUAsgiUTe6QjOJeIQ82KeIuCz-4Ndc',
  palki:
    'https://lh3.googleusercontent.com/aida/ALJJyrCXxbsohinJgfZ9zQwK6bhEQFv2R3Ft9ISaWCWT_TwD_-5iyqYnXXn-7aLOGdpKV2A-Yj6NkoX9ltIJXqREtvAyQt9R6djezUoZQgcmHqGRPweiooQmwN5pZj-5RirHpIqBzpLzxJu1loCjRNrmnA1BBqxkx_GjfSz7CxNPQWyy44dVuPtjcAVZEeS4IImXW9TF-swtLaYQQXLHtL6NRGsUT_AvaSvXwfHzmwSlOQjL',
  pankha:
    'https://lh3.googleusercontent.com/aida/ALJJyrD3vPcJHjR4Smts9bCv8UlTLS8BG_kxuvhgHJeO_4_cXzowQW4WsdHRJXomi40MCwFuqXOWVAa0Q-aCVoorkWpLJSM03aFmazp46X04yD0IPNYNty4DyoQotTgPdKHSHrRAHtODg1nA5_X-jVS36vxEq1fWiuAkwDYXf_IiP7zPkiCnH95DsXg_AvTO2L3l-kRNMAh8FwnDmnBlY63DodaV-e0scSZvYvedcNsvNdzQ',
  templeBell:
    'https://lh3.googleusercontent.com/aida/ALJJyrBnStjC-S-EXo7ANKh8BFMMKcBF2C3O8tLf4hOm-d61LML-FiDgcOF-EWuUeqGpO2VHOfvdUUx4iXiK0vCVnKHLdkPcmfxTLciXRh_CrNHVgnH6znu0iJK7aMKtGsgd1fkx7-jDpheDFAIbMY7YL2WYhfXRsCuHN7lUz-pLiz3as9qywjqUx2CZ-i_gooU9tnCoUHVUk6u4pu5FJB_kjnT8HGyzCIvE2pMJYPwdTsn7R797cYs',
  diya:
    'https://lh3.googleusercontent.com/aida/ALJJyrDEdyi8uL5qPFGzIuHTHMxMicSROfoSO_MGoIb4kVf9C3ZSVsc5vc1HoyUgBsbGSXea6dtzAH_aoBNJ0i8t6lhC2maryrtutymjYGwoHC33Y-qays_NaN5DFzDYegOZ5NmJHpwmwytny_ZexQWO88bK8H9vNboVhHPmbAPn9xZzyMtK_bsFR4ZIcrj469moEFvZsk-WV8WlorZbeMYTHsuUq_Pin6umm1PaYPkA9bI',
  shankha:
    'https://lh3.googleusercontent.com/aida/ALJJyrC3ABRTHI1emWWPFX7EgqMbR25ExQsD5ki-amCR_eGIhsypCJqEC2Jao8P3V4Peg2RArADTy5t-244km40h0Mj_eoWSCsl5vNyRU4BzYTNzV5gQxTGPZiGK-t52RUd_0wRwKVbj5sG58AQqCfVH05P1Ml3O04ZfKPFNpT6fWpG494JKaGLuksVIKG78by_33gpCcbh3OlYri-oVpeZ6brK6xR3JwzgUhJoFfrRxMRbYd8U',
  sehnai:
    'https://lh3.googleusercontent.com/aida/ALJJyrBJBkJt5ERS5lse165JEBfahVzPV9bz_kdikOenCamWVZVM5f8LZmpM3ZAVOIqGLe-bRu82DzZJbLrE53mbcKXhbWtyg8KnbL97ErfJlqr_b7EWO6Rit9fPJpueZ4YYp-PKSPXhk0sQBVtWkJlBXQBYV2AdUcJG-Jw2x9PM4kh9sXravIimoB57dhevDflxLP8lHRtAM3c9nWfwR74r5n9UlSlSL8YBnByYpEtrnpZF',
  gatraHaridra:
    'https://lh3.googleusercontent.com/aida/ALJJyrDfaortBspTpn2c7GndYXVmQcEX0RsjmAB0frDuufGPtv6X37BbHxYF477DZLkToKvmn8hCP1ZKiEV2erisjZf9aVZk1fm0pgOE33DaQx0PxIkgSsgwPIOWdW6Evx3uQ4rI3tbMxvO8MDo7VQtoJXK8r8eH4v4k9ih2NAafzDgZxh43Y_5gmnWVfqnIGjQFH0Yb3gVM1HnF559eC6u_lsf_arS7VDPV8LR9o4_wZAf1V5YlVCzlJD8ZzsskmSVsmD6O6rYN',
  shubhoBibaho:
    'https://lh3.googleusercontent.com/aida/ALJJyrBstOL-rmH400pOr-prW-T4XwuZrnxHf6MiYPpFqLsRSQpMUJcPO4dexmLX7VymHSA-djSV4b_Jzljtz-cB72vVQH3K0pqsAwgfME_MPkawhI9zZU2KsvESxoW9O2YuLX93CqKDNBbX2i_83Lsuv1gdKZfuokSUGPbjlYfJOHdNnblnNPGQkC9gl572SfszPvTCQAO3opO8yJGgAlOoFlEUzE53FJ8vfwKI4bnsSDT8Y7Ermjgn-rmI21nV0RG2RJsRVxFpFNz5UycWIG65',
  boubhatCouple:
    'https://lh3.googleusercontent.com/aida/ALJJyrBo0FApYAW_gyujPWUzHP64Ty4fGLqDEauXijh9wGYugPinJTNpslwZh9pNhXQExCDrUJ96IWuLLGcMWwKyXyc_oM4ey-cqLW_ybtLAFPs_xfGRm1MnE1zRCa9naM2yw9t_fokyCpYkbsSUcZ0HeptiorPq2a0bV6bB9k0USJjGLlkDXqxn_Gm0zDDtObtklQYx2xXij6ufl2ojPQC2oLYO1LgdY-o_YuF368b7zPQ6qB4dsQToU3bD3OGQY1ScuPwfmYrApg',
  kulo:
    'https://lh3.googleusercontent.com/aida/ALJJyrCqy2nMXLZig19WpvAEmy_SiPu5N_vNromtHXCizTe7GHv1Niypag7z_I5chTOImuD_3d9VT52Leav20AhCiCOZB4nODhxPmGOK6F8tZNnaSy-uuES-2akzdrveu-SA7pwQBrLuoykiMBwlcQjUQAUI4iuLwVRUF92i-6A886FlPbKGybzKNQMU7JtPx6YuRJW5rvOhzSq1mNVkpJk8r7eHCs8XG8s_OTg9_5A-Y-Q',
  gramophone:
    'https://lh3.googleusercontent.com/aida/ALJJyrCPNdguXVL8yWJCYDMv6HluZ4ndFiTyYPBytaHhwHGkTzC2Xv7AqzXxJKOlaUxh7UavjNo2vS9h_1Tf0jC2lDhKLmw-XCbLpOsnbCgZe-YbEzJgZpNvxeJhXrtRPuVOJWaeSz1qGgPY5lE2oFcJBKJMO3rqbmFehI_qsvU991spHzMrHhJA7yI--d3GMgN6gZ6-kNrQPPrFC8thMs_y74p-0vpKzvjWKr60OQ8N78qzWeko0ok',
} as const;

export const WEDDING_SONG_URL = '/assets/aistudio/Khukumonir_Be_d2ab802b.mp3';
export const WEDDING_SONG_TITLE_BN = 'খুকুমণির বে';
export const WEDDING_SONG_TITLE_EN = 'Khukumonir Be';

export interface StoryItem {
  id: number;
  chapter: 'early' | 'celebration';
  image: string;
  alt: string;
  tiltClass: string;
  pinColorClass: string;
  metaBn: string;
  metaEn: string;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
}

export const STORY_ITEMS: StoryItem[] = [
  {
    id: 0,
    chapter: 'early',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD2GzNZnrac4LypUiJPJ_KfSVI-fiwZsxX0FhwpvEZOGWDfdBZqCcf6E22LQ_MjlCa0zspD6GRmqBQ6iO89Ea3c1wf5JTbTiSLHGY5BU5XLniwzgLGNfnMYV1z1XfxlSlAafVrDyJ8-XVOlqTLLPyap9wAm0N72xnDblevmucTdmnF2RhKXFwO6XI502j8mCZ9acJHqoHYvQsSUQ_0GKOE2-AIBrlEIMfWr5yYPlnoZ9JE',
    alt: 'Abhijit and Pragati browsing vintage books at a sunlit Kolkata cafe',
    tiltClass: '-rotate-2',
    pinColorClass: 'bg-light-secondary',
    metaBn: 'শীতকাল, ২০২৩ · কলেজ স্ট্রিট',
    metaEn: 'Winter 2023 · College Street',
    titleBn: 'প্রথম দেখা',
    titleEn: 'The First Chapter',
    descBn: 'পুরোনো বইয়ের গন্ধ আর রোদেলা বিকেলে আমাদের প্রথম আলাপ।',
    descEn: 'Old books, sunlit windows, and a conversation that never wanted to end.',
  },
  {
    id: 1,
    chapter: 'early',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBSQBGd40Af0PstW4wTN6eA4lMMzB5A5rWWL_HACeBQZSZxshGvcIRnzjSUIF3XKXduH2d1t5dBzafXmMnsmIxAVqYs4MqnwgCZFPGiBdwqzpOHJeQD-FewZ6EEtlKw0tkqCYM2KPJLkldUWD1IT7UNo2mbU2l7-6Q5E0qO54KeNUE_M7DpwVwAnEhxkYFuGBny6Smbhm5Q6eFXdCptoZMELQhSs25l04QNpTeIhVQfYg9d',
    alt: 'Abhijit and Pragati sharing clay cups of chai by the Hooghly riverfront at sunset',
    tiltClass: 'rotate-1',
    pinColorClass: 'bg-light-primary',
    metaBn: 'বসন্ত, ২০২৪ · প্রিন্সেপ ঘাট',
    metaEn: 'Spring 2024 · Prinsep Ghat',
    titleBn: 'গঙ্গার পাড়ে মাটির ভাঁড়ে চা',
    titleEn: 'Sunset Chai & Adda',
    descBn: 'গোধূলি বেলার হাওয়ায় মাটির ভাঁড়ে চা আর অফুরন্ত হাসি।',
    descEn: 'Golden reflections on the Hooghly and endless laughter over clay-cup chai.',
  },
  {
    id: 2,
    chapter: 'celebration',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCnaai6AckBD92K2C0pRsh2jGKdQ9My6gGZKtpsJfUbYTsVLqXlxUqwTGbKpaUlmZYXXSQMOxuuO15turxpDGooNTAw_dg1sJL8arAAtLt2hNncC3PWPZ5nCsTAa2Xi6PTsVbj0r84bNryhzntuxGNxD5Eh_MC9_wHQABX2cV1XVkN_TEU6Y4XcnVeEkYigct_XhUh_CZOXkKAOfrV2NJYyHpjK-d7TPoyrQhJhcNAKBA',
    alt: 'Abhijit and Pragati in traditional Bengali festive attire amidst Durga Puja lanterns',
    tiltClass: '-rotate-2',
    pinColorClass: 'bg-light-secondary',
    metaBn: 'শরৎ, ২০২৪ · শারদোৎসব',
    metaEn: 'Autumn 2024 · Durga Pujo',
    titleBn: 'আমাদের প্রথম পুজো',
    titleEn: 'Our First Pujo Together',
    descBn: 'ঢাকের আওয়াজ, শিউলি ফুল আর অষ্টমীর অঞ্জলির রঙিন সন্ধ্যা।',
    descEn: 'Dhak beats, marigold garlands, and Ashtami morning together in silk.',
  },
  {
    id: 3,
    chapter: 'early',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBeGe8lNj5Ug28L99tUc5MKsj_Fb15NXQ-z7sqXrxCAoUzvErEkXLzmzbBpATxWFJatTd5UWA4bISXEDjafNe7wV4e3SsfEzKF5OO8ZUljS-X4z9Ft0KNh3Jl7TprVvcXwLGvkhvnbuELQh4AmbgoA7BgYFNKF44NF6L5jiZ12juI3jLlf4xDiEHJt5pZZal49Uc3faToZ03dX2bR0ccWNYfh1MbLhPaONXw1X0g1OpT_c',
    alt: 'Abhijit and Pragati walking under a vintage umbrella in a rain-kissed heritage courtyard',
    tiltClass: 'rotate-2',
    pinColorClass: 'bg-light-primary',
    metaBn: 'বর্ষা, ২০২৫ · পুরোনো দালান',
    metaEn: 'Monsoon 2025 · Old Courtyard',
    titleBn: 'বর্ষার ছাতার নিচে',
    titleEn: 'Monsoon Under One Umbrella',
    descBn: 'শ্রাবণের ঝিরিঝিরি বৃষ্টি আর টেরাকোটা দালানের নিস্তব্ধ বিকেল।',
    descEn: 'First monsoon showers, arched colonnades, and quiet promises.',
  },
  {
    id: 4,
    chapter: 'celebration',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDZOhyonC-ZVyh2tinGD_yTgb__D6jqM4FWWypZlNN81CJ2a-UQ2X_sGyo3g6s16DL4pnFnhQa849qVQB-mkPfla2HObakzkgwqsj4Q4GxXK8bKL5XoEFU3ljrElpwaK2TYeWFFN0hwglvEPtRrrsaPDKG47VrSkOcYI1_DbQ9wKP6IFPAJIp3x0nxSxmxEvG1BDxcixqwmd8ymkd0T92npgt5iHia4GPrG8xXhpqReSyc',
    alt: 'Abhijit and Pragati during their traditional Ashirbad engagement ceremony',
    tiltClass: '-rotate-1',
    pinColorClass: 'bg-light-secondary',
    metaBn: 'অগ্রহায়ণ, ২০২৬ · দুই পরিবার',
    metaEn: 'Nov 2026 · Both Families',
    titleBn: 'শুভ আশীর্বাদ',
    titleEn: 'The Ashirbad Blessing',
    descBn: 'ধান-দূর্বা আর গুরুজনদের স্নেহময় আশীর্বাদে দুই পরিবারের মিলন।',
    descEn: 'Sacred paddy, durva grass, and heartfelt blessings from both families.',
  },
  {
    id: 5,
    chapter: 'celebration',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCezpeAPj4-phjJ570aX6lOoQcgkQhFB9m2rj9TNkpzNLrZ7MWuMCA_pcvBIx3QW8MGOpioy-gCgKkVrygpT0QeD4j4SK6t5u7CvxQkMr6zUTL9lR8B_qHbPokxoJ3_wrPiIj3lhQzAZ9oRhy59RmszC2Ru7HYGOyviX_IsX1WKniRxebAS_ihqtTEdEND6itGt0G2epHoCaWHZ7FEjLb88qL0pe5HdXYeYF1Mi_NjBQYU',
    alt: 'Abhijit and Pragati in royal purple and gold ethnic wear in a heritage courtyard',
    tiltClass: 'rotate-1',
    pinColorClass: 'bg-light-primary',
    metaBn: '১৬ই ফাল্গুন, ১৪৩৩ · শুভ দিন',
    metaEn: '1st March 2027 · The Big Day',
    titleBn: 'চিরবন্ধনের পথে',
    titleEn: 'Countdown to Forever',
    descBn: 'সানাইয়ের সুরে আর প্রদীপের আলোয় নতুন জীবনের সূচনা।',
    descEn: 'Ready to step into forever beneath the chandelier-lit thakurdalan.',
  },
];

export interface GuestWish {
  id: string;
  author: string;
  messageBn?: string;
  messageEn?: string;
  messageCustom?: string;
  accent: 'primary' | 'secondary';
}

export const INITIAL_WISHES: GuestWish[] = [
  {
    id: 'w1',
    author: 'Subrata & Ananya Maity · Kolkata',
    messageBn: '“অভিজিৎ ও প্রগতির নতুন জীবন ভালোবাসা, সুখ ও শান্তিতে ভরে উঠুক। অনেক অনেক আশীর্বাদ রইল।”',
    messageEn: '“May Abhijit & Pragati’s new journey together be filled with eternal joy, warmth, and blessings.”',
    accent: 'secondary',
  },
  {
    id: 'w2',
    author: 'Debashis Pal & Family · Purba Medinipur',
    messageBn: '“দুটি সুন্দর মনের মিলন চিরস্থায়ী হোক। শুভ পরিণয়ের অনেক শুভেচ্ছা!”',
    messageEn: '“Wishing the lovely couple a lifetime of togetherness and laughter. Heartiest congratulations!”',
    accent: 'primary',
  },
  {
    id: 'w3',
    author: 'Souvik & Friends · Bengaluru',
    messageBn: '“১লা মার্চ সন্ধ্যায় দেখা হচ্ছে! খুব আনন্দ হবে।”',
    messageEn: '“Counting down the days to celebrate with you both in Bathuari and Mohammadpur!”',
    accent: 'secondary',
  },
];

export interface RsvpSubmission {
  name: string;
  contact: string;
  attending: 'yes' | 'no';
  events: string[];
  guests: number;
  submittedAt: string;
}

export const MAPS_URLS = {
  wedding: 'https://maps.app.goo.gl/7XZrxs1sricbrehJ6',
  reception: 'https://maps.app.goo.gl/f6QwSz4ywHP6DAEF6',
};

export function toBnDigits(input: string | number): string {
  const map = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(input).replace(/\d/g, (d) => map[Number(d)]);
}

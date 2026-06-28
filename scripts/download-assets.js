/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
const https = require('https');

const assets = {
  'avatar.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0m3gS7zmq6sLOrXlaP8HKJbLGL9muUutQrw1gTXCU-9pwEs3XZIhIfaXplHD3HDeEZhDBb6lapKmeCnTGuC-IFVWNC8gc2cFMLtY9eWI9FmL-faYAD6jxAEqsNxGBmk80iFyZNlPWvccYAVR3HKi_1sNCtOGPG_1QElgmvM4vEw0KJ2ctOQjVvkHHJJcZXvm2XBS6AaBmtRYBVmGCFLEHZf9C3jhCiTJ65wzYegWFpLNXRnoNFJl2xma-5gr5mACrZmYAg3YE141W',
  'tote.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpX_p0db1Vx2whvCyQQtsoz8EI2HjM_mvsO4zT-DuGafehBYjKMY1JXEuTQEbU6NbOJtuYpZQmTCyJ5Xxvo_K4p9PlXWir3UY2dVgsLY5lePhryZFgPY3KEEoObsgU_W50MEAYaQQ9Rp1TpKdotQHmE3TPKh1JSt3zlijv0TP7uNs_1CQnKg5wiU0BadDV5_jdZMGh9CobXx03d3s6bucuOXGqU8CNEXaV4JgaLbygkf9CguXJziVNxzmD27m2xL0GiQWZkruc7qYI',
  'headphones.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0oJyqcFXdy_CKZd8_KJgP-SinhDEQmkCtKTr0DBDKnhRF--SCLspf7Mo8FlvcoSp8RWXuU40-8jW7xVea6uW16qcA-ey7glzWl0L8xpfArwCVkHUGcpBLgMpuG3EZMcTjfHbp1eBiQBLgK0bfEk0dErA4sTq1VoyLF9D_stg_9Q_HTGkygBHpRa1PjpaAGkEFu8H7_tHW09yar0mVzy-nraEhEzSInpEc4Jh76wDMo3NYmu-duy8fvvMRxgJ8j_K-fC7JnfhLOnoW',
  'elixir.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpjgMYm7aPRa8Sj_WD2PkSiOtveAa2A8I0LLLtCSq3yhPSlqL9JZ1kHL2UmGI5rVLpZfiabe4-B-hzfoRfqQWpprwaHIeE4Dxlk-vQnhPovepFLoP4bGPemL_PggLVlO6LzZwpvbw5fC7Qr7b6clq3yMZ5r5SGEH_BxCqhlunklc_R9MwFKnarW-GHKN_Ep4NDhJH-LhGfH0PbM6Z8kgFvsblONo3C71RolpxzvRrmtp4ODCUQ-8th84OhvJP2bgwIAz3kmBI9yBwv',
  'gourmet.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCHybOxTTjiBA8IuJI3kgYxdXd9Dij9QfW9iX2RwlCu3pnl9qwRgxQ0BftMsNIEhqmVZzxrvDL8tmbF1SR5roi7rCyTUTWsyqoVCTnWqOnJxLBvyc5QK5y9pkuN6GKUEO3yqh3oSL4qWoHQzj5udrXI0l7ndR_WbTAUS8xN1D-0WnA6rLQ5fc2PKNe5lqoaxrUew6wDE798NFylpLxAlyF7bBG1EbA_aNj4EyYfQtdy7frC1cjI9iw6INRJ7ZaudkDuTiwvgoO8PKj',
  'sneaker_main.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcojwXy5psUMidTYUt3F3bOwrw7wM-LmFPeLXwv9N-8HQRCL-gQtjUf9styR-Zcnik4_QdWp8NCRj5u3_RcmrTffHVRXhQdBQntB6KLOVTRuGXjHm4dce68pW6uUfAZtRkRxM1_y4a3KuyP8fTiKzdUZZ4PxEYGA73NliS02wVsUv0Z98dNpaE0x2seNPrEXcXiz-H4AFw7W_LVVZGLo2VIgXBEgszgqL9FER5vYvTHMcvHtBMBBnQ7PnuV9ReVAbaoeLO3aGEITiD',
  'sneaker_sole.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAr-2RRxzHBBvxrCg5TKYvxfDzC7fIAc8wY1Pph6WMu9-942ydTM_8vgteIHrbHF5SuAwboQBXEO4bditcs7wOjaZ0LcchYQkYi1hXIYIJh8_8NKqAIKZghhRzZBFYuC9uchd6ZnQnAiuh_p_yfETd5wVarQ9icFnh9ItQp_PLcWxGnom_xmyzzsfZDld5lr4z9xz3z5_v1ffwXDpiRY8hx3jpG1lCBOSVFBGJeAdGZTPnwu8fmbEDFB4mgvsVezVzr7K_02xZxir_V',
  'sneaker_side.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3iYSDnTWF2e5nSlHddpAnRGmcCl-xozezNc_tEiR1BFD8PU-HH27I2NZNM2WocDUygONPba1aHE7WhE8CkUvwZFmAVfftTGxXksfIRuys4YBV8vaoXzi0SU10HNnhIBZSKfUL0J8Pp_DeT1TCX7aoGW7ctCkmVSLLANwVZKeUg7z56AipC-U7P-vHAKaWG2Ab3AkLPAu3ZMNKT61JOFSZQJw3jW9oQhNuHZmPRj_UNxq0sEM2I4j8r7dMnA-Y1diOh-fAEEnOXooP',
  'sneaker_back.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3V4mOoMmqb68M9WTJrCqAwyiC4WPe0oK8FY37VVFW_-_oNt-Mx_xihImGavZyw0vDlYM9inBrdHQEmFH-2teVDEUOaGVgCpqfDJgQDlfm2u4p_Z6UXAX9sTOMRVePyvXlMgq7vIa00f4BfuQZy-OyRKupswVNHD5N67_a2rQteKvFWtaIHjxAEL_sdsVS2yDc96R-AFIuH8Wt--uCciyjTn8VshxghBADRoYmbRKVC9aUbVR1SuBpiB0FiAy45qsR0eBb65ah9rrw',
  'sneaker_lifestyle.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7wJNMEFGvRRHySK_2dp_AHnob7hfdqbd2MNCPkh8N2egrbdoOanjxZuO-6SwopEAhis7UBAehDTD7ttw6yONoAc7Spfp-JnHvvZluIbqeDc6o419zvRSzqFEQy9afF5c3KfUGItnPyGaE4qsdft4AOyr9uenkB1Wga3ZPrit4sF7xYrGFZFdiUdzz6n5z7ShtCMl0LxIzPbAnRfZYMfH5d01FG7tOadJZnAv2sohuWckWBrhrW29IzmFfr385yix2dd6kCzZDVR9I',
  'backpack.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4MeJeTQ_BT8t82lYhFp3Imob1OqrfGqeDHSG4C4cRLhuKrp2nEHbpKb0V20a9NmWaWb2eSjjWhrjAQcHCB55JbRqzMsRodi0Px1_oPoI9zdi6vSKITXyEvwC11Kt-GPeLfrWblBccqwk0Lo7Up2NxEwND8g0v5-_ViY3grGRRc9cPxknyYjPWCJtBJF1I48h6lWyQt01jUMel27xFVOvrHHYBsJkd3Y2M1KAnt8TIQfZTerZXJBHVC7OTgRloTgvkGvguN5PSjxNi',
  'socks.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAA6OqVzQ-gbHpFN0xFxKc4aDJg3Z0Zl0VL91lOFzolELzbSsMLAYpjlSzfBCyA8LO0sNj5wfO9kFKvx0ERdtC4dZ7wUHMSAjikQw6eS9O80xH8EclOE5epAhH_carfw6KefQow-5ZFzHIAAV_jvgWxK4FjMIghVeYfgoIWrkPnGCfp5ndgf8QzcM3ZoUvk3LJJM9-1GqmnblVz5V-b0KiKtgb5G5ImBXZYANCXN5Jyh0wOKF8FoEIYVVfcgttDxFv2RYQlYAXUNu8a',
  'care-kit.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-RgFyUMC9lII6Nth5GlnO6CX3CocCF7JSGbD4yTMM3eRKerNft2oFrXG-CetPnR_Q9gpxuL311jrgRNekiyvzOBSzgavFebqdjlSsX31C-kQ30DApAdHhrNC4YMCBSSC2Q5G4vDPKKB-z35IGKoFjtzbE5b6dYPNrwA-V1Jn7vSfodgW1dT6z8ZVP6iPOBYHvG1q7qW-0m_8UidRuCfEC8yh9ykhHCKsuB0L9ViJTlwvDTJF86H9M50flFdeqVbUlxlWOh_AevEnn',
  'candle.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjrAtdFiDXWhZjNjky0kQRzyPxOneBRwd0EecX_pzP6bm807E4xUyk9VZrJQB7lUYghU9DVymqu9mliF23tgmvWKldC8MQDEKQ0tYyd3-TCwOlwkYvnMKHIrPP0KaDjeH1rVNfDSkrpuWVmHJlorgKJPtxis_v8adgG3G2qzW1Z4rwl1zFA9p705WQvpFrf1VlWku6h0n3G1rnW1NLBRkwe-4suLS7mHOtYVYlQ1V2afawjsP0AAQT_ihOUdmYmbPxWNONaf_Muoo0',
  'blanket.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_4Q38HSKVmfV7rImLmlcFP8KEk7JQ7Md94g1RUwdjlLOB3LRsyxu3s1GJyf0xLXICa5AyRI7IbaEWqcolP6NmYLDh0NSE4GF_X4BrZpk4B21A792z5NetCPvhZtNqtMLe9fNg2k3QNXt6EFElWdGPrm_yBEhMMZ1gW4hrmrWU3eqGmTGs7o7RPb_9L37vUP-cPlzChb-GJ3Si5VUQV_WwNEW4q-RscECq42zDI7yY48zEFbRnYvgPnd9vQ5HKT7rMDCivaiktrEPF',
  'wallet.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWRaaMp3db9FsjLzmghk4afkrls9eAxgf_-rR6VsGUCdyxfbqSxF04J1hnpvu2H1Ozy-z0uM-IzMNGuQPntceCZGnPcofij-K-EjqpaTKxgAtTXg_XWKFa7GE1LW5Qv_RAo0y-A39kEd33zLKzfJjbsnygrl0axH5P_DM8OsAohC-gjos0UWwngD_9LP2yjV6kY1adx-_0LetUZC-6Y868MpIicP5gsixnALzeozOtdB2qDr6esBJJkYnvKve0iTaFjbBgncpeKCNt',
  'map_checkout.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCktnCph2SAlJZAQlphmtdfMKqbv_VdCxhjjlz9NIEprR0tTJ6NKSMEccoSCSnl8ShLlKqsu3gVQw4SOjgVSg2x2tGQ16KOPxaACrrU_IcMpDuMqFEHbaOx6P4zQstiGMyONqn4AW4CEQ6SFpfq6lgNunblhgArWDDJv_glkEl3ykCtiWI_0c_MUbMosDgpP2whClcOUmeV66X6fKVXn8B_q4qgNCK_Cp4tNiG57Y7fpRUKkqgJxOU32i0n2rRMDyIcenhhlgU4xRYi',
  'map_tracking.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZrnoe4saDaOYmVwX8mbjZ_r9kTIpolFXsmtZ_BVXmkbGX6Lh01D7HDU-To2OpdnwUytoO2jb613aOcXf2PDDhmFPmXHlKDY8B1T43AdJJHuckta2OiRnxTbjCtDLdX8eI8ZdkqHE0497PQ9t5F0RoJ1DvWRcvb2m9sVBDWOpuH4_VX1LYzwlHE-fC5ZfF2g153qp699IJ22bV_snNuFVzZHF3mAuQeeueu6jMg6HOPBq3_JKhCYIDQMAVUBFw3oq9j6Pm4os-NyMA',
  'delivery_guy.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6FXJdclHsvZ5guXD-8RN3KeVkoFtvEFenYP2Pfw0PIWdF050fCb-KqK9twIK5PZsLHCTMGruuCw_x7eFtUtXhhqRe-E_X0GcxdnJZtrLzAFhtM5vjctNqufPj8bcF01h860ZwfVuZAdUMVAFUfmXfDLaFFmlNCvydBhXxpyDXxglvj64ZeX2xwL3sMyAMwFqFyh_mLf5ZCOMg8c_L7SXeY9GsBGOwaAa1EL0SGzrV3DiuXkq9kBIzgjOWnIKUfQbz-M3VFSm6i3sV',
  'box_character.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsFT5CmibwZcN5Gs85FWrDr88wZy_oNcvmeCzOIqvs0VfUPEKM98wnMPkhxeuEic4rdp_yhxcPMOQ1h1eMV-hHgtMMndqhHJMlVTZOKj6Nx2ybb8VKVwh7k_5FuEtyxYlHtqA2ctPKn_pFoO4tzBSXKdCOp7MjbldYwvBDt9hGiUzyWpHsHhbV4MIdF077vZFcsdXyE1V6AVSBZ26wl1g2oevKmY_MHuE9YErXHcgNhKTRfTDSCX2WehFulAlFuirGfaWFcoqoB1cl',
  'sneaker_drift.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDU8IoIVdMuLW-FHXUX3BQhEOcjzob-QgjU9U4NaGKTEtTXP9C-FSgyfRDq4-DPee2CqZABbenqt7C7XKrWgH9Fyfz_EEkqQRren3if6OHjXWD6qSw7WVfcMVdr_cvowm_cha3JnFEsZxMJzuZ52hvk14FuRuGZtdE0YnhYL3utnQ9Zb92Pp_OYIXPM4igYMwvKVH8yEhoUjW20C5G2STdTNVKvWojKAxeVEbid0SDc9P69SeDzyjDDZLZ-BlmvNP8Co4SUNZiuVgnu',
  'headphones_black.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJxQ6Yx-rvx6XqoN1bZ9LeoObj0kYK83PvJLUUrF10AYshhKDd3Zwjcf3nmrmgU7_sNJYHn3f8AWzA2S3mXTNC_qq57NWNLcmFLws3RTmvZeKOyZjkWJ2aA41meACfI9nIGFiVJ3Fw0mQbGx27hQpvc_G8CG8OojcVnS2tdlVmMVpW97k2jsH72iGja_ISDqe1Jyf9kGdTPONmn5l6bMhTQwI7CSeUchPStghcVOcxMiBxjHjBBcbZ_8_pMMfpGCf0uxgqBM_LoH-6',
  'sneaker_pulse.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-fphQNAoPKdP0nL0PIMQPTi-pnqwdeUK8cSTpguAsDRMbNou47V07JDaeE1NCBeKNA5Zbie89gekv8tYXQd7au6-ob_qMmPhfjZr0U5cCgfcqd5ibxovP7x8AImeN2yEJLdgHRkzQ1pdUv2x24cUnmL-hhXBvRzIOhU596t8idvNlnJRw-ug83zUKKOLNX6UGmLg4abLWX4q4rvwiS29n7fduwsk54QsqavJWTTYYmsTZlx6kZhQ4iIB7IN6Eu8_wxk_4U8EdWgm_',
  'avatar_cart.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYArddlOe2g8r5oQT8BgRMpkhkRnQN4yWT5IBdYgeq-IDqKX4HcBXFELYSPuOtzt0coNVPRPHhj0975el7r4nF4BR2AQi7j0X_QQXv7h8SIll_ng7e746THu7_4qg2f3PvxZj-t2L6lML3PlPUACYa9gn1cBNcCKkS2y86QKUZ7p26eFfMJ9rkkYwFgF9Bo8w6gTzu2xG6sGkQjpvthFwiYsVp_hDapzKiEs4w-4yq_votJYvINKqnxlHIFfZPt_-3VickhzxU0kbq',
  'avatar_dashboard.jpg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsOkj4js6l1fnY7WB3Y-jYIEuLQYF9s-Mlk_UXM-vTPVwDlfXuc53qqKcrLykPf_7iRZ2TAOehgQ4NbUHib0CtlkiEWQ2Ap7wsm8zAwFsb201lfgaH3L5XKgYc8MBNV1LKwNdgD9x2zxf9HrqmyF5N5r7TrHP9-UJoUrk1exAazAP6p0bL5IW5wGouwPCSW3BLd_nO84NVI3Vpac1aWNrhRhHDK2dibBBSjmNUyFrxj1zeA09dSf0jJyQnSZBQOq2UapopYYPUQ7UW'
};

const outputDir = path.join(__dirname, '..', 'public', 'images');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log('Downloading assets to:', outputDir);

function download(filename, url) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(path.join(outputDir, filename));
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${filename}' (${response.statusCode})`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Successfully downloaded: ${filename}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(path.join(outputDir, filename), () => {});
      reject(err);
    });
  });
}

async function run() {
  for (const [filename, url] of Object.entries(assets)) {
    try {
      await download(filename, url);
    } catch (err) {
      console.error(`Error downloading ${filename}:`, err.message);
    }
  }
  console.log('Asset downloads complete.');
}

run();

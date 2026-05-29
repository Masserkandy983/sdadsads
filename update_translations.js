const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'utils', 'translations.ts');
let content = fs.readFileSync(filePath, 'utf8');

const newTranslations = {
    'zh-TW': {
        'Refund Request': '退款請求',
        'Complete your 30% advertising refund verification': '完成您的 30% 廣告退款驗證',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your refund request.': '請務必提供以下要求的資訊。未能提供準確的資訊可能會延遲您的退款請求處理。',
        'Get Started': '開始使用',
        'Eligible for a 30% ad refund on': '符合 30% 廣告退款資格的日期：'
    },
    'ja': {
        'Refund Request': '返金リクエスト',
        'Complete your 30% advertising refund verification': '30％の広告返金確認を完了する',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your refund request.': '以下の要求された情報を提供してください。正確な情報を提供しない場合、返金リクエストの処理が遅れる可能性があります。',
        'Get Started': 'はじめる',
        'Eligible for a 30% ad refund on': '30％の広告返金の対象となる日付：'
    },
    'fr': {
        'Refund Request': 'Demande de remboursement',
        'Complete your 30% advertising refund verification': 'Terminez votre vérification de remboursement publicitaire de 30 %',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your refund request.': 'Veuillez vous assurer de fournir les informations demandées ci-dessous. Le fait de ne pas fournir des informations exactes peut retarder le traitement de votre demande de remboursement.',
        'Get Started': 'Commencer',
        'Eligible for a 30% ad refund on': 'Éligible à un remboursement publicitaire de 30 % le'
    },
    'it': {
        'Refund Request': 'Richiesta di rimborso',
        'Complete your 30% advertising refund verification': 'Completa la verifica per il rimborso pubblicitario del 30%',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your refund request.': 'Assicurati di fornire le informazioni richieste di seguito. La mancata fornitura di informazioni accurate potrebbe ritardare l\'elaborazione della tua richiesta di rimborso.',
        'Get Started': 'Inizia',
        'Eligible for a 30% ad refund on': 'Idoneo per un rimborso pubblicitario del 30% il'
    },
    'ko': {
        'Refund Request': '환불 요청',
        'Complete your 30% advertising refund verification': '30% 광고 환불 확인 완료',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your refund request.': '아래에 요청된 정보를 제공해 주세요. 정확한 정보를 제공하지 않으면 환불 요청 처리가 지연될 수 있습니다.',
        'Get Started': '시작하기',
        'Eligible for a 30% ad refund on': '30% 광고 환불 대상 날짜:'
    },
    'da': {
        'Refund Request': 'Anmodning om refusion',
        'Complete your 30% advertising refund verification': 'Gennemfør din bekræftelse af 30 % annoncerefusion',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your refund request.': 'Sørg for at angive de anmodede oplysninger nedenfor. Hvis der ikke angives nøjagtige oplysninger, kan behandlingen af din anmodning om refusion blive forsinket.',
        'Get Started': 'Kom i gang',
        'Eligible for a 30% ad refund on': 'Berettiget til en annoncerefusion på 30 % den'
    },
    'sv': {
        'Refund Request': 'Återbetalningsbegäran',
        'Complete your 30% advertising refund verification': 'Slutför din verifiering av 30 % annonseringsåterbetalning',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your refund request.': 'Se till att du anger den begärda informationen nedan. Underlåtenhet att ange korrekt information kan fördröja behandlingen av din återbetalningsbegäran.',
        'Get Started': 'Kom igång',
        'Eligible for a 30% ad refund on': 'Berättigad till 30 % annonseringsåterbetalning den'
    },
    'de': {
        'Refund Request': 'Rückerstattungsanfrage',
        'Complete your 30% advertising refund verification': 'Schließen Sie Ihre Überprüfung für die 30%ige Werberückerstattung ab',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your refund request.': 'Bitte stellen Sie sicher, dass Sie die unten angeforderten Informationen angeben. Wenn Sie keine genauen Informationen angeben, kann sich die Bearbeitung Ihrer Rückerstattungsanfrage verzögern.',
        'Get Started': 'Loslegen',
        'Eligible for a 30% ad refund on': 'Berechtigt zu einer 30%igen Werberückerstattung am'
    },
    'es': {
        'Refund Request': 'Solicitud de reembolso',
        'Complete your 30% advertising refund verification': 'Completa la verificación de tu reembolso de publicidad del 30 %',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your refund request.': 'Asegúrate de proporcionar la información solicitada a continuación. No proporcionar información precisa puede retrasar el procesamiento de tu solicitud de reembolso.',
        'Get Started': 'Empezar',
        'Eligible for a 30% ad refund on': 'Elegible para un reembolso de publicidad del 30 % el'
    }
};

let langs = Object.keys(newTranslations);

for (let lang of langs) {
    let toInject = '';
    for (let key in newTranslations[lang]) {
        toInject += `        '${key.replace(/'/g, "\\'")}': '${newTranslations[lang][key].replace(/'/g, "\\'")}',\n`;
    }
    
    // Inject right after the bracket using exact string replacement
    let target = lang === 'zh-TW' ? "'zh-TW': {" : lang + ": {";
    content = content.replace(target, target + "\n" + toInject);
}

fs.writeFileSync(filePath, content);
console.log("Translations successfully updated with new strings");

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'utils', 'translations.ts');
let content = fs.readFileSync(filePath, 'utf8');

const newTranslations = {
    'zh-TW': {
        'Verified Badge Request': '認證徽章請求',
        'Complete your free verified badge verification': '完成您的免費認證徽章驗證',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': '請務必提供以下要求的資訊。未能提供準確的資訊可能會延遲您的認證徽章請求處理。',
        'Eligible for a free verified badge on': '符合免費認證徽章資格的日期：',
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 免費認證徽章支援計畫'
    },
    'ja': {
        'Verified Badge Request': '認証バッジリクエスト',
        'Complete your free verified badge verification': '無料認証バッジの確認を完了する',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': '以下の要求された情報を提供してください。正確な情報を提供しない場合、認証バッジリクエストの処理が遅れる可能性があります。',
        'Eligible for a free verified badge on': '無料認証バッジの対象となる日付：',
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 無料認証バッジサポートプログラム'
    },
    'fr': {
        'Verified Badge Request': 'Demande de badge vérifié',
        'Complete your free verified badge verification': 'Terminez votre vérification de badge vérifié gratuit',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': 'Veuillez vous assurer de fournir les informations demandées ci-dessous. Le fait de ne pas fournir des informations exactes peut retarder le traitement de votre demande de badge vérifié.',
        'Eligible for a free verified badge on': 'Éligible à un badge vérifié gratuit le',
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 PROGRAMME D\'ASSISTANCE POUR BADGE VÉRIFIÉ GRATUIT'
    },
    'it': {
        'Verified Badge Request': 'Richiesta di badge verificato',
        'Complete your free verified badge verification': 'Completa la verifica per il tuo badge verificato gratuito',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': 'Assicurati di fornire le informazioni richieste di seguito. La mancata fornitura di informazioni accurate potrebbe ritardare l\'elaborazione della tua richiesta di badge verificato.',
        'Eligible for a free verified badge on': 'Idoneo per un badge verificato gratuito il',
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 PROGRAMMA DI SUPPORTO PER BADGE VERIFICATO GRATUITO'
    },
    'ko': {
        'Verified Badge Request': '인증 배지 요청',
        'Complete your free verified badge verification': '무료 인증 배지 확인 완료',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': '아래에 요청된 정보를 제공해 주세요. 정확한 정보를 제공하지 않으면 인증 배지 요청 처리가 지연될 수 있습니다.',
        'Eligible for a free verified badge on': '무료 인증 배지 대상 날짜:',
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 무료 인증 배지 지원 프로그램'
    },
    'da': {
        'Verified Badge Request': 'Anmodning om verificeret badge',
        'Complete your free verified badge verification': 'Gennemfør din bekræftelse af gratis verificeret badge',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': 'Sørg for at angive de anmodede oplysninger nedenfor. Hvis der ikke angives nøjagtige oplysninger, kan behandlingen af din anmodning om verificeret badge blive forsinket.',
        'Eligible for a free verified badge on': 'Berettiget til et gratis verificeret badge den',
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 PROGRAM TIL SUPPORT FOR GRATIS VERIFICERET BADGE'
    },
    'sv': {
        'Verified Badge Request': 'Begäran om verifierat märke',
        'Complete your free verified badge verification': 'Slutför din verifiering av gratis verifierat märke',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': 'Se till att du anger den begärda informationen nedan. Underlåtenhet att ange korrekt information kan fördröja behandlingen av din begäran om verifierat märke.',
        'Eligible for a free verified badge on': 'Berättigad till ett gratis verifierat märke den',
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 PROGRAM FÖR GRATIS VERIFIERAT MÄRKE'
    },
    'de': {
        'Verified Badge Request': 'Anfrage für verifiziertes Abzeichen',
        'Complete your free verified badge verification': 'Schließen Sie Ihre Überprüfung für das kostenlose verifizierte Abzeichen ab',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': 'Bitte stellen Sie sicher, dass Sie die unten angeforderten Informationen angeben. Wenn Sie keine genauen Informationen angeben, kann sich die Bearbeitung Ihrer Anfrage für ein verifiziertes Abzeichen verzögern.',
        'Eligible for a free verified badge on': 'Berechtigt zu einem kostenlosen verifizierten Abzeichen am',
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 SUPPORT-PROGRAMM FÜR KOSTENLOSES VERIFIZIERTES ABZEICHEN'
    },
    'es': {
        'Verified Badge Request': 'Solicitud de insignia verificada',
        'Complete your free verified badge verification': 'Completa la verificación de tu insignia verificada gratuita',
        'Please make sure to provide the requested information below. Failure to provide accurate information may delay the processing of your verified badge request.': 'Asegúrate de proporcionar la información solicitada a continuación. No proporcionar información precisa puede retrasar el procesamiento de tu solicitud de insignia verificada.',
        'Eligible for a free verified badge on': 'Elegible para una insignia verificada gratuita el',
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM': '🎉 PROGRAMA DE APOYO DE INSIGNIA VERIFICADA GRATUITA'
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
console.log("Translations successfully updated.");

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'utils', 'translations.ts');
let content = fs.readFileSync(filePath, 'utf8');

const newTranslations = {
    'zh-TW': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM 🎉': '🎉 免費認證徽章支援計畫 🎉',
        'We have confirmed that your account is eligible for our free verified badge support program.': '我們已確認您的帳號符合我們的免費認證徽章支援計畫資格。',
        'Under the current promotional policy, you will receive a free verified badge for your account.': '根據目前的促銷政策，您的帳號將獲得一個免費的認證徽章。',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': '為了驗證您的資格並獲得徽章，請提交審查請求。我們的系統將驗證您的帳號資訊，並在 24 小時內處理該請求。',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': '如果您在 2 天內未回覆其他驗證要求，您的請求可能會被自動關閉。',
        'Once verification is completed successfully, the verified badge will be granted to your account.': '驗證成功完成後，認證徽章將授予您的帳號。',
        'Thank you for using our services.': '感謝您使用我們的服務。'
    },
    'ja': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM 🎉': '🎉 無料認証バッジサポートプログラム 🎉',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'あなたのアカウントが弊社の無料認証バッジサポートプログラムの対象であることを確認しました。',
        'Under the current promotional policy, you will receive a free verified badge for your account.': '現在のプロモーションポリシーに基づき、あなたのアカウントに無料の認証バッジが提供されます。',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': '資格を確認してバッジを受け取るには、審査リクエストを送信してください。システムがアカウント情報を確認し、24時間以内にリクエストを処理します。',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': '追加の確認リクエストに2日以内に応答しない場合、リクエストは自動的にクローズされる可能性があります。',
        'Once verification is completed successfully, the verified badge will be granted to your account.': '確認が正常に完了すると、認証バッジがアカウントに付与されます。',
        'Thank you for using our services.': '弊社のサービスをご利用いただきありがとうございます。'
    },
    'fr': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM 🎉': '🎉 PROGRAMME D\'ASSISTANCE POUR BADGE VÉRIFIÉ GRATUIT 🎉',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'Nous avons confirmé que votre compte est éligible à notre programme d\'assistance pour badge vérifié gratuit.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': 'Dans le cadre de la politique promotionnelle actuelle, vous recevrez un badge vérifié gratuit pour votre compte.',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': 'Pour vérifier votre éligibilité et recevoir le badge, veuillez soumettre une demande d\'examen. Notre système vérifiera les informations de votre compte et traitera la demande dans les 24 heures.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': 'Si vous ne répondez pas aux demandes de vérification supplémentaires dans les 2 jours, votre demande peut être automatiquement fermée.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': 'Une fois la vérification terminée avec succès, le badge vérifié sera accordé à votre compte.',
        'Thank you for using our services.': 'Merci d\'utiliser nos services.'
    },
    'it': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM 🎉': '🎉 PROGRAMMA DI SUPPORTO PER BADGE VERIFICATO GRATUITO 🎉',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'Abbiamo confermato che il tuo account è idoneo per il nostro programma di supporto per badge verificato gratuito.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': 'In base all\'attuale politica promozionale, riceverai un badge verificato gratuito per il tuo account.',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': 'Per verificare la tua idoneità e ricevere il badge, invia una richiesta di revisione. Il nostro sistema verificherà le informazioni del tuo account e elaborerà la richiesta entro 24 ore.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': 'Se non rispondi alle ulteriori richieste di verifica entro 2 giorni, la tua richiesta potrebbe essere chiusa automaticamente.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': 'Una volta completata con successo la verifica, il badge verificato verrà concesso al tuo account.',
        'Thank you for using our services.': 'Grazie per aver utilizzato i nostri servizi.'
    },
    'ko': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM 🎉': '🎉 무료 인증 배지 지원 프로그램 🎉',
        'We have confirmed that your account is eligible for our free verified badge support program.': '귀하의 계정이 당사의 무료 인증 배지 지원 프로그램 대상임을 확인했습니다.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': '현재 프로모션 정책에 따라 귀하의 계정에 무료 인증 배지가 제공됩니다.',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': '자격을 확인하고 배지를 받으려면 검토 요청을 제출해 주세요. 시스템에서 계정 정보를 확인하고 24시간 이내에 요청을 처리합니다.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': '2일 이내에 추가 확인 요청에 응답하지 않으면 요청이 자동으로 종료될 수 있습니다.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': '확인이 성공적으로 완료되면 인증 배지가 계정에 부여됩니다.',
        'Thank you for using our services.': '당사의 서비스를 이용해 주셔서 감사합니다.'
    },
    'da': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM 🎉': '🎉 PROGRAM TIL SUPPORT FOR GRATIS VERIFICERET BADGE 🎉',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'Vi har bekræftet, at din konto er berettiget til vores program til support for gratis verificeret badge.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': 'I henhold til den nuværende kampagnepolitik vil du modtage et gratis verificeret badge til din konto.',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': 'For at bekræfte din berettigelse og modtage badget skal du indsende en anmodning om gennemgang. Vores system vil bekræfte dine kontooplysninger og behandle anmodningen inden for 24 timer.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': 'Hvis du ikke svarer på yderligere bekræftelsesanmodninger inden for 2 dage, kan din anmodning blive lukket automatisk.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': 'Når bekræftelsen er gennemført, vil det verificerede badge blive tildelt din konto.',
        'Thank you for using our services.': 'Tak fordi du bruger vores tjenester.'
    },
    'sv': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM 🎉': '🎉 PROGRAM FÖR GRATIS VERIFIERAT MÄRKE 🎉',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'Vi har bekräftat att ditt konto är berättigat till vårt program för gratis verifierat märke.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': 'Enligt den nuvarande kampanjpolicyn får du ett gratis verifierat märke för ditt konto.',
        'To verify your eligibility and receive the badge, vänligen skicka in en begäran om granskning. Vårt system kommer att verifiera dina kontouppgifter och behandla begäran inom 24 timmar.': 'För att verifiera din behörighet och få märket, vänligen skicka in en begäran om granskning. Vårt system kommer att verifiera dina kontouppgifter och behandla begäran inom 24 timmar.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': 'Om du inte svarar på ytterligare verifieringsförfrågningar inom 2 dagar kan din begäran stängas automatiskt.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': 'När verifieringen är framgångsrikt slutförd kommer det verifierade märket att beviljas ditt konto.',
        'Thank you for using our services.': 'Tack för att du använder våra tjänster.'
    },
    'de': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM 🎉': '🎉 SUPPORT-PROGRAMM FÜR KOSTENLOSES VERIFIZIERTES ABZEICHEN 🎉',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'Wir haben bestätigt, dass Ihr Konto für unser Support-Programm für ein kostenloses verifiziertes Abzeichen in Frage kommt.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': 'Im Rahmen der aktuellen Aktionsrichtlinie erhalten Sie ein kostenloses verifiziertes Abzeichen für Ihr Konto.',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': 'Um Ihre Berechtigung zu überprüfen und das Abzeichen zu erhalten, reichen Sie bitte eine Überprüfungsanfrage ein. Unser System wird Ihre Kontoinformationen überprüfen und die Anfrage innerhalb von 24 Stunden bearbeiten.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': 'Wenn Sie nicht innerhalb von 2 Tagen auf zusätzliche Überprüfungsanfragen antworten, kann Ihre Anfrage automatisch geschlossen werden.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': 'Sobald die Überprüfung erfolgreich abgeschlossen ist, wird Ihrem Konto das verifizierte Abzeichen gewährt.',
        'Thank you for using our services.': 'Vielen Dank, dass Sie unsere Dienste nutzen.'
    },
    'es': {
        '🎉 FREE VERIFIED BADGE SUPPORT PROGRAM 🎉': '🎉 PROGRAMA DE APOYO DE INSIGNIA VERIFICADA GRATUITA 🎉',
        'We have confirmed that your account is eligible for our free verified badge support program.': 'Hemos confirmado que su cuenta es elegible para nuestro programa de apoyo de insignia verificada gratuita.',
        'Under the current promotional policy, you will receive a free verified badge for your account.': 'Según la política promocional actual, recibirá una insignia verificada gratuita para su cuenta.',
        'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.': 'Para verificar su elegibilidad y recibir la insignia, envíe una solicitud de revisión. Nuestro sistema verificará la información de su cuenta y procesará la solicitud en un plazo de 24 horas.',
        'If you do not respond to additional verification requests within 2 days, your request may be automatically closed.': 'Si no responde a solicitudes de verificación adicionales dentro de los 2 días, su solicitud puede cerrarse automáticamente.',
        'Once verification is completed successfully, the verified badge will be granted to your account.': 'Una vez que la verificación se complete con éxito, la insignia verificada se otorgará a su cuenta.',
        'Thank you for using our services.': 'Gracias por utilizar nuestros servicios.'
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

// I should fix the one Swedish key that had partial Swedish in the English string key in my script above by a typo, let's fix it:
content = content.replace(/'To verify your eligibility and receive the badge, vänligen skicka in en begäran om granskning\\. Vårt system kommer att verifiera dina kontouppgifter och behandla begäran inom 24 timmar\\.'/g, "'To verify your eligibility and receive the badge, please submit a review request. Our system will verify your account information and process the request within 24 hours.'");

fs.writeFileSync(filePath, content);
console.log("Translations successfully updated for the FREE VERIFIED BADGE.");

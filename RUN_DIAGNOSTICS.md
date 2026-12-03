تشغيل فحوصات التشخيص لـ GitHub Pages

الخطوات:

1. افتح PowerShell كـAdministrator (انقر يمين → Run as administrator).
2. انتقل إلى مجلد المشروع حيث حفظنا السكربت، مثلاً:

```powershell
cd "C:\Users\zooro\Desktop\Atleer-Ayla Web-Site\Atleer-Ayla"
```

3. شغّل السكربت:

```powershell
.\diagnostics_github_pages.ps1
```

4. سينشأ ملف `diagnostics_output.txt` في نفس المجلد. افتح الملف وانسخ محتواه أو أرفقه هنا لأحلله.

ملاحظات أمان:
- السكربت يقرأ ملف `hosts` ويشغّل أوامر الشبكة فقط؛ لا يغيّر إعدادات النظام.
- بعض الأوامر تتطلب تشغيل PowerShell كمسؤول لإمكانية قراءة ملف `hosts` أو تنفيذ `ipconfig /flushdns`.

ماذا أرسل بعد ذلك:
- أرسل محتوى `diagnostics_output.txt` أو أرفق الملف هنا، وسأفسر النتائج وأعطي خطوات الإصلاح التالية.

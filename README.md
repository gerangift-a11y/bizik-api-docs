<div dir="rtl">

<h1>راهنمای فارسی وب‌سرویس بیزیک</h1>

<p><a href="Bizik-API-FA.pdf">مشاهدهٔ PDF</a> · <a href="https://github.com/gerangift-a11y/bizik-api-docs/raw/main/Bizik-API-FA.pdf">دانلود PDF</a> · <a href="https://github.com/gerangift-a11y/bizik-api-docs/raw/main/Bizik.postman_collection.json">مجموعهٔ Postman</a> · <a href="bizik-site.mjs">ابزار Node.js</a></p>
<a name="p1"></a><h2>راهنمای اتصال به وب‌سرویس بیزیک</h2>
<p>نسخهٔ v1  •  به‌روزرسانی ۹ دی ۱۴۰۵</p>
<p>برای اتصال عملیاتی از <bdi>v1</bdi> استفاده کنید. دسترسی به امکانات <bdi>v2</bdi> محدود است.</p>
<p><a href="https://www.bizik.ir/docs/webservice/v2#health">وضعیت v2</a> · <a href="https://www.bizik.ir/docs/webservice/v2#start">شروع سریع</a> · <a href="https://www.bizik.ir/login?intent=api-keys">ورود و دریافت کلید</a></p>
<div dir="ltr"><bdi dir="ltr">https://webservice.bizik.ir/v1</bdi> &nbsp; <small>REST  /  SOAP 1.1</small></div><p>
<a href="#site-template"><strong>ارسال پیامک خدماتی با قالب</strong> <span>برای تأیید پرداخت یا ثبت سفارش، قالب آماده یا تأییدشده را انتخاب کنید.</span></a><br>
<a href="#site-text"><strong>ارسال پیامک خدماتی بدون قالب</strong> <span>متن تراکنش یا پاسخ تیکت را مستقیم بفرستید. امضای درخواست الزامی است.</span></a></p>
<a href="https://www.bizik.ir/dashboard/sms/developer">از کجا بفهمم کدام روش برای من فعال است؟</a>
<p><a href="#p2"><b>۰۲</b>کلید و نخستین درخواست</a><br><a href="#p3"><b>۰۳</b>نقشهٔ عملیات</a><br><a href="#p4"><b>۰۴</b>قواعد مشترک و تکرار امن</a><br><a href="#p5"><b>۰۵</b>ارسال یک پیامک</a><br><a href="#p6"><b>۰۶</b>ارسال گروهی و فایلی</a><br><a href="#p7"><b>۰۷</b>بررسی متن و اعلان‌های WHMCS</a><br><a href="#p8"><b>۰۸</b>ارسال و تأیید کد یک‌بارمصرف</a><br><a href="#p9"><b>۰۹</b>قالب OTP و تکمیل خودکار</a><br><a href="#p10"><b>۱۰</b>وضعیت، تحویل و پیام ورودی</a><br><a href="#p11"><b>۱۱</b>اتصال فروشگاه و اتوماسیون</a><br><a href="#p12"><b>۱۲</b>ثبت خرید تکمیل‌شده</a><br><a href="#p13"><b>۱۳</b>اتصال با SOAP 1.1</a><br><a href="#p14"><b>۱۴</b>مرجع عملیات SOAP</a><br><a href="#p15"><b>۱۵</b>امضای پیام عملیاتی</a><br><a href="#p16"><b>۱۶</b>خطاهای دسترسی و درخواست</a><br><a href="#p17"><b>۱۷</b>خطاهای ارسال و گزارش</a><br><a href="#p18"><b>۱۸</b>اجرای نمونه‌ها در Postman</a><br><a href="#p19"><b>۱۹</b>نمونه‌کدهای اتصال</a><br><a href="#site-events"><b>۲۰</b>ارسال پیامک خدماتی با قالب و بدون قالب</a><br></p>
<h3>آزمایش شبکه بدون کلید و هزینه</h3><pre dir="ltr">curl -sS https://webservice.bizik.ir/v1/health

{&quot;success&quot;:true,&quot;service&quot;:&quot;bizik-webservice&quot;,&quot;version&quot;:&quot;v1&quot;}</pre>
<p>این پاسخ فقط دسترسی شبکه را نشان می‌دهد. برای آزمایش کلید و مجوز، ماندهٔ حساب را بخوانید.</p>
<p class="links"><a href="https://webservice.bizik.ir/v1/openapi.json">قرارداد OpenAPI</a> · <a href="https://webservice.bizik.ir/v1/soap?wsdl">قرارداد WSDL</a> · <a href="https://github.com/gerangift-a11y/bizik-api-docs">مستندات در GitHub</a></p>
<a name="p2"></a><h2>کلید و نخستین درخواست</h2>
<p>اتصال از سرور برنامه به بیزیک</p>
<h3>۱. کلید بسازید</h3><p>با حساب مالک <a href="https://www.bizik.ir/login?intent=api-keys">وارد پنل شوید</a> و از «سرویس پیامک ← وب‌سرویس و API ← کلیدهای API» کلید بسازید. نام اتصال و فقط مجوزهای لازم را انتخاب کنید. برای شروع، مجوز ماندهٔ حساب را بگیرید. اگر وضعیت در انتظار تأیید است، درخواست بررسی را در پنل تکمیل کنید.</p>
<p>IP عمومی خروجی سرور را ثبت کنید. اگر آن را نمی‌دانید، یک درخواست مانده بفرستید و IP شناسایی‌شده را در پنل بررسی کنید. در صورت فعال بودن محدودیت کشور، تأیید IP ثابت به‌تنهایی کافی نیست. دسترسی هر سرویس به امکانات بستهٔ حساب هم بستگی دارد.</p>
<h3>۲. کلید را روی سرور نگه دارید</h3><p>کلید کامل یک بار نمایش داده می‌شود. آن را به‌عنوان متغیر محرمانهٔ محیطی <code>BIZIK_API_KEY</code> به برنامه بدهید. کلید، متن خصوصی و کد ورود را در لاگ، آدرس، مخزن، مرورگر یا اپ عمومی قرار ندهید. «ایجاد مجدد API Key» کلید قبلی را باطل می‌کند. همهٔ مصرف‌کننده‌ها را به‌روزرسانی کنید.</p>
<h3>۳. از همان سرور مانده بگیرید</h3><div dir="ltr"><bdi dir="ltr">GET /account/balance</bdi> &nbsp; <small>balance:read  |  reports:read</small></div><pre dir="ltr">BASE=https://webservice.bizik.ir/v1
: &quot;${BIZIK_API_KEY:?Set BIZIK_API_KEY}&quot;
printf &#x27;Authorization: Bearer %s\n&#x27; &quot;$BIZIK_API_KEY&quot; |
  curl -q -sS --header @- &quot;$BASE/account/balance&quot;</pre>
<pre dir="ltr">{&quot;success&quot;:true,&quot;walletBalance&quot;:250000,
 &quot;smsBundleBalance&quot;:120,&quot;currency&quot;:&quot;IRT&quot;}</pre>
<p>نمونه‌ها ممکن است فقط بخشی از پاسخ را نشان دهند. در این مثال ۲۵۰ هزار تومان در کیف پول و ۱۲۰ واحد در بسته مانده است. یکی از دو مجوز بالا کافی است.</p>
<blockquote>تمام مسیرهای کوتاه این راهنما به آدرس پایهٔ دارای /v1 اضافه می‌شوند. فقط health، openapi.json و دریافت WSDL بدون کلید هستند.</blockquote>
<a name="p3"></a><h2>نقشهٔ عملیات</h2>
<p>هر سطر یک عملیات REST و مجوز لازم را نشان می‌دهد.</p>
<table><tr><td><code>GET /account/balance</code></td><td><code>balance:read | reports:read</code></td></tr>
<tr><td><code>POST /messages/quote</code></td><td><code>sms:single:send</code></td></tr>
<tr><td><code>POST /messages</code></td><td><code>sms:single:send</code> ◆</td></tr>
<tr><td><code>POST /messages/batch/quote</code></td><td><code>sms:batch:send</code></td></tr>
<tr><td><code>POST /messages/batch</code></td><td><code>sms:batch:send</code> ◆</td></tr>
<tr><td><code>POST /text/review</code></td><td><code>text:review</code> ◆</td></tr>
<tr><td><code>POST /otp/quote</code></td><td><code>otp:send</code></td></tr>
<tr><td><code>POST /otp/send</code></td><td><code>otp:send</code> ◆</td></tr>
<tr><td><code>POST /otp/verify</code></td><td><code>otp:verify</code> ◆</td></tr>
<tr><td><code>GET /requests/{requestId}</code></td><td><code>reports:read</code></td></tr>
<tr><td><code>GET /messages/{requestId}/delivery</code></td><td><code>delivery:read</code></td></tr>
<tr><td><code>GET /inbound/messages</code></td><td><code>inbound:read</code></td></tr>
<tr><td><code>GET /commerce/integrations</code></td><td><code>commerce:read</code></td></tr>
<tr><td><code>POST /commerce/integrations</code></td><td><code>commerce:write</code> ◆</td></tr>
<tr><td><code>POST /commerce/events/order-completed</code></td><td><code>commerce:write</code> ◆</td></tr>
</table>
<p>◆ برای این عملیات هدر <code>Idempotency-Key</code> لازم است. پیام عملیاتی مجوز اضافه می‌خواهد. بخش فروشگاه فقط از REST در دسترس است.</p>
<div dir="ltr"><bdi dir="ltr">GET /health   ·   GET /openapi.json   ·   GET /soap?wsdl</bdi> &nbsp; <small>عمومی</small></div><div dir="ltr"><bdi dir="ltr">POST /soap</bdi> &nbsp; <small>مجوز عملیات معادل</small></div>
<a name="p4"></a><h2>قواعد مشترک و تکرار امن</h2>
<p>درخواست‌های JSON را با UTF-8 و بدنهٔ حداکثر یک مگابایت بفرستید.</p>
<pre dir="ltr">Authorization: Bearer &lt;API_KEY&gt;
Content-Type: application/json
Idempotency-Key: shop-741-sms-01</pre>
<p>در GET بدنه و Content-Type لازم نیست. برای هر عملیات علامت‌دار یک شناسهٔ مستقل ۸ تا ۱۲۸ کاراکتری بسازید. حروف انگلیسی، ارقام و نویسه‌های <code>._:-</code> مجازند. شناسه را همراه با دادهٔ درخواست پیش از فراخوانی در برنامهٔ خود ثبت کنید.</p>
<h3>اگر پاسخ برنگشت</h3><p>پس از قطع شبکه همان مسیر، کلید API، شناسه و بدنه را تکرار کنید. پاسخ ذخیره‌شده می‌تواند خطای قبلی باشد. در <code>REQUEST_IN_PROGRESS</code> با فاصله وضعیت را بخوانید. در <code>IDEMPOTENCY_CONFLICT</code> ابتدا دادهٔ قبلی را پیدا کنید. کلید جدید ممکن است هزینهٔ دوم ایجاد کند.</p>
<h3>برآورد اختیاری هزینه</h3><table><tr><td><code>finalText</code></td><td>متن نهایی با پسوند احتمالی «لغو۱۱». متن ورودی اصلی را برای ارسال نگه دارید.</td></tr>
<tr><td><code>partsPerRecipient</code></td><td>تعداد بخش برای هر گیرنده. زبان، نویسه‌ها و پسوند روی طول اثر دارند.</td></tr>
<tr><td><code>recipientCount / smsUnits</code></td><td>تعداد مقصد و مجموع واحدهای ارسال.</td></tr>
<tr><td><code>textAnalysis / pricingBreakdown</code></td><td>تحلیل متن و جزئیات تعرفه بر اساس خروجی برآورد.</td></tr>
<tr><td><code>costAmount</code></td><td>مبلغ کل به تومان پیش از محاسبهٔ سهم بسته.</td></tr>
<tr><td><code>smsBundleUnitsUsed</code></td><td>تعداد واحد مصرفی از بسته.</td></tr>
<tr><td><code>walletCostAmount</code></td><td>مبلغ برداشت از کیف پول به تومان پس از سهم بسته.</td></tr>
</table>
<blockquote>در REST پیامک تکی، گروهی و OTP را مستقیم بفرستید. برآورد اختیاری است و مبلغ یا سهم بسته را رزرو نمی‌کند. در SOAP برای سازگاری با قرارداد قبلی، مبلغ برآورد را در درخواست ارسال بگذارید.</blockquote>
<a name="p5"></a><h2>ارسال یک پیامک</h2>
<p>نمونهٔ cURL برای ثبت یک سفارش و نگهداری شناسهٔ پیگیری</p>
<p>شمارهٔ نمونه را با موبایل آزمایشی خود عوض کنید. متن باید بین ۱ تا ۴۰۰۰ کاراکتر باشد. <code>sender</code> را به شکل رشته بفرستید یا خط پیش‌فرض مجاز و فعال داشته باشید.</p>
<div dir="ltr"><bdi dir="ltr">POST /messages</bdi> &nbsp; <small>sms:single:send</small></div><pre dir="ltr">BASE=https://webservice.bizik.ir/v1
: &quot;${BIZIK_API_KEY:?Set BIZIK_API_KEY}&quot;
printf &#x27;Authorization: Bearer %s\n&#x27; &quot;$BIZIK_API_KEY&quot; |
  curl -q -sS --header @- &quot;$BASE/messages&quot; \
  -H &quot;Content-Type: application/json&quot; \
  -H &quot;Idempotency-Key: shop-741-sms-01&quot; \
  -d &#x27;{&quot;to&quot;:&quot;09XXXXXXXXX&quot;,&quot;text&quot;:&quot;سفارش شما ثبت شد.&quot;}&#x27;</pre>
<pre dir="ltr">{&quot;success&quot;:true,&quot;status&quot;:&quot;pending_approval&quot;,&quot;orderId&quot;:741,
 &quot;requestId&quot;:&quot;bb2b1d46-630e-4be2-b9f8-a9af21f219be&quot;}</pre>
<blockquote>با عبور از سقف ساعتی یا روزانهٔ حساب، اعتبار هنگام ثبت سفارش کسر می‌شود و سفارش با <code>202</code> و <code>pending_approval</code> در صف بررسی مدیر می‌ماند. با <code>requestId</code> پیگیری کنید و سفارش تازه نسازید.</blockquote>
<h3>برآورد اختیاری پیش از ارسال</h3><div dir="ltr"><bdi dir="ltr">POST /messages/quote</bdi> &nbsp; <small>sms:single:send</small></div><pre dir="ltr">BASE=https://webservice.bizik.ir/v1
: &quot;${BIZIK_API_KEY:?Set BIZIK_API_KEY}&quot;
printf &#x27;Authorization: Bearer %s\n&#x27; &quot;$BIZIK_API_KEY&quot; |
  curl -q -sS --header @- &quot;$BASE/messages/quote&quot; \
  -H &quot;Content-Type: application/json&quot; \
  -d &#x27;{&quot;to&quot;:&quot;09XXXXXXXXX&quot;,&quot;text&quot;:&quot;سفارش شما ثبت شد.&quot;}&#x27;</pre>
<pre dir="ltr">{&quot;success&quot;:true,&quot;quote&quot;:true,&quot;recipientCount&quot;:1,
 &quot;partsPerRecipient&quot;:1,&quot;smsUnits&quot;:1,&quot;costAmount&quot;:250,
 &quot;currency&quot;:&quot;IRT&quot;,&quot;smsBundleUnitsUsed&quot;:1,&quot;walletCostAmount&quot;:0}</pre>
<p>این استعلام اختیاری است. می‌توانید متن نهایی، تعداد بخش‌ها و سهم بسته را پیش از ثبت ببینید. مبلغ نمونه به تومان است.</p>
<a name="p6"></a><h2>ارسال گروهی و فایلی</h2>
<p>یک متن مشترک برای حداکثر ۱۰۰۰ مقصد در هر درخواست</p>
<p>شماره‌ها را به صورت رشتهٔ ۱۱ رقمی با 09 بفرستید. در فایل Excel ستون را متنی تعریف کنید تا صفر ابتدایی حفظ شود. شماره‌های تکراری و نامعتبر را پیش از تقسیم فایل به دسته‌ها حذف کنید. خط اختیاری <code>sender</code> باید برای ارسال گروهی مجاز باشد.</p>
<div dir="ltr"><bdi dir="ltr">POST /messages/batch</bdi> &nbsp; <small>sms:batch:send</small></div><pre dir="ltr">{
  &quot;recipients&quot;: [&quot;09XXXXXXXXX&quot;, &quot;09YYYYYYYYY&quot;],
  &quot;text&quot;: &quot;زمان مراجعه تغییر کرد.&quot;
}</pre>
<p>هر دسته را با <code>Idempotency-Key</code> مستقل ارسال کنید. برای تکرار همان دسته، شناسه و ترتیب شماره‌ها را حفظ کنید. پاسخ شامل همان فیلدهای ارسال تکی است. شمارهٔ دسته و <code>requestId</code> را کنار هم ذخیره کنید.</p>
<h3>برآورد اختیاری پیش از ارسال</h3><div dir="ltr"><bdi dir="ltr">POST /messages/batch/quote</bdi> &nbsp; <small>sms:batch:send</small></div><pre dir="ltr">{
  &quot;recipients&quot;: [&quot;09XXXXXXXXX&quot;, &quot;09YYYYYYYYY&quot;],
  &quot;text&quot;: &quot;زمان مراجعه تغییر کرد.&quot;
}</pre>
<h3>مثال تقسیم ۲۳۵۰ شمارهٔ یکتا</h3><table><tr><td><code>file-42-part-01</code></td><td>۱۰۰۰ شمارهٔ اول</td></tr>
<tr><td><code>file-42-part-02</code></td><td>۱۰۰۰ شمارهٔ بعد</td></tr>
<tr><td><code>file-42-part-03</code></td><td>۳۵۰ شمارهٔ باقی‌مانده</td></tr>
</table>
<p>اگر پاسخ دستهٔ دوم قطع شد، فقط همان دسته را با شناسه و ترتیب اولیه تکرار کنید. برای متن متفاوت هر گیرنده، درخواست‌های تکی مستقل بسازید.</p>
<blockquote>وب‌سرویس فایل خام Excel یا CSV نمی‌پذیرد. برای بارگذاری مستقیم فایل از پنل استفاده کنید. در صورت عبور از سقف حساب، سفارش با کسر اعتبار در صف بررسی مدیر قرار می‌گیرد و پاسخ <code>202</code> می‌گیرید.</blockquote>
<a name="p7"></a><h2>بررسی متن و اعلان‌های WHMCS</h2>
<p>پیش از ارسال، محتوای آزاد یا شناسهٔ اعلان را بررسی کنید.</p>
<div dir="ltr"><bdi dir="ltr">POST /text/review</bdi> &nbsp; <small>text:review</small></div><pre dir="ltr">{&quot;text&quot;:&quot;زمان مراجعه شما فرداست.&quot;,&quot;clientMessageId&quot;:&quot;crm-741&quot;}

{&quot;success&quot;:true,&quot;risk&quot;:&quot;green&quot;,&quot;recommended_action&quot;:&quot;continue_checks&quot;,
 &quot;review_required&quot;:false,&quot;send_authorized&quot;:false,&quot;cost&quot;:0,
 &quot;clientMessageId&quot;:&quot;crm-741&quot;,&quot;flagged_words&quot;:[],&quot;topics&quot;:[]}</pre>
<p>هدر یکتایی لازم است. <code>text</code> رشتهٔ غیرخالی تا ۴۰۰۰ کاراکتر است. <code>clientMessageId</code> اختیاری، تا ۱۲۸ کاراکتر و بدون نویسهٔ کنترلی است. شناسهٔ خودتان را با <code>requestId</code> پاسخ نگه دارید.</p>
<p>این بررسی رایگان است و پیامکی نمی‌فرستد. در <code>green</code> هم فیلدهای <code>reason</code>، <code>matched_terms</code> و <code>review_required</code> را بخوانید. در <code>yellow</code> بررسی دستی، در <code>red</code> توقف و در <code>unknown</code> بررسی دستی یا تلاش بعدی مناسب است. نتیجهٔ سبز مجوز ارسال نیست.</p>
<h3>اعلان تکی با شناسهٔ ثابت</h3><div dir="ltr"><bdi dir="ltr">POST /messages</bdi> &nbsp; <small>sms:single:send</small></div><pre dir="ltr">{&quot;to&quot;:&quot;09XXXXXXXXX&quot;,&quot;patternId&quot;:&quot;whmcs.invoice.paid.v1&quot;,
 &quot;variables&quot;:{&quot;id&quot;:&quot;120&quot;}}</pre>
<table><tr><td><code>whmcs.invoice.created.v1</code></td><td>صدور فاکتور</td></tr>
<tr><td><code>whmcs.invoice.paid.v1</code></td><td>ثبت پرداخت فاکتور</td></tr>
<tr><td><code>whmcs.ticket.reply.v1</code></td><td>پاسخ تیکت</td></tr>
<tr><td><code>whmcs.order.accepted.v1</code></td><td>تأیید سفارش</td></tr>
<tr><td><code>whmcs.service.created.v1</code></td><td>فعال شدن سرویس</td></tr>
</table>
<p>تنها متغیر مجاز <code>id</code> رشته‌ای با ۱ تا ۲۰ رقم انگلیسی و بدون صفر ابتدایی است. هدر یکتایی را در ارسال بگذارید. در صورت نیاز همین بدنه را به <code>/messages/quote</code> بدهید. پترن را با <code>text</code>، <code>operationalType</code> یا ارسال گروهی ترکیب نکنید.</p>
<a name="p8"></a><h2>ارسال و تأیید کد یک‌بارمصرف</h2>
<p>در v1 بیزیک کد را می‌سازد و بررسی می‌کند. در <a href="https://www.bizik.ir/docs/webservice/v2">طرح v2</a>، ارسال OTP در دست آماده‌سازی است. برنامهٔ شما کد را می‌سازد و بررسی می‌کند.</p>
<div dir="ltr"><bdi dir="ltr">POST /otp/send</bdi> &nbsp; <small>otp:send</small></div><pre dir="ltr">{&quot;to&quot;:&quot;09XXXXXXXXX&quot;,&quot;templateId&quot;:42}</pre>
<p>برای ارسال مستقیم، شناسهٔ قالب تأییدشده و هدر یکتایی را بفرستید. از همان کلید API برای بررسی کد استفاده کنید. نمونهٔ پاسخ <code>201</code> را در ادامه می‌بینید.</p>
<pre dir="ltr">{&quot;success&quot;:true,&quot;status&quot;:&quot;sent&quot;,&quot;expiresInSeconds&quot;:120,
 &quot;requestId&quot;:&quot;b62850e4-7bc7-4e16-a1c0-6c8ceab1d260&quot;,
 &quot;challengeId&quot;:&quot;4247229d-cd24-4b13-bb54-a19840c856c2&quot;}</pre>
<p>در پاسخ ۲۰۲ با <code>expiresInSeconds:null</code> شمارش معکوس را شروع نکنید. وضعیت را با <code>requestId</code> بخوانید. کد بعد از تأیید و هنگام ارسال ساخته می‌شود. اعتبار آن ۱۲۰ ثانیه است.</p>
<h3>برآورد اختیاری پیش از ارسال</h3><div dir="ltr"><bdi dir="ltr">POST /otp/quote</bdi> &nbsp; <small>otp:send</small></div><pre dir="ltr">{&quot;to&quot;:&quot;09XXXXXXXXX&quot;,&quot;templateId&quot;:42}</pre>
<p>شناسهٔ عددی قالب تأییدشدهٔ خود را جایگزین ۴۲ کنید. <code>sender</code> و <code>templateText</code> اختیاری‌اند. پاسخ شامل <code>costAmount</code>، سهم بسته و کیف پول، <code>freeTrial</code>، <code>templateMismatch</code> و <code>requiresApproval</code> است. سقف و کنترل‌های دیگر در مرحلهٔ ارسال هم بررسی می‌شوند.</p>
<div dir="ltr"><bdi dir="ltr">POST /otp/verify</bdi> &nbsp; <small>otp:verify</small></div><pre dir="ltr">{&quot;challengeId&quot;:&quot;4247229d-cd24-4b13-bb54-a19840c856c2&quot;,
 &quot;code&quot;:&quot;012345&quot;}</pre>
<p>کد شش‌رقمی واردشده را رشته بفرستید. برای هر تلاش تازه یک شناسهٔ یکتایی تازه بدهید. در پاسخ ۲۰۰، <code>verified:true</code>، شمارهٔ <code>mobile</code> و زمان <code>verifiedAt</code> را با نشست جاری تطبیق دهید و چالش را در برنامهٔ خود مصرف‌شده علامت بزنید.</p>
<blockquote>کد خام در پاسخ ارسال وجود ندارد. challengeId برای بررسی کد است و requestId برای پیگیری درخواست. کد مثال را با ورودی کاربر جایگزین کنید.</blockquote>
<a name="p9"></a><h2>قالب OTP و تکمیل خودکار</h2>
<p>پیکربندی قالب برای ورود با موبایل</p>
<h3>ساخت قالب در پنل</h3><p>در تب «قالب‌های OTP» نام و متن را ثبت کنید. متن باید یک جایگاه <code>{code}</code> داشته باشد و بدون لینک یا محتوای ممنوع باشد. پس از تأیید، شناسهٔ عددی را در برنامه تنظیم کنید. برای قالب عادی دو خط اول نمونه کافی است.</p>
<pre dir="ltr">فروشگاه نمونه
کد ورود شما: {code}
@login.example.com #{code}</pre>
<p>فقط در خط استاندارد آخر WebOTP تکرار دوم جایگاه مجاز است. دامنه را با میزبان دقیق صفحهٔ ورود جایگزین کنید. پروتکل، پورت و مسیر ننویسید. بعد از این خط امضا یا متن دیگری اضافه نکنید. برای این قابلیت خط اختصاصی لازم است.</p>
<h3>رفتار هنگام تغییر متن</h3><p>اگر برآورد هم گرفتید، مقدار <code>templateText</code> را هنگام ارسال تغییر ندهید. تفاوت با متن مصوب ممکن است درخواست را در صف بررسی قرار دهد. خط اشتراکی ویژهٔ OTP فقط متن دقیق مصوب را می‌پذیرد. پس از ویرایش قالب در پنل، تأیید جدید را بررسی کنید.</p>
<h3>فرم ورود در سایت</h3><pre dir="ltr">&lt;input name=&quot;otp&quot; type=&quot;text&quot; inputmode=&quot;numeric&quot;
       autocomplete=&quot;one-time-code&quot; maxlength=&quot;6&quot;
       pattern=&quot;[0-9]{6}&quot; required&gt;</pre>
<p>صفحهٔ ورود را با HTTPS ارائه کنید. در مرورگر سازگار، دریافت WebOTP را پیش از درخواست پیامک آغاز و هنگام خروج یا ارسال مجدد لغو کنید. ورود دستی را هم فعال نگه دارید. کد را به سرور خود بفرستید تا با بیزیک بررسی شود.</p>
<blockquote>هنگام خطای OTP_INVALID تعداد تلاش باقی‌مانده را از attemptsRemaining بخوانید. در OTP_EXPIRED یا OTP_LOCKED تلاش روی همان چالش را متوقف کنید.</blockquote>
<a name="p10"></a><h2>وضعیت، تحویل و پیام ورودی</h2>
<p>ثبت سفارش، ارسال به اپراتور و رسیدن به گوشی سه مرحلهٔ جدا هستند.</p>
<div dir="ltr"><bdi dir="ltr">GET /requests/{requestId}</bdi> &nbsp; <small>reports:read</small></div><p>در آدرس، شناسهٔ UUID را بدون آکولاد بگذارید. با همان کلیدی که درخواست را ساخته گزارش بگیرید. در شیء <code>request</code> وضعیت پردازش، سفارش و چالش جدا هستند.</p>
<pre dir="ltr">{&quot;success&quot;:true,&quot;request&quot;:{&quot;status&quot;:&quot;accepted&quot;,
 &quot;order_status&quot;:&quot;pending&quot;,&quot;delivery_status&quot;:null}}</pre>
<table><tr><td><code>202 · pending_approval</code></td><td>انتظار بررسی محتوا، محدودیت یا تأیید مدیر. علت را در پاسخ اولیه بخوانید.</td></tr>
<tr><td><code>202 · queued / approved</code></td><td>در صف ازسرگیری یا تأییدشده و منتظر ارسال. دوباره ثبت نکنید.</td></tr>
<tr><td><code>201 · sent</code></td><td>به اپراتور ارسال شده است. تحویل به گوشی را جدا بررسی کنید.</td></tr>
<tr><td><code>502 · send_failed</code></td><td>خطای ارسال. ابتدا وضعیت سفارش و هزینه را پیگیری کنید.</td></tr>
</table>
<p>برای OTP فیلدهای <code>otp_status</code>، <code>approval_status</code> و <code>otp_expires_at</code> را بخوانید. برای خطاها <code>error_code</code> و <code>error_text</code> را بررسی کنید.</p>
<div dir="ltr"><bdi dir="ltr">GET /messages/{requestId}/delivery</bdi> &nbsp; <small>delivery:read</small></div><pre dir="ltr">{&quot;success&quot;:true,&quot;order&quot;:{&quot;delivery_status&quot;:null},
 &quot;recipients&quot;:[{&quot;recipient_mobile&quot;:&quot;09XXXXXXXXX&quot;,&quot;status&quot;:&quot;sent&quot;}]}</pre>
<p>تا ۱۰۰۰ ردیف با وضعیت و زمان <code>updated_at</code> برمی‌گردد. برای سفارش پیامکی از شناسهٔ درخواست استفاده کنید. خالی بودن گزارش به‌تنهایی نشانهٔ شکست نیست.</p>
<div dir="ltr"><bdi dir="ltr">GET /inbound/messages?afterId=0&amp;limit=100</bdi> &nbsp; <small>inbound:read</small></div><p>خط اختصاصی فعال لازم است. <code>toNumber</code> اختیاری و ۴ تا ۳۰ رقم است. <code>limit</code> از ۱ تا ۵۰۰ و پیش‌فرض ۱۰۰ است. از <code>afterId=0</code> شروع کنید. پیام‌ها به ترتیب صعودی شناسه برمی‌گردند.</p>
<pre dir="ltr">{&quot;success&quot;:true,&quot;messages&quot;:[],&quot;nextAfterId&quot;:0}</pre>
<p>در هر پیام <code>id</code>، <code>from_mobile</code>، <code>to_number</code>، <code>text</code> و زمان دریافت را ذخیره کنید. پس از پردازش موفق، <code>nextAfterId</code> را برای همان فیلتر نگه دارید و در صفحهٔ بعد به afterId بدهید.</p>
<a name="p11"></a><h2>اتصال فروشگاه و اتوماسیون</h2>
<p>فروشگاه، ERP یا CRM فقط یک بار اتصال را می‌سازد.</p>
<div dir="ltr"><bdi dir="ltr">GET /commerce/integrations</bdi> &nbsp; <small>commerce:read</small></div><p>ابتدا فهرست اتصال‌های حساب را بخوانید. اگر اتصال فعال مورد نظر وجود دارد، شناسهٔ آن را نگه دارید.</p>
<pre dir="ltr">{&quot;success&quot;:true,&quot;integrations&quot;:[
  {&quot;id&quot;:7,&quot;name&quot;:&quot;فروشگاه اصلی&quot;,&quot;type&quot;:&quot;woocommerce&quot;,&quot;status&quot;:&quot;active&quot;}
]}</pre>
<div dir="ltr"><bdi dir="ltr">POST /commerce/integrations</bdi> &nbsp; <small>commerce:write</small></div><pre dir="ltr">{&quot;name&quot;:&quot;فروشگاه اصلی&quot;,&quot;type&quot;:&quot;woocommerce&quot;}</pre>
<p>نام ۲ تا ۱۲۰ کاراکتر است. هدر یکتایی مانند <code>store-create-741</code> بفرستید. در پاسخ ۲۰۱، <code>integration.id</code> را در تنظیمات سرور ذخیره کنید و در خریدها به‌عنوان <code>integrationId</code> بفرستید.</p>
<table><tr><td><code>woocommerce</code></td><td>فروشگاه ووکامرس</td></tr>
<tr><td><code>shopify</code></td><td>شاپیفای</td></tr>
<tr><td><code>prestashop</code></td><td>پرستاشاپ</td></tr>
<tr><td><code>magento</code></td><td>مجنتو</td></tr>
<tr><td><code>custom_api</code></td><td>فروشگاه یا رابط اختصاصی</td></tr>
<tr><td><code>erp</code></td><td>سامانهٔ برنامه‌ریزی منابع سازمان</td></tr>
</table>
<h3>چه زمانی رویداد بفرستیم؟</h3><p>پس از قطعی شدن خرید، دادهٔ فروشگاه را به ساختار صفحهٔ بعد تبدیل کنید. تنها رویداد <code>order.completed</code> پشتیبانی می‌شود. سفارش اولیه، لغو، بازپرداخت و پرداختی که هنوز به تکمیل خرید نرسیده را نفرستید.</p>
<blockquote>برای پیامک مستقیم نیازی به ساخت اتصال فروشگاه نیست. حساب مقصد از کلید تعیین می‌شود. فیلد userId را در بدنه ارسال نکنید.</blockquote>
<a name="p12"></a><h2>ثبت خرید تکمیل‌شده</h2>
<p>برای هر خرید یک شناسهٔ پایدار رویداد و یک شناسهٔ یکتایی درخواست انتخاب کنید.</p>
<div dir="ltr"><bdi dir="ltr">POST /commerce/events/order-completed</bdi> &nbsp; <small>commerce:write</small></div><pre dir="ltr">{
  &quot;integrationId&quot;:7, &quot;eventId&quot;:&quot;shop-741-completed&quot;,
  &quot;occurredAt&quot;:&quot;2026-12-19T08:30:00Z&quot;,
  &quot;customer&quot;:{&quot;mobile&quot;:&quot;09XXXXXXXXX&quot;,&quot;firstName&quot;:&quot;سارا&quot;,
              &quot;lastName&quot;:&quot;نمونه&quot;,&quot;email&quot;:&quot;shopper@example.com&quot;},
  &quot;order&quot;:{&quot;externalId&quot;:&quot;741&quot;,&quot;currency&quot;:&quot;IRT&quot;,&quot;total&quot;:900000,
           &quot;subtotal&quot;:950000,&quot;discountTotal&quot;:50000,
           &quot;shippingTotal&quot;:0,&quot;taxTotal&quot;:0,&quot;paymentMethod&quot;:&quot;online&quot;,
           &quot;completedAt&quot;:&quot;2026-12-19T08:30:00Z&quot;},
  &quot;items&quot;:[{&quot;productExternalId&quot;:&quot;501&quot;,&quot;productName&quot;:&quot;کالای نمونه&quot;,
            &quot;sku&quot;:&quot;SKU-501&quot;,&quot;category&quot;:&quot;کتاب&quot;,&quot;quantity&quot;:2,
            &quot;unitPrice&quot;:450000,&quot;lineTotal&quot;:900000}]
}</pre>
<p>فیلدهای الزامی شامل <code>integrationId</code> عدد صحیح مثبت، <code>eventId</code>، <code>customer.mobile</code>، <code>order.externalId</code> و <code>order.total</code> هستند. شناسه‌های متنی را حداکثر ۱۹۱ کاراکتر بگیرید. مبالغ عدد صحیح نامنفی و واحد پیش‌فرض تومان است.</p>
<p>تاریخ‌ها را همراه منطقهٔ زمانی بفرستید. <code>orderedAt</code> و <code>paidAt</code> هم در order مجازند. حداکثر ۱۰۰۰ قلم ارسال کنید. قلم با تعداد غیرصحیح یا کمتر از یک ممکن است با هشدار کنار گذاشته شود.</p>
<pre dir="ltr">{&quot;success&quot;:true,&quot;status&quot;:&quot;processed&quot;,&quot;orderId&quot;:741,&quot;contactId&quot;:53,
 &quot;contactCreated&quot;:true,&quot;firstPurchase&quot;:true,
 &quot;automationsQueued&quot;:1,&quot;warnings&quot;:[]}</pre>
<p>ثبت اول ۲۰۱ است. تشخیص رویداد تکراری می‌تواند ۲۰۰ و <code>already_processed</code> بدهد. تکرار عین درخواست با همان هدر می‌تواند پاسخ اولیه را برگرداند. برای سفارش دیگر از همان eventId استفاده نکنید.</p>
<blockquote>تعداد اتوماسیون‌های واردشده به صف و warnings را بررسی کنید. ثبت خرید، ارسال قطعی پیامک را تضمین نمی‌کند.</blockquote>
<a name="p13"></a><h2>اتصال با SOAP 1.1</h2>
<p>قرارداد را در ابزار SOAP وارد کنید یا XML را مستقیم بفرستید.</p>
<div dir="ltr"><bdi dir="ltr">GET /soap?wsdl</bdi> &nbsp; <small>WSDL</small></div><pre dir="ltr">https://webservice.bizik.ir/v1/soap?wsdl</pre>
<div dir="ltr"><bdi dir="ltr">POST /soap</bdi> &nbsp; <small>text/xml  ·  UTF-8</small></div><pre dir="ltr">POST /v1/soap HTTP/1.1
Host: webservice.bizik.ir
Authorization: Bearer &lt;API_KEY&gt;
Content-Type: text/xml; charset=utf-8
SOAPAction: &quot;urn:bizik:sms:v1/GetBalance&quot;

&lt;s:Envelope xmlns:s=&quot;http://schemas.xmlsoap.org/soap/envelope/&quot;
            xmlns=&quot;urn:bizik:sms:v1&quot;&gt;
  &lt;s:Body&gt;&lt;GetBalance/&gt;&lt;/s:Body&gt;
&lt;/s:Envelope&gt;</pre>
<h3>بخشی از پاسخ مانده</h3><pre dir="ltr">&lt;GetBalanceResponse xmlns=&quot;urn:bizik:sms:v1&quot;&gt;
  &lt;success&gt;true&lt;/success&gt;
  &lt;walletBalance&gt;250000&lt;/walletBalance&gt;
  &lt;currency&gt;IRT&lt;/currency&gt;
  &lt;resultJson&gt;{&quot;success&quot;:true,&quot;walletBalance&quot;:250000,
  &quot;currency&quot;:&quot;IRT&quot;,&quot;smsBundleBalance&quot;:120}&lt;/resultJson&gt;
&lt;/GetBalanceResponse&gt;</pre>
<p>ابتدا XML را بخوانید و سپس مقدار متنی <code>resultJson</code> را به JSON تبدیل کنید. این فیلد برای اطلاعات بسته، فهرست پیام‌ها و گزارش‌های تو‌در‌تو لازم است. ترتیب عناصر را از WSDL بگیرید.</p>
<h3>هنگام خطا</h3><pre dir="ltr">&lt;detail&gt;&lt;error xmlns=&quot;urn:bizik:sms:v1&quot;&gt;
  &lt;code&gt;SMS_COST_CONFIRMATION_REQUIRED&lt;/code&gt;
  &lt;costAmount&gt;250&lt;/costAmount&gt;
&lt;/error&gt;&lt;/detail&gt;</pre>
<p>وضعیت HTTP و <code>s:Fault</code> را بررسی کنید. حتی در خطای HTTP بدنه را بخوانید. هدرهای احراز و یکتایی را در HTTP بگذارید. XML بدون فشرده‌سازی، حداکثر ۱ MiB و بدون DTD، تعریف Entity یا هدر سفارشی XML باشد.</p>
<a name="p14"></a><h2>مرجع عملیات SOAP</h2>
<p>در هر درخواست فقط یک عملیات در Body بگذارید. انتهای SOAPAction با نام آن یکی باشد.</p>
<table><tr><td><code>GetBalance</code></td><td><code>/account/balance</code></td></tr>
<tr><td><code>QuoteMessage</code></td><td><code>/messages/quote</code></td></tr>
<tr><td><code>SendMessage</code></td><td><code>/messages</code> ◆</td></tr>
<tr><td><code>QuoteBatch</code></td><td><code>/messages/batch/quote</code></td></tr>
<tr><td><code>SendBatch</code></td><td><code>/messages/batch</code> ◆</td></tr>
<tr><td><code>ReviewText</code></td><td><code>/text/review</code> ◆</td></tr>
<tr><td><code>QuoteOtp</code></td><td><code>/otp/quote</code></td></tr>
<tr><td><code>SendOtp</code></td><td><code>/otp/send</code> ◆</td></tr>
<tr><td><code>VerifyOtp</code></td><td><code>/otp/verify</code> ◆</td></tr>
<tr><td><code>GetRequest</code></td><td><code>/requests/{requestId}</code></td></tr>
<tr><td><code>GetDelivery</code></td><td><code>/messages/{requestId}/delivery</code></td></tr>
<tr><td><code>GetInbound</code></td><td><code>/inbound/messages</code></td></tr>
</table>
<p>◆ هدر یکتایی لازم است. نام ورودی‌ها مطابق JSON است. در گزارش‌ها شناسه را در عنصر <code>requestId</code> و در GetInbound پارامترها را با ترتیب afterId، limit، toNumber بگذارید. در GetBalance ورودی نداریم.</p>
<h3>نمونهٔ محتوای Body برای ارسال گروهی</h3><pre dir="ltr">&lt;SendBatch xmlns=&quot;urn:bizik:sms:v1&quot;&gt;
  &lt;recipients&gt;09XXXXXXXXX&lt;/recipients&gt;
  &lt;recipients&gt;09YYYYYYYYY&lt;/recipients&gt;
  &lt;text&gt;زمان مراجعه تغییر کرد.&lt;/text&gt;
  &lt;costConfirmation&gt;
    &lt;confirmed&gt;true&lt;/confirmed&gt;&lt;costAmount&gt;500&lt;/costAmount&gt;
  &lt;/costConfirmation&gt;
&lt;/SendBatch&gt;</pre>
<p>در SOAP مبلغ <code>QuoteBatch</code> را در <code>SendBatch</code> بگذارید. برای تکی و OTP هم به‌ترتیب از <code>QuoteMessage</code> و <code>QuoteOtp</code> استفاده کنید. برای پترن، عنصر <code>id</code> را درون <code>variables</code> بنویسید. کد ورود رشته است و صفر اول آن را حفظ کنید.</p>
<a name="p15"></a><h2>امضای پیام عملیاتی</h2>
<p>فقط برای رویدادهای مجاز و اتصال سروربه‌سرور تأییدشده</p>
<p>هر دو مجوز <code>sms:single:send</code> و <code>sms:transactional:send</code> لازم است. فیلد <code>operationalType</code> را در ارسال تکی و هر برآورد اختیاری بگذارید. این حالت برای اعلان عملیاتی بدون پسوند تبلیغاتی است. ارسال گروهی و پترن مجاز نیستند.</p>
<pre dir="ltr">{&quot;to&quot;:&quot;09XXXXXXXXX&quot;,&quot;text&quot;:&quot;سفارش ثبت شد.&quot;,
 &quot;operationalType&quot;:&quot;platform_online_sale&quot;}</pre>
<h3>نمونهٔ Node.js برای ساخت دو هدر</h3><pre dir="ltr">import { createHmac } from &#x27;node:crypto&#x27;;
function canonical(x) {
  if (x === null || typeof x !== &#x27;object&#x27;) return JSON.stringify(x);
  if (Array.isArray(x)) return &#x27;[&#x27; + x.map(canonical).join(&#x27;,&#x27;) + &#x27;]&#x27;;
  return &#x27;{&#x27; + Object.keys(x).sort().map(k =&gt;
    JSON.stringify(k) + &#x27;:&#x27; + canonical(x[k])).join(&#x27;,&#x27;) + &#x27;}&#x27;;
}
function sign(path, body, id = &#x27;&#x27;) {
  const t = String(Date.now());
  const data = [t, &#x27;POST&#x27;, path, id, canonical(body)].join(&#x27;\n&#x27;);
  const mac = createHmac(&#x27;sha256&#x27;, process.env.BIZIK_API_KEY)
    .update(data).digest(&#x27;hex&#x27;);
  return {
    &#x27;X-Bizik-Operational-Timestamp&#x27;: t,
    &#x27;X-Bizik-Operational-Signature&#x27;: &#x27;v1=&#x27; + mac
  };
}</pre>
<p>مسیر را بدون <code>/v1</code> بدهید. برای ارسال از <code>/messages</code> و مقدار هدر یکتایی استفاده کنید. برای برآورد اختیاری، مسیر <code>/messages/quote</code> و شناسهٔ خالی بدهید. هر درخواست را با بدنهٔ خودش امضا کنید. زمان میلی‌ثانیه‌ای ۱۳ رقمی باید حداکثر دو دقیقه اختلاف داشته باشد. در SOAP بدنهٔ معادل JSON و مسیر REST را امضا کنید.</p>
<h3>مقادیر مجاز operationalType</h3><pre dir="ltr">coach_class_enrollment    coach_class_registration
coach_attendance_link     coach_attendance_result
coach_attendance_reminder coach_class_renewal
coach_class_cancellation  coach_course_completion
coach_makeup_session      coach_settlement
coach_manager_registration
platform_online_sale      platform_online_settlement
site_transaction          site_ticket_reply</pre>
<a name="p16"></a><h2>خطاهای دسترسی و درخواست</h2>
<p>در پاسخ REST بر اساس code تصمیم بگیرید. متن error ممکن است تغییر کند.</p>
<pre dir="ltr">{&quot;success&quot;:false,&quot;code&quot;:&quot;IP_NOT_ALLOWED&quot;,
 &quot;detectedIp&quot;:&quot;203.0.113.10&quot;,&quot;ipApprovalStatus&quot;:&quot;pending&quot;}</pre>
<table><tr><td><code>API_KEY_REQUIRED / API_KEY_INVALID</code></td><td>ساختار Bearer و نسخهٔ جاری کلید را کنترل کنید.</td></tr>
<tr><td><code>API_KEY_INACTIVE</code></td><td>وضعیت تأیید، تعلیق، ابطال و انقضا را ببینید.</td></tr>
<tr><td><code>ACCOUNT_BLOCKED / ACCOUNT_ARCHIVED</code></td><td>وضعیت حساب را با پشتیبانی بررسی کنید.</td></tr>
<tr><td><code>IP_NOT_ALLOWED</code></td><td>نشانی خروجی سرور را در پنل تأیید کنید.</td></tr>
<tr><td><code>IP_COUNTRY_NOT_IRAN</code></td><td>محدودیت کشور یا تشخیص موقعیت IP را بررسی کنید.</td></tr>
<tr><td><code>SCOPE_REQUIRED</code></td><td>مجوز همان مسیر را برای همان کلید بگیرید.</td></tr>
<tr><td><code>SERVICE_ADDON_REQUIRED / PACKAGE_UPGRADE_REQUIRED</code></td><td>فعال‌سازی سرویس یا ارتقای بسته را بررسی کنید.</td></tr>
<tr><td><code>IDEMPOTENCY_KEY_REQUIRED</code></td><td>طول و نویسه‌های هدر یکتایی را اصلاح کنید.</td></tr>
<tr><td><code>IDEMPOTENCY_CONFLICT</code></td><td>بدنه یا عملیات با درخواست قبلی متفاوت است.</td></tr>
<tr><td><code>REQUEST_IN_PROGRESS</code></td><td>منتظر نتیجه بمانید و وضعیت را بخوانید.</td></tr>
<tr><td><code>API_RATE_LIMITED / TEXT_REVIEW_LIMIT</code></td><td>تعداد درخواست را کم کنید و با فاصلهٔ افزایشی تلاش کنید.</td></tr>
<tr><td><code>INVALID_TEXT / INVALID_CLIENT_MESSAGE_ID</code></td><td>طول متن و شناسهٔ پیام مشتری را کنترل کنید.</td></tr>
<tr><td><code>AI_UNAVAILABLE</code></td><td>نتیجه نامعلوم است. بررسی دستی لازم است.</td></tr>
<tr><td><code>MALICIOUS_PAYLOAD_BLOCKED</code></td><td>ارسال را متوقف و ورودی و قالب آن را بررسی کنید.</td></tr>
<tr><td><code>SOAP_INVALID / SOAP_CONTENT_TYPE</code></td><td>فضای نام، عملیات، هدر و نوع text/xml را بررسی کنید.</td></tr>
<tr><td><code>SOAP_BODY_ERROR</code></td><td>اندازه، فشرده‌سازی و خوانایی XML را بررسی کنید.</td></tr>
</table>
<blockquote>برای پشتیبانی، زمان درخواست، مسیر، وضعیت HTTP، کد خطا و شناسهٔ پیگیری را بفرستید. کلید یا کد ورود را ارسال نکنید.</blockquote>
<a name="p17"></a><h2>خطاهای ارسال و گزارش</h2>
<p>در خطاهای هزینه یا تحویل، ابتدا وضعیت درخواست قبلی را مشخص کنید.</p>
<table><tr><td><code>SENDER_ASSIGNMENT_REQUIRED</code></td><td>خط فعال و مجاز به حساب اختصاص دهید.</td></tr>
<tr><td><code>BATCH_PROVIDER_UNSUPPORTED</code></td><td>خط دیگری با قابلیت ارسال گروهی انتخاب کنید.</td></tr>
<tr><td><code>SMS_COST_CONFIRMATION_REQUIRED</code></td><td>در REST تغییر روش پرداخت را بررسی کنید. در SOAP مبلغ را با برآورد تازه تطبیق دهید.</td></tr>
<tr><td><code>INSUFFICIENT_WALLET_BALANCE</code></td><td>موجودی بسته و کیف پول را بررسی کنید.</td></tr>
<tr><td><code>SHARED_SERVICE_DAILY_LIMIT</code></td><td><code>429</code> یعنی سهمیهٔ خط اشتراکی تمام شده است. این محدودیت از سقف حساب جداست.</td></tr>
<tr><td><code>SMS_ORDER_STATE_CONFLICT / SMS_PROVIDER_FAILED</code></td><td>پیش از هر تکرار، وضعیت سفارش را بخوانید.</td></tr>
<tr><td><code>SMS_PATTERN_INPUT_CONFLICT / SMS_PATTERN_NOT_FOUND / SMS_PATTERN_VARIABLES_INVALID</code></td><td>شناسهٔ پترن، نبود text و ساختار variables.id را بررسی کنید.</td></tr>
<tr><td><code>OPERATIONAL_SIGNATURE_INVALID</code></td><td>زمان، مسیر، امضا و هدر یکتایی را تطبیق دهید.</td></tr>
<tr><td><code>OPERATIONAL_TYPE_INVALID / OPERATIONAL_BATCH_FORBIDDEN</code></td><td>نوع مجاز و ارسال تکی لازم است.</td></tr>
<tr><td><code>OTP_TEMPLATE_REQUIRED / OTP_TEMPLATE_NOT_APPROVED</code></td><td>قالب فعال متعلق به حساب و متن مصوب را انتخاب کنید.</td></tr>
<tr><td><code>OTP_CONTENT_RESTRICTED / OTP_WEB_ORIGIN_REQUIRES_DEDICATED_SENDER</code></td><td>محتوا و نوع خط WebOTP را بررسی کنید.</td></tr>
<tr><td><code>OTP_PENDING_APPROVAL / OTP_REJECTED</code></td><td>منتظر تصمیم بمانید یا دلیل رد را بررسی کنید.</td></tr>
<tr><td><code>OTP_INPUT_INVALID / OTP_NOT_FOUND</code></td><td>UUID، شش رقم و کلید سازنده را بررسی کنید.</td></tr>
<tr><td><code>OTP_RATE_LIMITED / OTP_PROVIDER_FAILED</code></td><td>تکرار خودکار را متوقف و وضعیت را بررسی کنید.</td></tr>
<tr><td><code>REQUEST_ID_INVALID / REQUEST_NOT_FOUND / DELIVERY_NOT_FOUND</code></td><td>شناسه، مالک درخواست و وجود سفارش را بررسی کنید.</td></tr>
<tr><td><code>LIMIT_INVALID / CURSOR_INVALID</code></td><td>اندازهٔ صفحه و شناسهٔ آخرین پیام را اصلاح کنید.</td></tr>
<tr><td><code>DEDICATED_NUMBER_REQUIRED / DESTINATION_INVALID</code></td><td>شمارهٔ اختصاصی فعال خود را انتخاب کنید.</td></tr>
</table>
<a name="p18"></a><h2>اجرای نمونه‌ها در Postman</h2>
<p>درخواست‌ها را جداگانه اجرا کنید. اجرای یک‌جای پوشه ممکن است سفارش واقعی ثبت کند.</p>
<p>فایل <code>Bizik.postman_collection.json</code> را Import کنید. ابتدا تنها Health را بفرستید. برای بقیهٔ درخواست‌ها یک محیط محلی خصوصی بسازید و مقدار apiKey را بدون پیشوند Bearer در آن قرار دهید. محیط حاوی کلید را به اشتراک نگذارید.</p>
<table><tr><td><code>baseUrl</code></td><td>آدرس پایهٔ آماده در مجموعه. انتهای آن اسلش نگذارید.</td></tr>
<tr><td><code>mobile / mobile2</code></td><td>شماره‌های تحت اختیار شما برای نمونه‌های تکی و گروهی.</td></tr>
<tr><td><code>amount / templateId</code></td><td>مبلغ برآورد فقط برای ارسال SOAP است. شناسهٔ عددی قالب برای OTP کاربرد دارد.</td></tr>
<tr><td><code>idempotencyKey</code></td><td>هر عملیات تازه شناسهٔ مستقل می‌خواهد. در تکرار شبکه ثابت بماند.</td></tr>
<tr><td><code>requestId / challengeId / code</code></td><td>از نتیجهٔ ارسال و ورودی کاربر پر کنید.</td></tr>
<tr><td><code>integrationId / eventId / externalId</code></td><td>شناسهٔ اتصال، رویداد و سفارش فروشگاه را تنظیم کنید.</td></tr>
</table>
<p>در REST ارسال مستقیم است. برای پیگیری، شناسهٔ پاسخ را دستی وارد کنید. پیش از ارسال SOAP نویسه‌های خاص متن را برای XML تبدیل کنید.</p>
<h3>رفع خطای اتصال فروشگاه</h3><table><tr><td><code>COMMERCE_INTEGRATION_NAME_INVALID / COMMERCE_INTEGRATION_TYPE_INVALID</code></td><td>نام و نوع اتصال را اصلاح کنید.</td></tr>
<tr><td><code>INTEGRATION_NOT_FOUND</code></td><td>اتصال فعال همین حساب را انتخاب کنید.</td></tr>
<tr><td><code>COMMERCE_USER_ID_FORBIDDEN</code></td><td>فیلد userId را حذف کنید.</td></tr>
<tr><td><code>COMMERCE_VALIDATION_ERROR / UNSUPPORTED_EVENT</code></td><td>نوع رویداد، موبایل، مبالغ و تاریخ‌ها را کنترل کنید.</td></tr>
<tr><td><code>EVENT_ID_CONFLICT</code></td><td>شناسهٔ قبلی به سفارش دیگری تعلق دارد.</td></tr>
</table>
<blockquote>برای خطای ۵xx یا قطع ارتباط، ابتدا وضعیت قبلی را بررسی کنید. اگر نتیجه نامشخص است درخواست یکسان را با همان هدر یکتایی تکرار کنید. پس از چند تلاش ناموفق با پشتیبانی تماس بگیرید.</blockquote>
<a name="p19"></a><h2>نمونه‌کدهای اتصال</h2>
<p>استعلام بدون ارسال پیامک با پنج زبان رایج، در کنار مثال‌های cURL</p>
<p>نمونه‌های زیر با کلید محیطی <code>BIZIK_API_KEY</code> وضعیت HTTP استعلام مانده را نمایش می‌دهند.</p>
<h3>Python 3</h3><pre dir="ltr">import os, urllib.request
url = &#x27;https://webservice.bizik.ir/v1/account/balance&#x27;
key = os.environ[&#x27;BIZIK_API_KEY&#x27;]
req = urllib.request.Request(url, headers={&#x27;Authorization&#x27;:&#x27;Bearer &#x27;+key})
with urllib.request.urlopen(req, timeout=10) as res:
    print(res.status)</pre>
<h3>Node.js 20+</h3><pre dir="ltr">const url = &#x27;https://webservice.bizik.ir/v1/account/balance&#x27;;
const headers = {Authorization: &#x27;Bearer &#x27; + process.env.BIZIK_API_KEY};
fetch(url, {headers, signal: AbortSignal.timeout(10000)})
  .then(r =&gt; console.log(r.status)).catch(() =&gt; console.error(&#x27;Network&#x27;));</pre>
<h3>PHP + cURL</h3><pre dir="ltr">&lt;?php
$c = curl_init(&#x27;https://webservice.bizik.ir/v1/account/balance&#x27;);
curl_setopt_array($c, [CURLOPT_RETURNTRANSFER =&gt; true,
  CURLOPT_TIMEOUT =&gt; 10, CURLOPT_HTTPHEADER =&gt;
  [&#x27;Authorization: Bearer &#x27;.getenv(&#x27;BIZIK_API_KEY&#x27;)]]);
$body = curl_exec($c);
echo curl_getinfo($c, CURLINFO_HTTP_CODE);</pre>
<h3>C# / .NET</h3><pre dir="ltr">using System;
using System.Net.Http;
using var http = new HttpClient { Timeout = TimeSpan.FromSeconds(10) };
var key = Environment.GetEnvironmentVariable(&quot;BIZIK_API_KEY&quot;);
http.DefaultRequestHeaders.Authorization = new(&quot;Bearer&quot;, key);
var url = &quot;https://webservice.bizik.ir/v1/account/balance&quot;;
using var res = await http.GetAsync(url);
Console.WriteLine((int)res.StatusCode);</pre>
<h3>Java 11+ / JShell</h3><pre dir="ltr">import java.net.http.*;
var api = &quot;https://webservice.bizik.ir/v1/account/balance&quot;;
var url = java.net.URI.create(api);
var key = System.getenv(&quot;BIZIK_API_KEY&quot;);
var b = HttpRequest.newBuilder(url).timeout(java.time.Duration.ofSeconds(10));
var req = b.header(&quot;Authorization&quot;, &quot;Bearer &quot; + key).GET().build();
var client = HttpClient.newHttpClient();
var r = client.send(req, HttpResponse.BodyHandlers.ofString());
System.out.println(r.statusCode());</pre>
<a name="site-events"></a><a name="p20"></a>
<h2>ارسال پیامک خدماتی بیزیک</h2>
<p>در پنل کاربر، بخش «وب‌سرویس ← مستندات API و برنامه‌نویسی» را باز کنید. شمارهٔ مجاز حساب و نوع پیام را انتخاب کنید. نمونه‌کد آمادهٔ کپی است.</p>
<a name="site-template"></a><h3>ارسال پیامک خدماتی با قالب</h3>
<p>فایل <a href="bizik-site.mjs">bizik-site.mjs</a> را کنار کد سایت بگذارید. روی سرور، کلید دارای مجوز ارسال تکی را در <code>BIZIK_API_KEY</code> و خط مجاز حساب را در <code>BIZIK_SITE_SENDER</code> قرار دهید. شمارهٔ گیرنده را در نمونه تغییر دهید.</p>
<pre dir="ltr">import { sendSiteEvent } from "./bizik-site.mjs";
await sendSiteEvent({
  sender: process.env.BIZIK_SITE_SENDER, to: "09XXXXXXXXX",
  event: "payment", variables: { id: "42", status: "paid" },
  eventId: "payment-42"
});</pre>
<p>برای هر رویداد و گیرنده، <code>eventId</code> یکتا بسازید. اگر پاسخ نرسید، همان شناسه و بدنه را با همان کلید API تکرار کنید.</p>
<table>
<tr><td>payment · invoice · shipment</td><td>پرداخت، فاکتور و ارسال کالا</td></tr>
<tr><td>appointment · ticket · order · login</td><td>نوبت، تیکت، سفارش و ورود سایت</td></tr>
<tr><td>site.custom.42.v1</td><td>قالب اختصاصی پس از تأیید مدیر</td></tr>
</table>
<a name="site-text"></a><h3>ارسال پیامک خدماتی بدون قالب</h3>
<p>خط باید برای این روش مجاز باشد. کلید به مجوز تکی و تراکنشی نیاز دارد. ابزار <a href="bizik-site.mjs">bizik-site.mjs</a> روی Node.js 20 یا جدیدتر درخواست را امضا می‌کند.</p>
<p>اگر مدیر خط «خدماتی اشتراکی آزاد» را به حساب شما اختصاص داده، با احراز سطح ۲ و دسترسی پایهٔ API می‌توانید بدون خرید سرویس اتصال به سایت یا ثبت قالب ارسال کنید.</p>
<pre dir="ltr">import { sendSiteEvent } from "./bizik-site.mjs";
await sendSiteEvent({
  sender: process.env.BIZIK_SITE_SENDER, to: "09XXXXXXXXX",
  operationalType: "site_transaction", text: "پرداخت سفارش ۴۲ ثبت شد.",
  eventId: "payment-42"
});</pre>
<p>برای پاسخ تیکت، نوع پیام را <code>site_ticket_reply</code> بگذارید.</p>
<p>در پنل <a href="https://www.bizik.ir/dashboard/sms/developer">شماره‌های اتصال به وب‌سرویس</a> خط مجاز خود را انتخاب کنید. برای خط ویژهٔ OTP از <code>POST /otp/send</code> استفاده کنید.</p>
<blockquote>ابزار مستقیم <code>POST /messages</code> را اجرا می‌کند. با گزینهٔ اختیاری <code>maxCost</code> به تومان، ابتدا برآورد می‌گیرد و اگر مبلغ نامعتبر یا بیش از سقف باشد، ارسال را متوقف می‌کند. مبلغ نهایی هنگام ثبت می‌تواند تغییر کند.</blockquote>

<p>فونت <a href="OFL.txt">Vazirmatn · SIL OFL 1.1</a></p>
</div>

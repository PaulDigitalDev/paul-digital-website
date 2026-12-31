export type AppStatus = "Published" | "Preview" | "Coming Soon" | "In Development";

export interface App {
  slug: string;
  name: string;
  description: string;
  purpose: string;
  status: AppStatus;
  code: string;
  icon?: string;
  platform?: string;
  playUrl?: string;
  packageName?: string;
  /** Direct link to a preview APK. Omit until the file is hosted somewhere. */
  previewApkUrl?: string;
  /** <title> for the app's detail page. */
  metaTitle: string;
  /** Meta description for the app's detail page. */
  metaDescription: string;
  /** Longer explanation shown on the app's detail page. */
  overview: string[];
  /** Typical situations the app is useful for. */
  uses: string[];
  /** Background a user may want before choosing or using the app. */
  background?: { heading: string; paragraphs: string[] };
  /** Web tools and guides on this site that do related jobs. */
  related: { href: string; label: string }[];
}

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export const apps = {
  "aesthetic-minimal-widgets": {
    slug: "aesthetic-minimal-widgets",
    name: "Aesthetic & Minimal Widgets",
    description: "Home screen widgets in 1,444 styles: clock, weather, battery, photo, notes and more.",
    purpose: "Add styled widgets to an Android home screen.",
    status: "Published",
    code: "WGT",
    icon: "/apps/aesthetic-widgets-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.aesthetic.minimal.widget.theme",
    playUrl: play("com.pauldigital.aesthetic.minimal.widget.theme"),
    metaTitle: "Aesthetic & Minimal Widgets for Android — Paul Digital",
    metaDescription:
      "Aesthetic & Minimal Widgets is a Paul Digital Android app with 1,444 home screen widget styles: clock, calendar, weather, battery, photo and notes.",
    overview: [
      "Aesthetic & Minimal Widgets gives your Android home screen a new look. It has 19 widget types in 1,444 styles, from clean and minimal to pastel, neon, retro and glass.",
      "Widgets include clock, date, calendar, moon phase, weather, battery, photo, countdown, notes, daily quotes, water and habit trackers, a savings goal and a profile card. They come in small, wide and square sizes and work with any launcher.",
      "The app is free, with ads inside the app but never on the widgets. A single one-time purchase unlocks every style and removes the ads. No account is needed, and everything except weather works offline.",
    ],
    uses: [
      "Building a home screen where the clock, weather and battery match",
      "Keeping a favourite photo, a note or a countdown in view",
      "Tracking water, habits or a savings goal without opening an app",
    ],
    related: [
      { href: "/apps/dot-matrix-widgets/", label: "Dot Matrix Widgets: Anything (Android app)" },
      { href: "/apps/", label: "All Paul Digital apps" },
    ],
  },
  "dot-matrix-widgets": {
    slug: "dot-matrix-widgets",
    name: "Dot Matrix Widgets: Anything",
    description: "Dot matrix clocks, weather, battery, steps and more for a clean home screen. No ads.",
    purpose: "Add dot matrix widgets to an Android home screen.",
    status: "Published",
    code: "DOT",
    icon: "/apps/anything-widgets-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.nothing.widgets",
    playUrl: play("com.pauldigital.nothing.widgets"),
    metaTitle: "Dot Matrix Widgets: Anything for Android — Paul Digital",
    metaDescription:
      "Dot Matrix Widgets: Anything is a Paul Digital Android app with 25 dot matrix widget types in more than 2,900 styles. Pay once, no ads, no account.",
    overview: [
      "Dot Matrix Widgets: Anything brings a clean, monochrome dot matrix look to your Android home screen. It has 25 widget types in more than 2,900 styles, with 28 colour palettes.",
      "There are digital and analog clocks, date, calendar, moon phase, weather, battery, steps and compass widgets, plus notes, countdown, habit and water trackers, shortcut tiles, a voice recorder and small home screen games.",
      "It is a paid app: you pay once and every style is included, with no ads, subscription or account. It works offline, except for weather. The step widget asks for the activity permission.",
      "Some shortcut tiles open your phone's own settings screen, because Android does not let apps switch WiFi or Bluetooth directly.",
    ],
    uses: [
      "Setting up a minimal black and white home screen",
      "Seeing time, weather, battery and steps in one matching style",
      "Reaching the flashlight, camera or voice recorder with one tap",
    ],
    related: [
      { href: "/apps/aesthetic-minimal-widgets/", label: "Aesthetic & Minimal Widgets (Android app)" },
      { href: "/apps/", label: "All Paul Digital apps" },
    ],
  },
  "glass-widgets": {
    slug: "glass-widgets",
    name: "Glass Widgets: Liquid & Dark",
    description: "Liquid, dark and tinted glass widgets for clocks, weather, battery and more. No ads.",
    purpose: "Add glass-style widgets to an Android home screen.",
    status: "Published",
    code: "GLS",
    icon: "/apps/glass-widgets-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.glass.widgets",
    playUrl: play("com.pauldigital.glass.widgets"),
    metaTitle: "Glass Widgets: Liquid & Dark for Android — Paul Digital",
    metaDescription:
      "Glass Widgets is a Paul Digital Android app with liquid, dark and tinted glass home screen widgets: clock, weather, battery, calendar and more. No ads.",
    overview: [
      "Glass Widgets gives your Android home screen a see-through glass look. Pick Liquid, Balanced or Frosted once and every widget follows, in light, dark or tinted colours. On Android 12 and newer the glass can also take its colours from your wallpaper.",
      "There are digital, analog and hybrid clocks, date, calendar, moon phase, weather, battery, steps and compass widgets. You also get notes, to-do, habit, water and countdown widgets, a photo widget, a working calculator, app shortcuts and small games such as tic-tac-toe.",
      "Each widget has its own opacity, colour, font and size settings. Search, favourites and a random button help you find a style, and a set of glass wallpapers is included.",
      "It is a paid app: you pay once and everything is included, with no ads, in-app purchases or account. It works offline, except for weather, where you type your city.",
    ],
    uses: [
      "Giving the whole home screen one matching glass look",
      "Seeing the time, weather and battery at a glance",
      "Keeping notes, habits and countdowns in view",
    ],
    related: [
      { href: "/apps/tonal-widgets/", label: "Tonal Widgets: Material You 3 (Android app)" },
      { href: "/apps/dot-matrix-widgets/", label: "Dot Matrix Widgets: Anything (Android app)" },
      { href: "/apps/", label: "All Paul Digital apps" },
    ],
  },
  "tonal-widgets": {
    slug: "tonal-widgets",
    name: "Tonal Widgets: Material You 3",
    description: "Soft, colourful Material You widgets that can follow your wallpaper colours. No ads.",
    purpose: "Add Material You style widgets to an Android home screen.",
    status: "Published",
    code: "TNL",
    icon: "/apps/tonal-widgets-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.widgets.material.you",
    playUrl: play("com.pauldigital.widgets.material.you"),
    metaTitle: "Tonal Widgets: Material You 3 for Android — Paul Digital",
    metaDescription:
      "Tonal Widgets is a Paul Digital Android app with about 5,000 Material You widget styles: clock, weather, battery, calendar, notes and more. No ads.",
    overview: [
      "Tonal Widgets brings the soft shapes and colours of Material You to your home screen. It has 23 widget types in about 5,000 styles, and on Android 12 and newer the widgets can match your wallpaper.",
      "Clocks come in digital, analog and hybrid designs, with shapes such as cookie, flower and clover. There are also weather, battery, storage and memory, steps, compass, water, calendar, to-do, notes, countdown, habit and quote widgets, plus app shortcuts, contacts and a profile card.",
      "An editor with a live preview lets you change colours, opacity, shape, font, text size and date format for each widget.",
      "It is a paid app: you pay once, with no ads, subscription or in-app purchases. Widgets update most reliably when battery restrictions are turned off for the app. Tonal Widgets is not affiliated with Google.",
    ],
    uses: [
      "Matching your widgets to your wallpaper colours",
      "Putting your favourite apps and contacts one tap away",
      "Seeing storage, battery and steps without opening an app",
    ],
    related: [
      { href: "/apps/glass-widgets/", label: "Glass Widgets: Liquid & Dark (Android app)" },
      { href: "/apps/aesthetic-minimal-widgets/", label: "Aesthetic & Minimal Widgets (Android app)" },
      { href: "/apps/", label: "All Paul Digital apps" },
    ],
  },
  "depthly": {
    slug: "depthly",
    name: "Depthly: Depth Wallpaper Clock",
    description: "Live wallpapers with the clock behind the subject. Pick a design or use your own photo.",
    purpose: "Set a live wallpaper with a clock behind the subject of the picture.",
    status: "Published",
    code: "DPT",
    icon: "/apps/depthly-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.live.clock.wallpapers",
    playUrl: play("com.pauldigital.live.clock.wallpapers"),
    metaTitle: "Depthly: Depth Wallpaper Clock for Android — Paul Digital",
    metaDescription:
      "Depthly is a Paul Digital Android app with depth effect live wallpapers. The clock sits behind the subject, and you can make your own from any photo.",
    overview: [
      "Depthly is a live wallpaper app that places the clock and date behind the subject of the picture, so a mountain, an animal or a person stands in front of the time. It comes with 99 wallpapers in 17 categories, from nature and space to neon and pencil sketch.",
      "You can also make your own from a photo in your gallery. The subject is cut out on your phone and the photo is not uploaded.",
      "The editor has 22 clock formats and more than 30 fonts, with gradients, glow, outline and shadow effects. Drag the clock and date to where you want them, choose 12 or 24 hour time and add your own text.",
      "To save battery, the wallpaper redraws once a minute and pauses when the screen is off or an app covers it.",
      "Depthly is free, with ads in the app but never on the wallpaper. A short video unlocks a single premium wallpaper. A one-time purchase unlocks them all, lets you make as many of your own as you like and removes the ads.",
    ],
    uses: [
      "Turning a photo of your family, pet or trip into a clock wallpaper",
      "Making the clock part of the picture instead of covering it",
      "Matching the clock's font and colours to your wallpaper",
    ],
    related: [
      { href: "/apps/anime-live-clock-wallpapers/", label: "Anime Live Clock Wallpapers (Android app)" },
      { href: "/apps/lumio-launcher/", label: "Lumio Launcher: Home Screen (Android app)" },
      { href: "/apps/", label: "All Paul Digital apps" },
    ],
  },
  "anime-live-clock-wallpapers": {
    slug: "anime-live-clock-wallpapers",
    name: "Anime Live Clock Wallpapers",
    description: "Original anime-style live wallpapers with the clock behind the character and 3D tilt.",
    purpose: "Set an anime-style live wallpaper with a clock behind the character.",
    status: "Published",
    code: "ANM",
    icon: "/apps/anime-depth-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.anime.depth.clock.wallpapers",
    playUrl: play("com.pauldigital.anime.depth.clock.wallpapers"),
    metaTitle: "Anime Live Clock Wallpapers for Android — Paul Digital",
    metaDescription:
      "Anime Live Clock Wallpapers is a Paul Digital Android app with original anime-style wallpapers, a live clock behind the character, 3D tilt and sakura petals.",
    overview: [
      "Anime Live Clock Wallpapers puts a live clock behind an original anime-style character. There are 59 wallpapers in 10 categories, including Chill, Dreamy Sky, Cyberpunk, Samurai, Sakura and Night City. The characters are our own and do not come from any existing show or game.",
      "The picture moves gently as you tilt the phone, and you can choose how strong that is or turn it off. You can also add falling sakura petals or rain to any wallpaper.",
      "Move, resize and rotate the clock, date and your own text, with 22 time formats, more than 30 fonts and effects such as glow, outline and pencil sketch. You can make a wallpaper from your own photo too; it is cut out on your phone.",
      "The wallpaper animates only while you can see it, and Battery Saver turns the tilt and falling effects off.",
      "Most wallpapers are free, with ads in the app but never on the wallpaper. A short video unlocks a single premium wallpaper, and a one-time purchase unlocks everything and removes the ads.",
    ],
    uses: [
      "Giving your home screen an anime look with a clock that fits it",
      "Adding falling petals or rain to a wallpaper",
      "Making a depth clock wallpaper from your own picture",
    ],
    related: [
      { href: "/apps/depthly/", label: "Depthly: Depth Wallpaper Clock (Android app)" },
      { href: "/apps/lumio-launcher/", label: "Lumio Launcher: Home Screen (Android app)" },
      { href: "/apps/", label: "All Paul Digital apps" },
    ],
  },
  "lumio-launcher": {
    slug: "lumio-launcher",
    name: "Lumio Launcher: Home Screen",
    description: "A clean home screen launcher that works with any icon pack. Free, no ads.",
    purpose: "Replace the Android home screen with a clean, customisable launcher.",
    status: "Published",
    code: "LUM",
    icon: "/apps/lumio-launcher-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.launcher.lumio",
    playUrl: play("com.pauldigital.launcher.lumio"),
    metaTitle: "Lumio Launcher: Home Screen for Android — Paul Digital",
    metaDescription:
      "Lumio Launcher is a Paul Digital Android home screen launcher with list and grid layouts, widgets and support for any icon pack. Free, with no ads.",
    overview: [
      "Lumio Launcher replaces your phone's home screen. Choose the List home, with a clock, your favourite apps and an A to Z strip along the edge, or the Grid home, with pages, a dock and folders.",
      "It works with any icon pack you have installed, or with your apps' own icons, and it can hold widgets from any app. Clock, date, battery and notes widgets are built in. The app drawer has search with a calculator and unit conversion, custom tabs and hidden apps.",
      "The launcher is free, has no ads, needs no account and works offline. Your list of apps stays on your phone.",
      "Lumio Pro is an optional one-time purchase. It adds custom gestures, notification badges, backup and restore, a theme editor, widget stacks and more page effects and clock styles.",
      "Notification access and the accessibility service are optional and off by default. They are used only for badges and notifications, and for locking the screen or opening recent apps with a gesture.",
    ],
    uses: [
      "Finding any app quickly with one thumb",
      "Using an icon pack your phone's own launcher does not support",
      "Setting up a calmer home screen without ads",
    ],
    related: [
      { href: "/apps/glass-widgets/", label: "Glass Widgets: Liquid & Dark (Android app)" },
      { href: "/apps/depthly/", label: "Depthly: Depth Wallpaper Clock (Android app)" },
      { href: "/apps/", label: "All Paul Digital apps" },
    ],
  },
  "image-to-pdf-converter": {
    slug: "image-to-pdf-converter",
    name: "JPG to PDF Converter: KB Size",
    description: "Turn photos into a PDF offline and set its size in KB.",
    purpose: "Convert images to PDF files offline.",
    status: "Published",
    code: "PDF",
    icon: "/apps/image-to-pdf-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.imagetopdf",
    playUrl: play("com.pauldigital.imagetopdf"),
    metaTitle: "JPG to PDF Converter: KB Size for Android — Paul Digital",
    metaDescription:
      "JPG to PDF Converter is a Paul Digital Android app that turns photos into a PDF, sets its size in KB and keeps your files on your phone.",
    overview: [
      "JPG to PDF Converter turns up to 50 photos or images on your Android phone into one PDF file. It is designed for the everyday case of having pictures of documents, receipts, notes or certificates in your gallery and needing to send them as a single, tidy PDF.",
      "The conversion happens on the phone itself, so your images are not uploaded to a server to create the PDF. That makes it suitable for private papers such as ID cards and bank letters, and means it keeps working without a data connection.",
      "You can crop, rotate and reorder pages, then compress the PDF to a size you choose in KB or MB. Compressed pages become images, so their text can no longer be selected. The app can also merge PDFs, add a password and sign pages.",
      "Every tool is free, with ads. A one-time purchase removes the ads.",
      "If you are on a computer instead, the free JPG to PDF tool on this website does a similar job in the browser.",
    ],
    uses: [
      "Combining photos of a multi-page document into one PDF to email or upload",
      "Sending certificates, mark sheets or ID copies to an office or employer",
      "Keeping receipts and bills as PDFs for records",
      "Turning class notes or whiteboard photos into a shareable document",
    ],
    related: [
      { href: "/jpg-to-pdf/", label: "JPG to PDF (web tool)" },
      { href: "/guides/make-a-small-pdf-from-photos/", label: "Guide: how to turn photos into a small PDF" },
      { href: "/guides/scan-documents-with-your-phone/", label: "Guide: scanning documents with your phone" },
    ],
  },
  "word-to-pdf-converter": {
    slug: "word-to-pdf-converter",
    name: "Word to PDF Converter: DOCX",
    description: "Convert Word DOCX files to PDF on Android, without uploading them.",
    purpose: "Convert Word (.docx) documents into PDF files on an Android phone.",
    status: "Published",
    code: "DOC",
    icon: "https://play-lh.googleusercontent.com/B_kya1ui1FZhdF_9yRY1ULKR16ql1bwpNZRVYama8rXbRZZpwsDKSlifzvhAUgZYZZwLYudSIQxSWKgesBny=w240-h480-rw",
    platform: "Android",
    packageName: "com.pauldigital.wordtopdfconverter",
    playUrl: play("com.pauldigital.wordtopdfconverter"),
    metaTitle: "Word to PDF Converter: DOCX for Android — Paul Digital",
    metaDescription: "Word to PDF Converter is a Paul Digital Android app that turns DOCX files into PDF on your phone. View, zoom, rename, save and share the PDF.",
    overview: [
      "Word to PDF Converter turns Word documents into PDF files directly on your phone or tablet. Choose a .docx file, or open one from a chat, an email or your file manager, and the PDF is made right away. The conversion works offline, and your documents are never uploaded.",
      "Text styles, lists, tables, pictures, headers, footers, page numbers, footnotes and text boxes are carried over. You can look at every page and zoom in before you save or share the PDF.",
      "The app reads .docx files only, not older .doc files or files with a password. Charts, equations and some special graphics are not drawn yet, and the app tells you when something is missing.",
      "All features are free, with ads. A one-time purchase removes the ads.",
    ],
    uses: [
      "Sending a resume or cover letter as a PDF from your phone",
      "Submitting assignments or forms that must be in PDF",
      "Sharing a document so it looks the same on every device",
    ],
    background: {
      heading: "Why convert Word to PDF before sending",
      paragraphs: [
        "A Word file can look different on another phone or computer if fonts, page size or the app version differ, so headings move and pages break in new places. A PDF fixes the layout at the moment of conversion. Before converting, it is worth checking page breaks, fonts and images; the guide below lists the checks.",
      ],
    },
    related: [
      { href: "/guides/preparing-text-for-a-pdf/", label: "Guide: preparing a document before converting it to PDF" },
      { href: "/jpg-to-pdf/", label: "JPG to PDF (web tool)" },
    ],
  },
  "compress-image-size": {
    slug: "compress-image-size",
    name: "Compress Image to 50KB, 100KB",
    description: "Reduce photo file size in KB on Android.",
    purpose: "Reduce the file size of photos on an Android phone, for example to meet an upload limit.",
    status: "Published",
    code: "KB",
    icon: "https://play-lh.googleusercontent.com/1xjhcTFjnUA-6qoNIur8My9i7mykHwrLVpTlrZAjEu_tqVWj8uYehr6ZS5H6WBA_raDNpX_8hKf24CKKh-_D-7w=w240-h480-rw",
    platform: "Android",
    packageName: "com.pauldigital.compressimagesize",
    playUrl: play("com.pauldigital.compressimagesize"),
    metaTitle: "Compress Image to 50KB, 100KB for Android — Paul Digital",
    metaDescription:
      "Compress Image to 50KB, 100KB is a Paul Digital Android app for making photos smaller in KB, for example to fit an online form's upload limit.",
    overview: [
      "Compress Image to 50KB, 100KB is an Android app for making photos smaller. Its main job is the common problem of an online form, portal or chat refusing a photo because it is too large, and needing the file to come in under a limit such as 50 KB or 200 KB.",
      "Choose a ready-made size from 20 KB to 1 MB, or type your own. It can compress up to 30 photos at once, compare before and after, limit the width and height, and save as JPG, PNG or WebP. Photos are processed on your phone, offline.",
      "Every feature is free, with ads. A one-time purchase removes the ads.",
      "If you are on a computer, or prefer not to install an app, the web version on this website does the same kind of job in the browser, with preset pages for common targets.",
    ],
    uses: [
      "Preparing exam, job and government application photos and signatures",
      "Shrinking photos before emailing or sharing them",
      "Freeing space by keeping smaller copies of large photos",
    ],
    related: [
      { href: "/image-compressor/", label: "Image Compressor (web tool)" },
      { href: "/guides/compress-image-to-specific-kb-size/", label: "Guide: how to compress an image to an exact KB size" },
      { href: "/guides/photo-and-signature-size-for-online-forms/", label: "Guide: photo and signature size for online forms" },
    ],
  },
  "photo-exif-editor": {
    slug: "photo-exif-editor",
    name: "GPS Photo Stamp & EXIF Editor",
    description: "Add a map, address and date stamp to photos, or change the location and date saved inside them.",
    purpose: "Add GPS stamps to photos and view, edit or remove their location, date and other EXIF details.",
    status: "Published",
    code: "EXIF",
    icon: "/apps/photo-exif-editor-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.photoexifeditor.gps.date.metadata",
    playUrl: play("com.pauldigital.photoexifeditor.gps.date.metadata"),
    metaTitle: "GPS Photo Stamp & EXIF Editor for Android — Paul Digital",
    metaDescription: "Add a GPS map stamp to photos, change a photo's location or date, and view or remove EXIF data on Android. Your photos are never uploaded.",
    overview: [
      "GPS Photo Stamp & EXIF Editor puts the map, address, coordinates, date and time on photos you already have, or on new photos taken with its stamp camera. There are four stamp styles, and you can add your own note and logo.",
      "It also changes the details saved inside a photo. Search for a place, tap it on the map or type coordinates to set the location, and correct the date and time. This works for videos too (MP4, MOV and 3GP). Before you share a photo, you can remove its location, camera and other metadata.",
      "Photos are processed on your phone and never uploaded. Maps and addresses need the internet: the map service gets the coordinates, not your photo.",
      "Working on one photo at a time is free, with ads. Premium is a one-time payment for many photos and whole folders at once, Google Photos and Snapchat exports, and no ads.",
      "A stamp shows details that are saved in the photo or entered by you, so it is not proof of when or where a photo was taken. The app was called Photo EXIF Editor before.",
    ],
    uses: [
      "Showing the place, date and time on site visit, delivery or travel photos",
      "Fixing the date on photos from a camera whose clock was wrong",
      "Adding or correcting the location of photos taken with location tagging off",
      "Removing location details before you share a photo",
      "Turning HEIC photos into JPEG or PNG with the date and location kept",
    ],
    background: {
      heading: "What EXIF metadata is",
      paragraphs: [
        "EXIF is a block of information that cameras and phones save inside each photo. It commonly includes the date and time, camera make and model, exposure settings and, if location tagging is on, precise GPS coordinates. Galleries use it to sort photos and show them on a map; anyone you send the original file to can also read it. The guide below explains what it reveals and which sharing methods keep or remove it.",
      ],
    },
    related: [
      { href: "/image-metadata/", label: "Image metadata viewer (web tool)" },
      { href: "/guides/remove-location-from-photos-exif/", label: "Guide: what EXIF reveals and how to remove location" },
    ],
  },
  "receipt-scanner": {
    slug: "receipt-scanner",
    name: "Receipt Scanner: Tax Organizer",
    description: "Scan receipts, track business expenses and mileage, and export records for tax. Works offline.",
    purpose: "Scan receipts and keep expense records for tax, on your phone.",
    status: "Published",
    code: "RCT",
    icon: "/apps/receipt-scanner-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.receiptscanner",
    playUrl: play("com.pauldigital.receiptscanner"),
    metaTitle: "Receipt Scanner: Tax Organizer for Android — Paul Digital",
    metaDescription: "Receipt Scanner is a Paul Digital Android app that scans receipts, tracks expenses and mileage and exports records for tax. Offline, no account, no ads.",
    overview: [
      "Receipt Scanner: Tax Organizer is an Android app for self-employed people and small businesses who keep their own expense records. Photograph a receipt and the app reads the shop, date, total, tax and payment method on your phone, then files it in a category.",
      "It also tracks income, budgets and mileage, and exports PDF, Excel and CSV reports, a ZIP of your receipt photos, and files for accounting software such as QuickBooks, Xero and FreeAgent.",
      "It works offline, needs no account and has no ads. Your receipts and records are kept on your device.",
      "Everything is free for 7 days from your first scan. After that, scanning needs a single one-time payment, not a subscription. Adding receipts by hand, and opening, editing, backing up and exporting what you saved, stay free.",
    ],
    uses: [
      "Keeping receipts for business expenses in one place",
      "Sorting expenses by category before a tax return",
      "Replacing a shoebox of paper receipts",
    ],
    related: [
      { href: "/receipt-scanner/", label: "Receipt Scanner for US and UK self-employed" },
      { href: "/mileage-log-app/", label: "Mileage log app (IRS and HMRC rates)" },
      { href: "/self-employed-receipts-guide/", label: "Guide: which receipts should a self-employed person keep?" },
      { href: "/expense-tracker-no-subscription/", label: "Expense tracker with no subscription" },
      { href: "/tools/", label: "All web tools" },
    ],
  },
  "subcontractor-tax-rebate": {
    slug: "subcontractor-tax-rebate",
    name: "Subcontractor Tax Rebate Calc",
    description: "Estimate your UK subcontractor tax refund and keep deductions, expenses and mileage together.",
    purpose: "Estimate a UK construction subcontractor's tax refund and keep the records behind it.",
    status: "Published",
    code: "TAX",
    icon: "/apps/subcontractor-tax-rebate-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.cistaxrebatecalculator",
    playUrl: play("com.pauldigital.cistaxrebatecalculator"),
    metaTitle: "Subcontractor Tax Rebate Calc for Android — Paul Digital",
    metaDescription:
      "Subcontractor Tax Rebate Calc is a Paul Digital Android app for UK construction subcontractors: estimate your refund and track deductions and expenses.",
    overview: [
      "Subcontractor Tax Rebate Calc is for self-employed construction workers in the UK who are paid under the Construction Industry Scheme (CIS). Add each payment, and the home screen shows the tax refund you may be due, or the tax you may have to pay, for the year.",
      "Deductions are worked out on labour only, not on materials or VAT, at 20%, 30% or 0% for each contractor. The estimate covers Income Tax and Class 4 National Insurance for England, Wales, Northern Ireland and Scotland, and can include income from a job, pension or rent.",
      "You can also record expenses and mileage, check your records against the statements your contractors give you, and export a summary for your accountant as PDF, CSV or Excel.",
      "The free version covers up to 2 contractors. A one-time purchase, not a subscription, adds unlimited contractors, the statement check, receipt photos, exports, and backup and restore. There are no ads and no account, and your records stay on your phone.",
      "The result is an estimate, not tax advice. The app does not send anything to HMRC and is not affiliated with HMRC or any government body. It uses rates for the 2025/26 and 2026/27 tax years.",
    ],
    uses: [
      "Seeing whether you may be owed a refund before you file",
      "Checking the deductions on each contractor's statement",
      "Keeping tools, travel and mileage costs together through the year",
      "Sending your accountant one tidy summary",
    ],
    related: [
      { href: "/apps/receipt-scanner/", label: "Receipt Scanner: Tax Organizer (Android app)" },
      { href: "/uk-take-home-pay-calculator/", label: "UK take-home pay calculator (web tool)" },
      { href: "/self-employed-receipts-guide/", label: "Guide: which receipts should a self-employed person keep?" },
      { href: "/apps/", label: "All Paul Digital apps" },
    ],
  },
  "wifi-analyzer-scanner": {
    slug: "wifi-analyzer-scanner",
    name: "WiFi Analyzer: Channel & Speed",
    description: "Find out why your WiFi is slow, pick the best channel, test your speed and see who is connected.",
    purpose: "Check WiFi signal, channels, speed and connected devices, and find the cause of slow WiFi.",
    status: "Published",
    code: "WiFi",
    icon: "/apps/wifi-analyzer-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.wifianalyzer",
    playUrl: play("com.pauldigital.wifianalyzer"),
    metaTitle: "WiFi Analyzer: Channel & Speed for Android — Paul Digital",
    metaDescription: "WiFi Analyzer is a Paul Digital Android app that finds why your WiFi is slow, shows the best channel, tests your speed and lists connected devices.",
    overview: [
      "WiFi Analyzer shows the health of your WiFi on one screen. One tap checks your signal, your router and your internet line, then tells you in plain words which one is slowing you down and what to do about it.",
      "The channel graph names every nearby network, shows which ones overlap yours and suggests a channel for 2.4 GHz, 5 GHz and, if your phone supports it, 6 GHz. The speed test measures download, upload and ping, gives a lag grade from A to F, and can test only the part between your phone and the router.",
      "You can also see which devices are on your network, give them names, measure the signal room by room, and use tools such as ping, traceroute, DNS lookup and port check. The app is available in English and 18 other languages.",
      "The main features are free, with ads. Premium is a one-time payment that removes ads and adds scheduled speed tests, reports, a signal heatmap, widgets and more.",
      "Android needs the location permission to list nearby WiFi networks, and the app uses it only for that. Results are estimates, and the app cannot change your router's settings or block devices.",
    ],
    uses: [
      "Finding out whether slow internet is the fault of the WiFi or the internet line",
      "Choosing a less crowded channel for your router",
      "Finding weak spots and the best place for a router",
      "Checking which devices are connected to your network",
    ],
    related: [{ href: "/tools/", label: "All web tools" }],
  },
  "wav-to-mp3-converter": {
    slug: "wav-to-mp3-converter",
    name: "WAV to MP3 Converter Offline",
    description: "Convert WAV audio files to MP3 on Android.",
    purpose: "Convert WAV audio files to MP3 format.",
    status: "Published",
    code: "WAV",
    icon: "https://play-lh.googleusercontent.com/LVMuMJT9ImuUn_QTa3pQEeAyifdOOLBx72Zf-I788QfXN7rg7ErTzwFuQpDYRkSzCM8gQX3o1dMJEduvrJmW=w240-h480-rw",
    platform: "Android",
    packageName: "com.pauldigital.wavmp3converter",
    playUrl: play("com.pauldigital.wavmp3converter"),
    metaTitle: "WAV to MP3 Converter for Android — Paul Digital",
    metaDescription:
      "WAV to MP3 Converter is a Paul Digital Android app that converts large WAV recordings into smaller MP3 files that play everywhere.",
    overview: [
      "WAV to MP3 Converter turns WAV audio files on your Android phone into MP3. WAV recordings from voice recorders, music apps and audio interfaces are large; MP3 copies are a fraction of the size and play on practically every phone, car stereo, website and messaging app.",
    ],
    uses: [
      "Making voice recordings small enough to send by WhatsApp or email",
      "Converting music or podcast exports for playback on older devices",
      "Saving storage space on your phone",
    ],
    background: {
      heading: "WAV versus MP3",
      paragraphs: [
        "WAV usually stores uncompressed audio. At CD quality (44.1 kHz, 16-bit stereo) that is about 1,411 kilobits per second, or roughly 10 MB per minute. MP3 is a lossy format that removes sounds people are unlikely to hear: at 128 kbps a minute takes about 1 MB, and at 320 kbps about 2.4 MB.",
        "For speech, 64–128 kbps is usually plenty. For music, 192–320 kbps is hard to tell apart from the original on most headphones. Keep the original WAV if you may edit the audio later, because each lossy conversion discards a little detail.",
      ],
    },
    related: [{ href: "/guides/how-browser-based-file-tools-work/", label: "Guide: how on-device file tools protect your privacy" }],
  },
  "charging-test": {
    slug: "charging-test",
    name: "Charging Speed & Charger Test",
    description: "Measure charging speed in watts and mA, and compare chargers and cables.",
    purpose: "Measure charging speed and compare chargers, cables and power banks using the phone's battery readings.",
    status: "Published",
    code: "CHG",
    icon: "/apps/charging-test-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.chargingtest",
    playUrl: play("com.pauldigital.chargingtest"),
    metaTitle: "Charging Speed & Charger Test for Android — Paul Digital",
    metaDescription: "Charging Test is a Paul Digital Android app that measures charging speed in watts and mA, compares chargers and cables and records your charges.",
    overview: [
      "Charging Test shows how much power reaches your battery while the phone charges: watts, current, voltage, temperature and the time to 80% and to full.",
      "Run a test of 1, 3, 5 or 10 minutes on a charger, cable, power bank, wireless pad, USB port or car charger. The app first checks that the battery level and temperature allow a fair test, then gives a clear result that you can save, compare and share.",
      "If you turn it on, the app also records every charge in the background, with graphs for power, current, voltage and temperature, and estimates how much your battery really holds today.",
      "Tests, live readings, charge history and battery capacity are free, with ads. Premium is a one-time payment that removes ads and adds charging alerts and Home Screen widgets.",
      "The readings come from your phone's own battery hardware, so they are a little lower than what the charger puts out. The app cannot certify a cable or make charging faster, and some phones do not report every value.",
    ],
    uses: [
      "Finding out which of your cables charges slowest",
      "Checking whether a new charger is faster than the old one",
      "Watching battery temperature while charging",
      "Seeing how much capacity an older battery has left",
    ],
    related: [{ href: "/tools/", label: "All web tools" }],
  },
  "full-battery-charge-alarm": {
    slug: "full-battery-charge-alarm",
    name: "Battery Charge Alarm: Full Low",
    description: "An alarm at the charge level you choose, plus low battery, heat and anti theft alerts.",
    purpose: "Sound an alarm at a chosen battery level, and warn about low battery, heat or an unplugged charger.",
    status: "Published",
    code: "BAT",
    icon: "/apps/full-battery-alarm-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.fullbatteryalarm",
    playUrl: play("com.pauldigital.fullbatteryalarm"),
    metaTitle: "Battery Charge Alarm: Full Low for Android — Paul Digital",
    metaDescription: "Battery Charge Alarm is a Paul Digital Android app that rings at the charge level you choose and warns about low battery, heat and an unplugged charger.",
    overview: [
      "Battery Charge Alarm rings when your phone reaches the level you choose, from 50% to 100%, so you do not have to keep checking the screen. It works with the screen off and stops by itself when you unplug the charger.",
      "It can also warn you about a low battery or a battery that gets too hot. The anti theft alarm rings at full volume if someone pulls out your charger, until your PIN is entered. A weekly chart shows which charges stopped in time.",
      "The alarm and every setting are free, with ads. A one-time payment removes the ads. The app needs no account, and your charge history stays on your phone.",
      "The app cannot stop the charging itself. It tells you when to unplug, and alerts work only while monitoring is on.",
    ],
    uses: [
      "Unplugging your phone at 80%, 90% or a full charge",
      "Getting a warning before the phone switches off",
      "Charging in a cafe, office or station with the anti theft alarm on",
      "Freeing a shared charger for the next person",
    ],
    related: [{ href: "/tools/", label: "All web tools" }],
  },
  "sharenet-wifi-hotspot": {
    slug: "sharenet-wifi-hotspot",
    name: "ShareNet WiFi Hotspot Repeater",
    description: "Share your phone's WiFi or mobile data with other devices, and see how much each one uses.",
    purpose: "Create a WiFi network on your phone and share its WiFi or mobile data connection.",
    status: "Published",
    code: "NET",
    icon: "/apps/sharenet-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.sharenet.wifi.hotspot",
    playUrl: play("com.pauldigital.sharenet.wifi.hotspot"),
    metaTitle: "ShareNet WiFi Hotspot Repeater for Android — Paul Digital",
    metaDescription: "ShareNet is a Paul Digital Android app that shares your phone's WiFi or mobile data with other devices and shows how much data each one uses.",
    overview: [
      "ShareNet creates its own WiFi network on your phone so that laptops, tablets and other phones can use its internet connection. On most phones it keeps working while the phone itself stays on WiFi, so it can also act as a WiFi repeater. No root is needed.",
      "Other devices join with a QR code and then need a short proxy setting. A built-in setup page shows the steps for Android, iPhone, iPad, Windows, Mac and Linux. Browsers and many apps use the proxy, but some games, video calls and streaming apps ignore it and will not connect.",
      "You can see each connected device with its live speed and data use, approve or block devices, and stop sharing automatically at a time, data or battery limit. The app is available in 39 languages.",
      "ShareNet shares the connection you already have, so the rules of your mobile plan still apply. It is free, with ads, and a one-time purchase removes them.",
    ],
    uses: [
      "Getting a laptop online while travelling",
      "Passing WiFi on to a device that is too far from the router",
      "Sharing a connection with family or friends",
      "Seeing how much data each connected device uses",
    ],
    related: [{ href: "/tools/", label: "All web tools" }],
  },
  "phone-check-test": {
    slug: "phone-check-test",
    name: "Phone Check & Test: Used Phone",
    description: "Test a used phone's screen, cameras, sensors and more before you buy.",
    purpose: "Run guided hardware tests on a phone and save a report.",
    status: "Published",
    code: "CHK",
    icon: "/apps/phone-check-icon.png",
    platform: "Android",
    packageName: "com.pauldigital.usedphonechecker",
    playUrl: play("com.pauldigital.usedphonechecker"),
    metaTitle: "Phone Check & Test: Used Phone Checker — Paul Digital",
    metaDescription:
      "Phone Check & Test is a Paul Digital Android app with guided hardware tests for used phones, a score and a report you can share.",
    overview: [
      "Phone Check & Test guides you through testing a phone's hardware, such as the screen, cameras, microphone, sensors and connections, then gives a score and a report you can share.",
      "It works offline. Results stay on the phone unless you choose to share the report.",
    ],
    uses: [
      "Checking a second-hand phone before you pay for it",
      "Showing a buyer that the phone you are selling works",
      "Finding a faulty part after a drop or repair",
    ],
    related: [{ href: "/tools/", label: "All web tools" }],
  },
} satisfies Record<string, App>;

export type AppSlug = keyof typeof apps;

export const allApps: App[] = Object.values(apps);
export const publishedApps = allApps.filter((app) => app.status === "Published");
export const previewApps = allApps.filter((app) => app.status === "Preview");

export function getAppBySlug(slug: AppSlug): App {
  return apps[slug];
}

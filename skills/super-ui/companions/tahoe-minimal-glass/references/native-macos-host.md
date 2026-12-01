# Native macOS Liquid Glass Host Architecture (`AppKit` + `WKWebView`)

Reference implementation distilled from `Core/TSAppDelegate.mm`:

## 1. Transparent Window & Full-Size Content
```objc
NSWindowStyleMask mask = NSWindowStyleMaskTitled | NSWindowStyleMaskClosable |
                         NSWindowStyleMaskMiniaturizable | NSWindowStyleMaskResizable |
                         NSWindowStyleMaskFullSizeContentView;
NSWindow *win = [[NSWindow alloc] initWithContentRect:NSMakeRect(0, 0, 1180, 810)
                                            styleMask:mask
                                              backing:NSBackingStoreBuffered
                                                defer:NO];
win.opaque = NO;
win.backgroundColor = [NSColor clearColor];
win.titlebarAppearsTransparent = YES;
win.titleVisibility = NSWindowTitleHidden;
win.minSize = NSMakeSize(940, 640);
```

## 2. Behind-Window Vibrancy Layer + Transparent WKWebView
Place `NSVisualEffectView` beneath `WKWebView` with `drawsBackground = NO` and keep HTML/body background transparent (`--bg` overlay tints the glass cleanly).

```objc
NSVisualEffectView *vibrancy = [[NSVisualEffectView alloc] initWithFrame:root.bounds];
vibrancy.autoresizingMask = NSViewWidthSizable | NSViewHeightSizable;
vibrancy.blendingMode = NSVisualEffectBlendingModeBehindWindow;
vibrancy.state = NSVisualEffectStateFollowsWindowActiveState; // saves GPU when unfocused
vibrancy.material = lightMode
    ? ([glass isEqualToString:@"solid"] ? NSVisualEffectMaterialWindowBackground : NSVisualEffectMaterialUnderWindowBackground)
    : ([glass isEqualToString:@"solid"] ? NSVisualEffectMaterialUnderWindowBackground : NSVisualEffectMaterialHUDWindow);
[root addSubview:vibrancy];

WKWebView *webView = [[WKWebView alloc] initWithFrame:root.bounds configuration:config];
webView.autoresizingMask = NSViewWidthSizable | NSViewHeightSizable;
[webView setValue:@NO forKey:@"drawsBackground"];
[root addSubview:webView];
```

Sync macOS appearance on theme toggles:
```objc
NSAppearance *appearance = [NSAppearance appearanceNamed:(lightMode ? NSAppearanceNameAqua : NSAppearanceNameDarkAqua)];
[NSApp setAppearance:appearance];
win.appearance = appearance;
```

Observe system Reduce Transparency accessibility changes:
```objc
[[[NSWorkspace sharedWorkspace] notificationCenter]
    addObserver:self
       selector:@selector(accessibilityDisplayOptionsDidChange:)
           name:NSWorkspaceAccessibilityDisplayOptionsDidChangeNotification
         object:nil];
// Read via: [NSWorkspace sharedWorkspace].accessibilityDisplayShouldReduceTransparency
```

## 3. Minimal Logo-Only Menu Bar Item (`NSStatusItem`)
Keep only a crisp monochrome template glyph in the macOS Menu Bar (no dynamic numbers beside the icon), putting status info into `toolTip`:
```objc
statusItem.button.image = [self createTemplateSquircleLogo]; // [img setTemplate:YES]
statusItem.button.title = @"";
statusItem.button.toolTip = [NSString stringWithFormat:@"%@ — %@", appTitle, statusSummary];
```

## 4. Battery & Idle CPU Discipline
- Observe `NSWindowDidChangeOcclusionStateNotification` and check `(win.occlusionState & NSWindowOcclusionStateVisible) != 0` plus `popover.isShown` before running frequent UI ticks.
- Throttle occluded/hidden ticks (e.g., 15s normal, 30s in `[NSProcessInfo processInfo].isLowPowerModeEnabled`) and set `NSTimer.tolerance`.
- Guard `NSFileManager` tree scans with POSIX `fts_open` + TTL caching (e.g., 300s).
- Evaluate JS safely using JSON-serialized argument arrays (`\u2028`/`\u2029` escaped) rather than string interpolation.

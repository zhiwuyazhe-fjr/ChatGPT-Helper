(function(){"use strict";const dn="03f52d6c0f298abf",Z={PROMPTS:"chatgpt_prompts",SETTINGS:"chatgpt_settings",PROMPT_LIBRARY_VERSION:"chatgpt_prompts_version",DEFAULT_PANEL_STATE:"chatgpt_default_panel_state",PANEL_WIDTH:"chatgpt_panel_width",LANGUAGE:"chatgpt_language",CONVERSATIONS:"chatgpt_conversations",READING_PROGRESS:"chatgpt_reading_progress",ONBOARDING_DONE:"chatgpt_onboarding_done"},st=/\{\{\s*([^{}\n]+?)\s*\}\}/g;function kt(t){if(typeof t!="string"||!t)return[];const e=[];let r;for(st.lastIndex=0;(r=st.exec(t))!==null;){const n=r[1].trim();n&&!e.includes(n)&&e.push(n)}return e}function tr(t,e={}){return typeof t!="string"||!t?t||"":t.replace(st,(r,n)=>{const a=String(n||"").trim(),o=e[a];return o==null||o===""?r:String(o)})}const je={"zh-CN":{panelTitle:"ChatGPT Helper",tabPrompts:"\u63D0\u793A\u8BCD",tabOutline:"\u5927\u7EB2",tabConversations:"\u4F1A\u8BDD",tabExport:"\u5BFC\u51FA",tabSettings:"\u8BBE\u7F6E",searchPlaceholder:"\u641C\u7D22\u63D0\u793A\u8BCD...",addPrompt:"\u6DFB\u52A0\u65B0\u63D0\u793A\u8BCD",editPrompt:"\u7F16\u8F91\u63D0\u793A\u8BCD",noPrompts:"\u6682\u65E0\u63D0\u793A\u8BCD",promptEmptyHint:"\u6DFB\u52A0\u5E38\u7528\u5DE5\u4F5C\u6D41\uFF0C\u8BA9\u9AD8\u9891\u4EFB\u52A1\u4E00\u952E\u8FDB\u5165\u8F93\u5165\u6846\u3002",promptSearchEmptyHint:"\u6362\u4E2A\u5173\u952E\u8BCD\uFF0C\u6216\u65B0\u5EFA\u4E00\u4E2A\u66F4\u8D34\u8FD1\u5F53\u524D\u4EFB\u52A1\u7684\u63D0\u793A\u8BCD\u3002",optional:"\u53EF\u9009",defaultPromptResearchTitle:"\u8D44\u6599\u7CBE\u8BFB\u4E0E\u6D1E\u5BDF\u63D0\u70BC",defaultPromptResearchContent:`\u8BF7\u4F5C\u4E3A\u4E25\u8C28\u7684\u7814\u7A76\u52A9\u7406\uFF0C\u7CBE\u8BFB\u4EE5\u4E0B\u6750\u6599\uFF0C\u5E76\u6309\u8FD9\u4E2A\u7ED3\u6784\u8F93\u51FA\uFF1A
1. \u6838\u5FC3\u7ED3\u8BBA\uFF083-5\u6761\uFF09
2. \u5173\u952E\u8BC1\u636E\u4E0E\u6765\u6E90\u4F4D\u7F6E
3. \u9690\u542B\u5047\u8BBE\u6216\u4E89\u8BAE\u70B9
4. \u53EF\u6267\u884C\u5EFA\u8BAE
5. \u8FD8\u9700\u8981\u8865\u5145\u786E\u8BA4\u7684\u95EE\u9898

\u6750\u6599\uFF1A`,defaultPromptResearchCategory:"\u7814\u7A76",defaultPromptPlanningTitle:"\u4EFB\u52A1\u62C6\u89E3\u4E0E\u6267\u884C\u8BA1\u5212",defaultPromptPlanningContent:`\u8BF7\u628A\u4E0B\u9762\u76EE\u6807\u62C6\u89E3\u6210\u53EF\u6267\u884C\u8BA1\u5212\u3002\u5148\u786E\u8BA4\u76EE\u6807\u3001\u7EA6\u675F\u548C\u6210\u529F\u6807\u51C6\uFF0C\u518D\u8F93\u51FA\uFF1A
1. \u91CC\u7A0B\u7891
2. \u5177\u4F53\u4EFB\u52A1\u6E05\u5355
3. \u4F18\u5148\u7EA7\u4E0E\u4F9D\u8D56\u5173\u7CFB
4. \u4E3B\u8981\u98CE\u9669\u4E0E\u5E94\u5BF9\u65B9\u6848
5. \u4ECA\u5929\u5C31\u80FD\u5F00\u59CB\u7684\u4E0B\u4E00\u6B65

\u76EE\u6807\uFF1A`,defaultPromptPlanningCategory:"\u6548\u7387",defaultPromptWritingTitle:"\u5199\u4F5C\u6DA6\u8272\u4E0E\u7ED3\u6784\u4F18\u5316",defaultPromptWritingContent:`\u8BF7\u4F5C\u4E3A\u8D44\u6DF1\u7F16\u8F91\uFF0C\u4F18\u5316\u4E0B\u9762\u6587\u5B57\u3002\u8981\u6C42\uFF1A
1. \u4FDD\u7559\u539F\u610F\u548C\u4E8B\u5B9E
2. \u63D0\u5347\u7ED3\u6784\u3001\u903B\u8F91\u548C\u53EF\u8BFB\u6027
3. \u6807\u51FA\u5173\u952E\u4FEE\u6539\u7406\u7531
4. \u7ED9\u51FA\u4E00\u4E2A\u66F4\u7B80\u6D01\u7248\u672C\u548C\u4E00\u4E2A\u66F4\u6709\u8BF4\u670D\u529B\u7248\u672C

\u539F\u6587\uFF1A`,defaultPromptWritingCategory:"\u5199\u4F5C",defaultPromptDebugTitle:"Bug \u5B9A\u4F4D\u4E0E\u4FEE\u590D\u65B9\u6848",defaultPromptDebugContent:`\u8BF7\u4F5C\u4E3A\u9AD8\u7EA7\u5DE5\u7A0B\u5E08\u534F\u52A9\u5B9A\u4F4D\u95EE\u9898\u3002\u8BF7\u5148\u6839\u636E\u73B0\u8C61\u5217\u51FA\u6700\u53EF\u80FD\u7684\u539F\u56E0\uFF0C\u518D\u7ED9\u51FA\u9A8C\u8BC1\u6B65\u9AA4\u3001\u6700\u5C0F\u4FEE\u590D\u65B9\u6848\u3001\u6F5C\u5728\u526F\u4F5C\u7528\u548C\u5EFA\u8BAE\u8865\u5145\u7684\u6D4B\u8BD5\u3002

\u73B0\u8C61 / \u62A5\u9519 / \u76F8\u5173\u4EE3\u7801\uFF1A`,defaultPromptDebugCategory:"\u5F00\u53D1",defaultPromptDecisionTitle:"\u65B9\u6848\u5BF9\u6BD4\u4E0E\u51B3\u7B56\u5EFA\u8BAE",defaultPromptDecisionContent:`\u8BF7\u5E2E\u6211\u5BF9\u6BD4\u4E0B\u9762\u51E0\u4E2A\u65B9\u6848\uFF0C\u5E76\u7528\u51B3\u7B56\u8868\u8F93\u51FA\uFF1A\u76EE\u6807\u5339\u914D\u5EA6\u3001\u6210\u672C\u3001\u98CE\u9669\u3001\u53EF\u7EF4\u62A4\u6027\u3001\u957F\u671F\u5F71\u54CD\u3002\u6700\u540E\u7ED9\u51FA\u63A8\u8350\u65B9\u6848\u3001\u63A8\u8350\u7406\u7531\u548C\u4EC0\u4E48\u60C5\u51B5\u4E0B\u5E94\u8BE5\u6539\u9009\u5176\u4ED6\u65B9\u6848\u3002

\u80CC\u666F\u4E0E\u65B9\u6848\uFF1A`,defaultPromptDecisionCategory:"\u51B3\u7B56",allCategory:"\u5168\u90E8",refresh:"\u5237\u65B0",minimizeQuickButtons:"\u6536\u8D77\u5FEB\u6377\u6309\u94AE",expandQuickButtons:"\u5C55\u5F00\u5FEB\u6377\u6309\u94AE",expand:"\u5C55\u5F00\u4FA7\u680F",collapse:"\u6536\u8D77\u4FA7\u680F",edit:"\u7F16\u8F91",delete:"\u5220\u9664",save:"\u4FDD\u5B58",cancel:"\u53D6\u6D88",add:"\u6DFB\u52A0",title:"\u6807\u9898",category:"\u5206\u7C7B",content:"\u63D0\u793A\u8BCD\u5185\u5BB9",promptUpdated:"\u63D0\u793A\u8BCD\u5DF2\u66F4\u65B0",promptAdded:"\u63D0\u793A\u8BCD\u5DF2\u6DFB\u52A0",deleted:"\u5DF2\u5220\u9664",copied:"\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F",refreshed:"\u5DF2\u5237\u65B0",inserted:"\u5DF2\u63D2\u5165\u63D0\u793A\u8BCD",confirmDelete:"\u786E\u5B9A\u5220\u9664?",fillTitleContent:"\u8BF7\u586B\u5199\u6807\u9898\u548C\u5185\u5BB9",noConversations:"\u6682\u65E0\u4F1A\u8BDD",noSearchResults:"\u672A\u627E\u5230\u5339\u914D\u7ED3\u679C",inbox:"\u6536\u4EF6\u7BB1",untitledConversation:"\u672A\u547D\u540D\u5BF9\u8BDD",promptFolderName:"\u8BF7\u8F93\u5165\u6587\u4EF6\u5939\u540D\u79F0\uFF1A",moveToFolder:"\u79FB\u52A8\u5230\u6587\u4EF6\u5939",confirm:"\u786E\u5B9A",confirmDeleteConversation:'\u786E\u5B9A\u8981\u5220\u9664 "{title}" \u5417\uFF1F',confirmDeleteConversations:"\u786E\u5B9A\u8981\u5220\u9664 {count} \u4E2A\u4F1A\u8BDD\u5417\uFF1F",exportedConversations:"\u5DF2\u5BFC\u51FA {count} \u4E2A\u4F1A\u8BDD",openConversationFirst:"\u8BF7\u5148\u6253\u5F00\u4F1A\u8BDD: {title}",addTag:"\u6DFB\u52A0\u6807\u7B7E",tagPrompt:"\u8F93\u5165\u6807\u7B7E\u540D\u79F0\uFF08\u7559\u7A7A\u5220\u9664\u6807\u7B7E\uFF09\uFF1A",tagUpdated:"\u6807\u7B7E\u5DF2\u66F4\u65B0",exportInfoHeading:"\u5BFC\u51FA\u4FE1\u606F",conversationTitleLabel:"\u4F1A\u8BDD\u6807\u9898",exportTimeLabel:"\u5BFC\u51FA\u65F6\u95F4",sourceLabel:"\u6765\u6E90",linkLabel:"\u94FE\u63A5",userRole:"\u7528\u6237",historyLoading:"\u6B63\u5728\u52A0\u8F7D\u5386\u53F2...",scrollContainerMissing:"\u672A\u627E\u5230\u6EDA\u52A8\u5BB9\u5668",historyLoadComplete:"\u5386\u53F2\u52A0\u8F7D\u5B8C\u6210",pleaseWait:"\u8BF7\u7A0D\u5019...",stop:"\u505C\u6B62",formulaCopied:"\u516C\u5F0F\u5DF2\u590D\u5236",formulaSourceUnavailable:"\u672A\u627E\u5230\u516C\u5F0F\u6E90\u7801\uFF0C\u672A\u590D\u5236",copyFailed:"\u590D\u5236\u5931\u8D25",copyAsMarkdown:"\u590D\u5236\u4E3A Markdown",tableCopied:"\u8868\u683C\u5DF2\u590D\u5236",outlineNoContent:"\u6682\u65E0\u5927\u7EB2\u5185\u5BB9\uFF0C\u8BF7\u7B49\u5F85\u5BF9\u8BDD\u751F\u6210\u6216\u5237\u65B0\u9875\u9762",syncConversations:"\u540C\u6B65\u4F1A\u8BDD",newFolder:"\u65B0\u5EFA\u6587\u4EF6\u5939",deleteFolder:"\u5220\u9664\u6587\u4EF6\u5939",deleteFolderConfirm:`\u786E\u5B9A\u8981\u5220\u9664\u6587\u4EF6\u5939 "{name}" \u5417\uFF1F
\u6587\u4EF6\u5939\u5185\u7684\u4F1A\u8BDD\u5C06\u79FB\u52A8\u5230\u6536\u4EF6\u7BB1\u3002`,folderDeleted:"\u6587\u4EF6\u5939\u5DF2\u5220\u9664",batchMode:"\u6279\u91CF\u64CD\u4F5C",batchComplete:"\u5B8C\u6210",selected:"\u5DF2\u9009\u62E9",items:"\u9879",move:"\u79FB\u52A8",export:"\u5BFC\u51FA",pinned:"\u7F6E\u9876",unpinned:"\u53D6\u6D88\u7F6E\u9876",moved:"\u5DF2\u79FB\u52A8",exported:"\u5DF2\u5BFC\u51FA",synced:"\u5DF2\u540C\u6B65",conversationSyncing:"\u6B63\u5728\u540C\u6B65\u4F1A\u8BDD...",conversationSyncNoResults:"\u672A\u52A0\u8F7D\u5230\u5386\u53F2\u4F1A\u8BDD\uFF0C\u8BF7\u786E\u8BA4\u5DF2\u767B\u5F55 ChatGPT \u540E\u91CD\u8BD5",conversationSyncFailed:"\u4F1A\u8BDD\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",newSessions:"\u4E2A\u65B0\u4F1A\u8BDD",updatedSessions:"\u4E2A\u4F1A\u8BDD",exportFormat:`\u9009\u62E9\u5BFC\u51FA\u683C\u5F0F\uFF1A
1. Markdown
2. JSON
3. TXT`,exportSuccess:"\u5BFC\u51FA\u6210\u529F",exportFailed:"\u5BFC\u51FA\u5931\u8D25",noContent:"\u672A\u627E\u5230\u5BF9\u8BDD\u5185\u5BB9",openFirst:"\u8BF7\u5148\u6253\u5F00\u4F1A\u8BDD",settingsTitle:"\u8BBE\u7F6E",readingHistory:"\u9605\u8BFB\u5386\u53F2",settingsGroupGeneral:"\u901A\u7528",settingsGroupTabs:"\u6807\u7B7E\u9875",settingsGroupReadingNavigation:"\u9605\u8BFB\u4E0E\u5BFC\u822A",settingsGroupContentProcessing:"\u5185\u5BB9\u5904\u7406",settingsGroupBrowserTab:"\u6D4F\u89C8\u5668\u6807\u7B7E\u9875",settingsGroupQuickButtons:"\u5FEB\u6377\u6309\u94AE",settingsShowTab:"\u663E\u793A\u201C{name}\u201D",tabOrderUpdated:"\u6807\u7B7E\u9875\u987A\u5E8F\u5DF2\u66F4\u65B0",language:"\u754C\u9762\u8BED\u8A00",autoDetect:"\u81EA\u52A8\u68C0\u6D4B",chinese:"\u7B80\u4F53\u4E2D\u6587",english:"English",languageChanged:"\u8BED\u8A00\u5DF2\u66F4\u6539",themeToggle:"\u5207\u6362\u4E3B\u9898",newChatInTab:"\u65B0\u6807\u7B7E\u9875\u5F00\u542F\u5BF9\u8BDD",noAnchor:"\u6682\u65E0\u951A\u70B9",noAnchorAutoHint:"\u6682\u65E0\u951A\u70B9\uFF08\u70B9\u51FB\u9876\u90E8/\u5E95\u90E8\u6309\u94AE\u53EF\u81EA\u52A8\u751F\u6210\uFF09",setAnchor:"\u8BBE\u7F6E\u951A\u70B9",clearAnchor:"\u6E05\u9664\u951A\u70B9",returnAnchor:"\u8FD4\u56DE\u951A\u70B9",returnPreviousPosition:"\u8FD4\u56DE\u8DF3\u8F6C\u524D\u4F4D\u7F6E",anchorSet:"\u5DF2\u8BBE\u7F6E\u951A\u70B9",anchorSetFailed:"\u8BBE\u7F6E\u951A\u70B9\u5931\u8D25",anchorCleared:"\u5DF2\u6E05\u9664\u951A\u70B9",returnedAnchor:"\u5DF2\u8FD4\u56DE\u951A\u70B9",returnedPreviousPosition:"\u5DF2\u8FD4\u56DE\u8DF3\u8F6C\u524D\u4F4D\u7F6E",returnAnchorFailed:"\u8FD4\u56DE\u951A\u70B9\u5931\u8D25",scrolledTop:"\u5DF2\u6EDA\u52A8\u5230\u9876\u90E8",scrolledBottom:"\u5DF2\u6EDA\u52A8\u5230\u5E95\u90E8",exportModuleLoadFailed:"\u5BFC\u51FA\u6A21\u5757\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 ChatGPT Helper \u5BFC\u51FA\u811A\u672C\u662F\u5426\u6B63\u5E38\u8FD0\u884C\u3002",exportModuleMissing:"\u672A\u68C0\u6D4B\u5230 ChatGPT Helper \u5BFC\u51FA\u6A21\u5757\uFF0C\u8BF7\u786E\u4FDD\u6269\u5C55\u5DF2\u6B63\u786E\u52A0\u8F7D\u3002",operationFailed:"\u64CD\u4F5C\u5931\u8D25",openThemeSettings:"\u6253\u5F00\u4E3B\u9898\u8BBE\u7F6E",themeDialogTitle:"\u4E3B\u9898",themeAppearance:"\u5916\u89C2",themeAppearanceSystem:"\u8DDF\u968F\u7CFB\u7EDF",themeAppearanceLight:"\u6D45\u8272",themeAppearanceDark:"\u6DF1\u8272",themeColorPresets:"\u989C\u8272",themePresetOriginal:"\u539F\u59CB\u4E3B\u9898",themeWallpaper:"\u58C1\u7EB8",themeEnableWallpaper:"\u542F\u7528\u58C1\u7EB8",themeDropImage:"\u5C06\u56FE\u7247\u62D6\u653E\u5230\u8FD9\u91CC",themeFileTypes:"\u652F\u6301 PNG\u3001JPG\u3001WebP\uFF0C\u6700\u5927 5MB",themeSelectFile:"\u9009\u62E9\u6587\u4EF6",themeRemoveImage:"\u79FB\u9664\u80CC\u666F\u56FE",themeBlur:"\u6A21\u7CCA",themeMessageGlass:"\u6D88\u606F\u6BDB\u73BB\u7483\u6548\u679C",themeMessageGlassIntensity:"\u6D88\u606F\u6BDB\u73BB\u7483\u5F3A\u5EA6",themePanelGlassIntensity:"\u4FA7\u680F/\u53F3\u680F\u6BDB\u73BB\u7483\u5F3A\u5EA6",themeSidebarEnhance:"\u4FA7\u680F\u6587\u5B57\u589E\u5F3A",themeSidebarEnhanceIntensity:"\u589E\u5F3A\u5F3A\u5EA6",themeLivePreview:"\u5B9E\u65F6\u9884\u89C8",themeUploadSuccess:"\u80CC\u666F\u56FE\u7247\u5DF2\u66F4\u65B0",themeBackgroundRemoved:"\u80CC\u666F\u56FE\u7247\u5DF2\u79FB\u9664",themeNoBackground:"\u6682\u65E0\u80CC\u666F\u56FE\u7247",themeInvalidType:"\u4EC5\u652F\u6301 PNG/JPG/WebP \u683C\u5F0F",themeFileTooLarge:"\u56FE\u7247\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 5MB",themeImageLoadFailed:"\u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5",themeSwitchedLight:"\u5DF2\u5207\u6362\u5230\u6D45\u8272\u6A21\u5F0F",themeSwitchedDark:"\u5DF2\u5207\u6362\u5230\u6DF1\u8272\u6A21\u5F0F",themeSwitchFailed:"\u4E3B\u9898\u5207\u6362\u5931\u8D25",aboutButton:"\u5173\u4E8E",aboutTopEntryTitle:"\u5173\u4E8E",aboutDialogTitle:"\u5173\u4E8E ChatGPT Helper",aboutTagline:"\u8D34\u8FD1 ChatGPT \u7684\u8F7B\u91CF\u6548\u7387\u9762\u677F",aboutMotivationTitle:"\u5F00\u53D1\u52A8\u673A",aboutMotivationContent:"\u6E90\u4E8E\u65E5\u5E38\u4F7F\u7528\u4E2D\u7684\u5B9E\u9645\u9700\u6C42\uFF0C\u628A\u63D0\u793A\u8BCD\u3001\u5BFC\u822A\u548C\u6574\u7406\u5DE5\u5177\u653E\u5728\u4E00\u5904\uFF0C\u51CF\u5C11\u5207\u6362\uFF0C\u8BA9\u6CE8\u610F\u529B\u56DE\u5230\u5BF9\u8BDD\u3002",aboutFeedbackTitle:"\u53CD\u9988",aboutFeatureRequest:"\u529F\u80FD\u5EFA\u8BAE",aboutBugSupport:"\u63D0\u4EA4\u53CD\u9988",aboutOpenSourceTitle:"\u9879\u76EE\u4FE1\u606F",aboutSupportTitle:"\u5206\u4EAB\u9879\u76EE",aboutSupportContent:"\u5982\u679C ChatGPT Helper \u5BF9\u4F60\u7684\u5DE5\u4F5C\u6D41\u6709\u5E2E\u52A9\uFF0C\u53EF\u4EE5\u628A\u4ED3\u5E93\u5206\u4EAB\u7ED9\u9700\u8981\u7684\u4EBA\uFF0C\u6216\u5728 GitHub \u4E0A\u7559\u4E0B\u5EFA\u8BAE\u3002",aboutShare:"\u5206\u4EAB\u7ED9\u670B\u53CB",aboutAuthorTitle:"\u5173\u4E8E\u4F5C\u8005",aboutAuthorBio:`TJU | CS \u5728\u8BFB
AI \u5DE5\u5177\u63A2\u7D22\u8005
\u957F\u671F ChatGPT \u4F7F\u7528\u8005`,aboutRepoButton:"GitHub \u4ED3\u5E93",aboutRepoLabel:"\u9879\u76EE\u4ED3\u5E93",aboutAuthorGithub:"\u4F5C\u8005 GitHub",aboutClose:"\u5173\u95ED",aboutCopyRepoSuccess:"\u5206\u4EAB\u94FE\u63A5\u5DF2\u590D\u5236",aboutCopyRepoFailed:"\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236\u4ED3\u5E93\u94FE\u63A5",aboutVersionTitle:"\u7248\u672C\u4FE1\u606F",aboutVersionLabel:"\u7248\u672C",aboutAuthorLabel:"\u4F5C\u8005",aboutLicenseLabel:"\u8BB8\u53EF\u8BC1",aboutPoweredBy:"\u4E3A\u4E13\u6CE8\u7684 ChatGPT \u5DE5\u4F5C\u6D41\u6253\u9020",aboutIntroTitle:"\u9879\u76EE\u7B80\u4ECB",aboutIntro:"ChatGPT Helper \u901A\u8FC7\u53F3\u4FA7\u529F\u80FD\u9762\u677F\u4E3A ChatGPT \u63D0\u4F9B\u63D0\u793A\u8BCD\u7BA1\u7406\u3001\u5BF9\u8BDD\u5927\u7EB2\u3001\u4F1A\u8BDD\u6574\u7406\u3001\u5BFC\u51FA\u4E0E\u9605\u8BFB\u5B9A\u4F4D\u7B49\u589E\u5F3A\u80FD\u529B\uFF0C\u5C3D\u91CF\u4FDD\u6301\u539F\u9875\u9762\u7ED3\u6784\u4E0D\u88AB\u6253\u65AD\u3002",aboutFeaturesTitle:"\u6838\u5FC3\u80FD\u529B",aboutFeaturePrompts:"\u63D0\u793A\u8BCD\u7BA1\u7406\u4E0E\u5FEB\u901F\u63D2\u5165",aboutFeatureOutline:"\u81EA\u52A8\u751F\u6210\u5BF9\u8BDD\u5927\u7EB2\u4E0E\u5BFC\u822A",aboutFeatureConversations:"\u5386\u53F2\u4F1A\u8BDD\u6574\u7406\u4E0E\u6279\u91CF\u7BA1\u7406",aboutFeatureExport:"\u591A\u683C\u5F0F\u5BFC\u51FA\u4E0E\u9605\u8BFB\u5B9A\u4F4D\u589E\u5F3A",aboutSitesLabel:"\u7AD9\u70B9",aboutSupportSites:"\u652F\u6301 chatgpt.com\u3001chat.openai.com \u4E0E new.oaifree.com",aboutPrivacyTitle:"\u9690\u79C1\u4E0E\u6743\u9650",aboutPrivacy:"\u6240\u6709\u8BBE\u7F6E\u4E0E\u6570\u636E\u5904\u7406\u5747\u5728\u672C\u5730\u6D4F\u89C8\u5668\u5B8C\u6210\uFF1B\u6269\u5C55\u4F7F\u7528 storage \u4FDD\u5B58\u672C\u5730\u914D\u7F6E\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u5BF9\u8BDD\u5185\u5BB9\u3002",searchConversations:"\u641C\u7D22\u4F1A\u8BDD...",selectConversationsFirst:"\u8BF7\u5148\u9009\u62E9\u8981\u64CD\u4F5C\u7684\u4F1A\u8BDD",defaultPanelOpenLabel:"\u9ED8\u8BA4\u5C55\u5F00\u9762\u677F",enablePromptsLabel:"\u542F\u7528\u63D0\u793A\u8BCD",enableOutlineLabel:"\u542F\u7528\u5927\u7EB2",showUserMessagesLabel:"\u663E\u793A\u7528\u6237\u6D88\u606F",enableConversationsLabel:"\u542F\u7528\u4F1A\u8BDD\u7BA1\u7406",preventAutoScrollLabel:"\u9632\u6B62\u81EA\u52A8\u6EDA\u52A8",preventAutoScrollDesc:"\u9605\u8BFB\u524D\u6587\u65F6\uFF0C\u4E0D\u8BA9\u9875\u9762\u8DF3\u5230\u6700\u65B0\u56DE\u590D",enableReadingHistoryLabel:"\u542F\u7528\u9605\u8BFB\u5386\u53F2",enableReadingHistoryDesc:"\u8BB0\u4F4F\u6BCF\u4E2A\u4F1A\u8BDD\u4E0A\u6B21\u8BFB\u5230\u7684\u4F4D\u7F6E",autoRestoreLabel:"\u81EA\u52A8\u8DF3\u8F6C",autoRestoreDesc:"\u6253\u5F00\u4F1A\u8BDD\u65F6\u56DE\u5230\u4E0A\u6B21\u9605\u8BFB\u4F4D\u7F6E",outlineSyncScrollLabel:"\u5927\u7EB2\u8DDF\u968F\u9605\u8BFB\u4F4D\u7F6E",outlineSyncScrollDesc:"\u6EDA\u52A8\u6B63\u6587\u65F6\uFF0C\u9AD8\u4EAE\u5BF9\u5E94\u7684\u5927\u7EB2\u6761\u76EE",showUserMessagesDesc:"\u5728\u5927\u7EB2\u4E2D\u628A\u4F60\u7684\u63D0\u95EE\u4E5F\u4F5C\u4E3A\u8282\u70B9",tabVisibilityLabel:"Tab \u663E\u793A",tabAutoRenameLabel:"\u81EA\u52A8\u91CD\u547D\u540D\u6807\u7B7E\u9875",tabShowStatusLabel:"\u663E\u793A\u751F\u6210\u72B6\u6001",tabPlaySoundLabel:"\u64AD\u653E\u901A\u77E5\u58F0\u97F3",tabVolumeLabel:"\u901A\u77E5\u97F3\u91CF",tabPrivacyModeLabel:"\u9690\u79C1\u6A21\u5F0F",tabPrivacyTitleLabel:"\u9690\u79C1\u6A21\u5F0F\u6807\u9898",enableFormulaCopyLabel:"\u542F\u7528\u516C\u5F0F\u590D\u5236",enableTableCopyLabel:"\u542F\u7528\u8868\u683C\u590D\u5236",outlineEmpty:"\u6682\u65E0\u5927\u7EB2",outlineImages:"\u56FE\u7247\uFF08{n} \u5F20\uFF09",outlineTargetUnavailable:"\u6B64\u6761\u6D88\u606F\u5C1A\u672A\u8F7D\u5165\uFF0C\u6682\u65F6\u65E0\u6CD5\u5B9A\u4F4D",outlineSearchResult:"\u6761\u7ED3\u679C",outlineExpandAll:"\u5C55\u5F00\u5168\u90E8",outlineCollapseAll:"\u6298\u53E0\u5168\u90E8",outlineShowUserQueriesTooltip:"\u663E\u793A\u7528\u6237\u63D0\u95EE",outlineHideUserQueriesTooltip:"\u9690\u85CF\u7528\u6237\u63D0\u95EE",outlineLocateCurrent:"\u5B9A\u4F4D\u5F53\u524D\u4F4D\u7F6E",outlineSearch:"\u641C\u7D22\u5927\u7EB2...",outlineOnlyUserQueries:"\u53EA\u663E\u793A\u7528\u6237\u63D0\u95EE",outlineScrollBottom:"\u6EDA\u52A8\u5230\u5E95\u90E8",outlineScrollTop:"\u6EDA\u52A8\u5230\u9876\u90E8",clear:"\u6E05\u9664",buttonScrollTop:"\u9876\u90E8",buttonAnchor:"\u951A\u70B9",buttonTheme:"\u4E3B\u9898",buttonManualAnchor:"\u624B\u52A8\u951A\u70B9",buttonScrollBottom:"\u5E95\u90E8",buttonBack:"\u8FD4\u56DE",moveUp:"\u4E0A\u79FB",moveDown:"\u4E0B\u79FB",buttonOrderUpdated:"\u5DF2\u66F4\u65B0\u6309\u94AE\u987A\u5E8F",enabled:"\u5DF2\u542F\u7528",disabled:"\u5DF2\u7981\u7528",settingsGroupData:"\u5907\u4EFD\u4E0E\u6062\u590D",backupExportButton:"\u5BFC\u51FA\u5907\u4EFD",backupExportDesc:"\u5C06\u63D0\u793A\u8BCD\u3001\u8BBE\u7F6E\u3001\u4E3B\u9898\u4E0E\u58C1\u7EB8\u3001\u4F1A\u8BDD\u6574\u7406\u6570\u636E\u5BFC\u51FA\u4E3A JSON \u6587\u4EF6",backupImportButton:"\u5BFC\u5165\u5907\u4EFD",backupImportDesc:"\u4ECE\u5907\u4EFD\u6587\u4EF6\u6062\u590D\uFF0C\u5C06\u8986\u76D6\u5F53\u524D\u7684\u540C\u9879\u6570\u636E",backupImportConfirm:`\u5BFC\u5165\u5C06\u8986\u76D6\u5F53\u524D\u7684\u63D0\u793A\u8BCD\u3001\u8BBE\u7F6E\u3001\u4E3B\u9898\u4E0E\u4F1A\u8BDD\u6574\u7406\u6570\u636E\uFF0C\u4E14\u65E0\u6CD5\u64A4\u9500\u3002
\u786E\u5B9A\u7EE7\u7EED\u5417\uFF1F`,backupExportSuccess:"\u5907\u4EFD\u5DF2\u5BFC\u51FA",backupImportSuccess:"\u5907\u4EFD\u5DF2\u5BFC\u5165\uFF0C\u5373\u5C06\u5237\u65B0\u9875\u9762",backupInvalidFile:"\u4E0D\u662F\u6709\u6548\u7684 ChatGPT Helper \u5907\u4EFD\u6587\u4EF6",backupImportFailed:"\u5BFC\u5165\u5931\u8D25\uFF0C\u5907\u4EFD\u6587\u4EF6\u53EF\u80FD\u6709\u8BEF",backupIncludeHint:"\u5305\u542B {prompts} \u6761\u63D0\u793A\u8BCD\u3001{conversations} \u4E2A\u4F1A\u8BDD\u3001{assets} \u5F20\u58C1\u7EB8",backupReadingHint:"\u6B63\u5728\u8BFB\u53D6\u5907\u4EFD\u6570\u636E\u2026",onboardingTitle:"\u719F\u6089\u4F60\u7684\u4FA7\u680F",onboardingSubtitle:"\u8DDF\u7740\u754C\u9762\u8D70\u4E00\u904D\uFF0C\u627E\u5230\u5E38\u7528\u7684\u51E0\u4E2A\u5165\u53E3\u3002\u968F\u65F6\u53EF\u4EE5\u8DF3\u8FC7\u3002",onboardingDuration:"\u5FEB\u901F\u4E0A\u624B \xB7 \u7EA6 1 \u5206\u949F",onboardingGuide:"\u5FEB\u901F\u4E0A\u624B",onboardingStart:"\u5F00\u59CB\u4E86\u89E3",onboardingSkip:"\u8DF3\u8FC7",onboardingPrevious:"\u4E0A\u4E00\u6B65",onboardingNext:"\u4E0B\u4E00\u6B65",onboardingFinish:"\u5F00\u59CB\u4F7F\u7528",tour_prompts_label:"\u63D0\u793A\u8BCD",tour_prompts_title:"\u5E38\u7528\u63D0\u793A\u8BCD\uFF0C\u5C31\u5728\u624B\u8FB9",tour_prompts_body:"\u70B9\u4E00\u6761\u63D0\u793A\u8BCD\u63D2\u5165\u8F93\u5165\u6846\u3002\u8F93\u5165 //\uFF0C\u4E5F\u80FD\u968F\u65F6\u6253\u5F00\u83DC\u5355\u3002",tour_outline_label:"\u5927\u7EB2",tour_outline_title:"\u957F\u5BF9\u8BDD\uFF0C\u76F4\u63A5\u8DF3\u5230\u91CD\u70B9",tour_outline_body:"\u70B9\u51FB\u6761\u76EE\u8DF3\u5230\u5BF9\u5E94\u5185\u5BB9\uFF0C\u518D\u7528\u201C\u8FD4\u56DE\u201D\u56DE\u5230\u539F\u6765\u7684\u9605\u8BFB\u4F4D\u7F6E\u3002",tour_outline_empty:"\u6709\u4E86\u5BF9\u8BDD\u5185\u5BB9\uFF0C\u8FD9\u91CC\u5C31\u4F1A\u751F\u6210\u5927\u7EB2\u3002\u6253\u5F00\u4E00\u6761\u5386\u53F2\u5BF9\u8BDD\u8BD5\u8BD5\u3002",tour_organize_label:"\u6574\u7406\u4E0E\u5BFC\u51FA",tour_organize_title:"\u627E\u5230\u65E7\u5BF9\u8BDD\uFF0C\u4FDD\u5B58\u597D\u5185\u5BB9",tour_organize_body:"\u5728\u4F1A\u8BDD\u9875\u641C\u7D22\u3001\u7F6E\u9876\u548C\u5206\u7EC4\uFF1B\u5728\u5BFC\u51FA\u9875\u4FDD\u5B58\u5F53\u524D\u5BF9\u8BDD\u3002",tour_panel_label:"\u4FA7\u680F",tour_panel_title:"\u9700\u8981\u65F6\u5C55\u5F00\uFF0C\u4E13\u6CE8\u65F6\u6536\u8D77",tour_panel_body:"\u62D6\u52A8\u5DE6\u8FB9\u7F18\u8C03\u6574\u5BBD\u5EA6\uFF0C\u7EE7\u7EED\u5411\u53F3\u62D6\u53EF\u6536\u8D77\u3002\u4E5F\u53EF\u4EE5\u7528\u5FEB\u6377\u952E\u5207\u6362\u3002",tour_appearance_label:"\u5916\u89C2",tour_appearance_title:"\u4E3B\u9898\u4E0E\u58C1\u7EB8",tour_appearance_body:"\u5207\u6362\u660E\u6697\u3001\u9009\u4E00\u5F20\u58C1\u7EB8\uFF0C\u518D\u8C03\u6574\u6BDB\u73BB\u7483\u5F3A\u5EA6\u3002\u4EE5\u540E\u53EF\u4EE5\u5728\u8BBE\u7F6E\u91CC\u91CD\u65B0\u67E5\u770B\u5F15\u5BFC\u3002",tour_focus_composer:"\u5B9A\u4F4D\u8F93\u5165\u6846",tour_open_conversations:"\u67E5\u770B\u4F1A\u8BDD",tour_open_export:"\u6253\u5F00\u5BFC\u51FA",tour_collapse_panel:"\u8BD5\u8BD5\u6536\u8D77",tour_expand_panel:"\u5C55\u5F00\u4FA7\u680F",tour_open_theme:"\u6253\u5F00\u4E3B\u9898\u8BBE\u7F6E",tour_target_missing:"\u5F53\u524D\u533A\u57DF\u672A\u5C55\u5F00\u6216\u5DF2\u9690\u85CF\u3002\u53EF\u4EE5\u7EE7\u7EED\u4E0B\u4E00\u6B65\u3002",replayOnboarding:"\u91CD\u770B\u65B0\u624B\u5F15\u5BFC",promptSortLabel:"\u6392\u5E8F",promptSortManual:"\u624B\u52A8",promptSortRecent:"\u6700\u8FD1\u4F7F\u7528",promptSortFrequent:"\u6700\u5E38\u7528",promptVariablesTitle:"\u586B\u5199\u53D8\u91CF",promptVariablesDesc:"\u8BE5\u63D0\u793A\u8BCD\u5305\u542B\u4EE5\u4E0B\u53D8\u91CF\uFF0C\u586B\u5199\u540E\u63D2\u5165\uFF1A",promptInsert:"\u63D2\u5165",promptQuickMenuEnabledLabel:"\u8F93\u5165\u6846 / \u5FEB\u901F\u5524\u8D77",promptQuickMenuEnabledDesc:"\u5728 ChatGPT \u8F93\u5165\u6846\u8F93\u5165 // \u5524\u8D77\u63D0\u793A\u8BCD\u5FEB\u901F\u9009\u62E9\u83DC\u5355\uFF08\u5355\u4E2A / \u7531 ChatGPT \u539F\u751F\u547D\u4EE4\u83DC\u5355\u4F7F\u7528\uFF09",quickMenuEmpty:"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u793A\u8BCD",quickMenuHint:"\u2191\u2193 \u9009\u62E9\u3000Enter \u63D2\u5165\u3000Esc \u5173\u95ED",shortcutHintLabel:"\u9762\u677F\u5FEB\u6377\u952E",shortcutHintDesc:"Alt+Shift+H \u663E\u793A/\u9690\u85CF\u9762\u677F\uFF0C\u53EF\u5728 chrome://extensions/shortcuts \u4FEE\u6539",selectMessageTitle:"\u9009\u62E9\u6B64\u6D88\u606F",selectedMessagesCount:"\u5DF2\u9009 {count} \u6761",exportSelectedImage:"\u56FE\u7247",exportSelectedMarkdown:"Markdown",exportSelectedJson:"JSON",exportSelectedTxt:"TXT",copySelectedMessages:"\u590D\u5236",clearSelection:"\u6E05\u9664",selectedExported:"\u5DF2\u5BFC\u51FA\u6240\u9009\u6D88\u606F",selectedExportEmpty:"\u8BF7\u5148\u9009\u62E9\u8981\u5BFC\u51FA\u7684\u6D88\u606F",selectedCopied:"\u5DF2\u590D\u5236\u6240\u9009\u6D88\u606F",selectedNoContent:"\u6240\u9009\u6D88\u606F\u6CA1\u6709\u53EF\u5BFC\u51FA\u7684\u6587\u672C\u5185\u5BB9",exportEngineLoading:"\u6B63\u5728\u52A0\u8F7D\u5BFC\u51FA\u5F15\u64CE\u2026",exportEngineInjectFailed:"\u5BFC\u51FA\u5F15\u64CE\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u540E\u91CD\u8BD5",exportProtocolMismatch:"\u5BFC\u51FA\u6A21\u5757\u4E0E\u5F53\u524D\u9875\u9762\u7684\u63A5\u53E3\u7248\u672C\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6269\u5C55\u5E76\u5237\u65B0\u9875\u9762\u3002",reloadPage:"\u5237\u65B0\u9875\u9762"},en:{panelTitle:"ChatGPT Helper",tabPrompts:"Prompts",tabOutline:"Outline",tabConversations:"Conversations",tabExport:"Export",tabSettings:"Settings",searchPlaceholder:"Search prompts...",addPrompt:"Add New Prompt",editPrompt:"Edit Prompt",noPrompts:"No prompts",promptEmptyHint:"Add reusable workflows so frequent tasks are one click away.",promptSearchEmptyHint:"Try another keyword, or create a prompt for this task.",optional:"optional",defaultPromptResearchTitle:"Deep Reading and Insight Extraction",defaultPromptResearchContent:`Act as a rigorous research assistant. Read the material carefully and respond with:
1. Core takeaways (3-5 bullets)
2. Key evidence and where it appears
3. Hidden assumptions or disputed points
4. Actionable recommendations
5. Questions that still need confirmation

Material:`,defaultPromptResearchCategory:"Research",defaultPromptPlanningTitle:"Task Breakdown and Execution Plan",defaultPromptPlanningContent:`Break the goal below into an executable plan. First clarify the objective, constraints, and success criteria, then provide:
1. Milestones
2. Concrete tasks
3. Priorities and dependencies
4. Key risks and mitigations
5. The next step I can start today

Goal:`,defaultPromptPlanningCategory:"Productivity",defaultPromptWritingTitle:"Writing Polish and Structure",defaultPromptWritingContent:`Act as a senior editor and improve the text below. Requirements:
1. Preserve the original meaning and facts
2. Improve structure, logic, and readability
3. Explain the most important changes
4. Provide one concise version and one more persuasive version

Draft:`,defaultPromptWritingCategory:"Writing",defaultPromptDebugTitle:"Bug Diagnosis and Fix Plan",defaultPromptDebugContent:`Act as a senior engineer and help diagnose this issue. Start with the most likely causes, then provide validation steps, a minimal fix, possible side effects, and tests that should be added.

Symptoms / error / relevant code:`,defaultPromptDebugCategory:"Development",defaultPromptDecisionTitle:"Option Comparison and Decision",defaultPromptDecisionContent:`Compare the options below and output a decision table covering goal fit, cost, risk, maintainability, and long-term impact. End with the recommended option, why it wins, and when another option would be better.

Context and options:`,defaultPromptDecisionCategory:"Decision",allCategory:"All",refresh:"Refresh",minimizeQuickButtons:"Minimize shortcuts",expandQuickButtons:"Expand shortcuts",expand:"Expand sidebar",collapse:"Collapse sidebar",edit:"Edit",delete:"Delete",save:"Save",cancel:"Cancel",add:"Add",title:"Title",category:"Category",content:"Prompt Content",promptUpdated:"Prompt updated",promptAdded:"Prompt added",deleted:"Deleted",copied:"Copied to clipboard",refreshed:"Refreshed",inserted:"Prompt inserted",confirmDelete:"Delete this prompt?",fillTitleContent:"Please fill in title and content",noConversations:"No conversations",noSearchResults:"No matching results",inbox:"Inbox",untitledConversation:"Untitled conversation",promptFolderName:"Enter folder name:",moveToFolder:"Move to Folder",confirm:"Confirm",confirmDeleteConversation:'Delete "{title}"?',confirmDeleteConversations:"Delete {count} conversations?",exportedConversations:"Exported {count} conversations",openConversationFirst:"Open the conversation first: {title}",addTag:"Add Tag",tagPrompt:"Enter a tag name. Leave blank to remove tags:",tagUpdated:"Tag updated",exportInfoHeading:"Export Info",conversationTitleLabel:"Conversation Title",exportTimeLabel:"Export Time",sourceLabel:"Source",linkLabel:"Link",userRole:"User",historyLoading:"Loading history...",scrollContainerMissing:"Scroll container not found",historyLoadComplete:"History loaded",pleaseWait:"Please wait...",stop:"Stop",formulaCopied:"Formula copied",formulaSourceUnavailable:"Formula source unavailable; nothing was copied",copyFailed:"Copy failed",copyAsMarkdown:"Copy as Markdown",tableCopied:"Table copied",outlineNoContent:"No outline yet. Wait for the conversation to generate or refresh the page.",syncConversations:"Sync Conversations",newFolder:"New Folder",deleteFolder:"Delete folder",deleteFolderConfirm:`Delete folder "{name}"?
Conversations in this folder will be moved to Inbox.`,folderDeleted:"Folder deleted",batchMode:"Batch Mode",batchComplete:"Complete",selected:"Selected",items:"items",move:"Move",export:"Export",pinned:"Pinned",unpinned:"Unpinned",moved:"Moved",exported:"Exported",synced:"Synced",conversationSyncing:"Syncing conversations...",conversationSyncNoResults:"No history conversations loaded. Make sure you are signed in to ChatGPT, then try again.",conversationSyncFailed:"Conversation sync failed. Please try again later.",newSessions:"new sessions",updatedSessions:"sessions",exportFormat:`Select export format:
1. Markdown
2. JSON
3. TXT`,exportSuccess:"Export successful",exportFailed:"Export failed",noContent:"No conversation content found",openFirst:"Please open the conversation first",settingsTitle:"Settings",readingHistory:"Reading History",settingsGroupGeneral:"General",settingsGroupTabs:"Tabs",settingsGroupReadingNavigation:"Reading & Navigation",settingsGroupContentProcessing:"Content Processing",settingsGroupBrowserTab:"Browser Tab",settingsGroupQuickButtons:"Quick Buttons",settingsShowTab:'Show "{name}"',tabOrderUpdated:"Tab order updated",language:"Interface Language",autoDetect:"Auto Detect",chinese:"\u7B80\u4F53\u4E2D\u6587",english:"English",themeToggle:"Switch Theme",newChatInTab:"Open Chat in New Tab",noAnchor:"No anchor",noAnchorAutoHint:"No anchor yet. Click Top or Bottom to create one automatically.",setAnchor:"Set Anchor",clearAnchor:"Clear Anchor",returnAnchor:"Return to Anchor",returnPreviousPosition:"Return to Previous Position",anchorSet:"Anchor set",anchorSetFailed:"Failed to set anchor",anchorCleared:"Anchor cleared",returnedAnchor:"Returned to anchor",returnedPreviousPosition:"Returned to previous position",returnAnchorFailed:"Failed to return to anchor",scrolledTop:"Scrolled to top",scrolledBottom:"Scrolled to bottom",exportModuleLoadFailed:"Export module failed to load. Check whether the ChatGPT Helper export script is running.",exportModuleMissing:"ChatGPT Helper export module was not detected. Make sure the extension loaded correctly.",operationFailed:"Operation failed",openThemeSettings:"Open Theme Settings",themeDialogTitle:"Theme",themeAppearance:"Appearance",themeAppearanceSystem:"System",themeAppearanceLight:"Light",themeAppearanceDark:"Dark",themeColorPresets:"Colors",themePresetOriginal:"Original",themeWallpaper:"Wallpaper",themeEnableWallpaper:"Enable Wallpaper",themeDropImage:"Drop image here",themeFileTypes:"PNG/JPG/WebP up to 5MB",themeSelectFile:"Select File",themeRemoveImage:"Remove Background",themeBlur:"Blur",themeMessageGlass:"Message Glass Effect",themeMessageGlassIntensity:"Message Glass Intensity",themePanelGlassIntensity:"Side Panel Glass Intensity",themeSidebarEnhance:"Sidebar Text Enhance",themeSidebarEnhanceIntensity:"Enhance Intensity",themeLivePreview:"Live Preview",themeUploadSuccess:"Background image updated",themeBackgroundRemoved:"Background image removed",themeNoBackground:"No background image",themeInvalidType:"Only PNG/JPG/WebP is supported",themeFileTooLarge:"Image size must be 5MB or less",themeImageLoadFailed:"Image loading failed, please try again",themeSwitchedLight:"Switched to light mode",themeSwitchedDark:"Switched to dark mode",themeSwitchFailed:"Theme switch failed",aboutButton:"About",aboutTopEntryTitle:"About",aboutDialogTitle:"About ChatGPT Helper",aboutTagline:"A focused productivity layer designed for heavy ChatGPT users",aboutMotivationTitle:"Motivation",aboutMotivationContent:"Built for everyday use, ChatGPT Helper brings prompts, navigation, and organization together so you can spend less time switching and more time on the conversation.",aboutFeedbackTitle:"Feedback",aboutFeatureRequest:"Feature Request",aboutBugSupport:"Submit Feedback",aboutOpenSourceTitle:"Project Info",aboutSupportTitle:"Share the Project",aboutSupportContent:"If ChatGPT Helper fits your workflow, share the repository with someone who may need it, or leave feedback on GitHub.",aboutShare:"Share with Friends",aboutAuthorTitle:"About the Author",aboutAuthorBio:`TJU | Computer Science student
AI tool builder
Long-time ChatGPT user`,aboutRepoButton:"GitHub Repository",aboutRepoLabel:"Repository",aboutAuthorGithub:"Author GitHub",aboutClose:"Close",aboutCopyRepoSuccess:"Share link copied",aboutCopyRepoFailed:"Copy failed, please copy the repository link manually",aboutVersionTitle:"Version Info",aboutVersionLabel:"Version",aboutAuthorLabel:"Author",aboutLicenseLabel:"License",aboutPoweredBy:"Built for focused ChatGPT workflows",aboutIntroTitle:"Overview",aboutIntro:"ChatGPT Helper adds a focused side panel for prompt management, outlines, conversation organization, exports, and reading-position utilities while keeping the native ChatGPT flow familiar.",aboutFeaturesTitle:"Core Features",aboutFeaturePrompts:"Prompt management and quick insertion",aboutFeatureOutline:"Automatic outline generation and navigation",aboutFeatureConversations:"Conversation organization and batch actions",aboutFeatureExport:"Multi-format export and reading-position tools",aboutSitesLabel:"Sites",aboutSupportSites:"Works on chatgpt.com, chat.openai.com, and new.oaifree.com",aboutPrivacyTitle:"Privacy & Permissions",aboutPrivacy:"All settings and data processing stay in your browser. The extension uses storage for local preferences and does not upload conversation content.",searchConversations:"Search conversations...",selectConversationsFirst:"Please select conversations first",defaultPanelOpenLabel:"Open Panel by Default",enablePromptsLabel:"Prompts",enableOutlineLabel:"Outline",showUserMessagesLabel:"Show User Messages",enableConversationsLabel:"Conversation Manager",preventAutoScrollLabel:"Prevent Auto Scroll",preventAutoScrollDesc:"Stop the page from jumping to the newest reply while you read earlier content",enableReadingHistoryLabel:"Reading History",enableReadingHistoryDesc:"Remember the last reading position in each conversation",autoRestoreLabel:"Auto Restore Position",autoRestoreDesc:"Open conversations at the last remembered reading position",outlineSyncScrollLabel:"Outline Follows Reading Position",outlineSyncScrollDesc:"Highlight the matching outline item while you scroll the conversation",showUserMessagesDesc:"Include your questions as outline nodes",tabVisibilityLabel:"Tab Visibility",tabAutoRenameLabel:"Auto Rename Tab",tabShowStatusLabel:"Show Generation Status",tabPlaySoundLabel:"Play Notification Sound",tabVolumeLabel:"Notification Volume",tabPrivacyModeLabel:"Privacy Mode",tabPrivacyTitleLabel:"Privacy Mode Title",enableFormulaCopyLabel:"Formula Copy",enableTableCopyLabel:"Table Copy",languageChanged:"Language changed",outlineEmpty:"No outline",outlineImages:"Images ({n})",outlineTargetUnavailable:"This message has not loaded yet.",outlineSearchResult:"results",outlineExpandAll:"Expand All",outlineCollapseAll:"Collapse All",outlineShowUserQueriesTooltip:"Show user queries",outlineHideUserQueriesTooltip:"Hide user queries",outlineLocateCurrent:"Locate Current Position",outlineSearch:"Search outline...",outlineOnlyUserQueries:"Only show user queries",outlineScrollBottom:"Scroll to bottom",outlineScrollTop:"Scroll to top",clear:"Clear",buttonScrollTop:"Top",buttonAnchor:"Anchor",buttonTheme:"Theme",buttonManualAnchor:"Manual Anchor",buttonScrollBottom:"Bottom",buttonBack:"Back",moveUp:"Move Up",moveDown:"Move Down",buttonOrderUpdated:"Button order updated",enabled:"Enabled",disabled:"Disabled",settingsGroupData:"Backup & Restore",backupExportButton:"Export Backup",backupExportDesc:"Export prompts, settings, theme, wallpapers and conversation groups to a JSON file",backupImportButton:"Import Backup",backupImportDesc:"Restore from a backup file; matching local data will be replaced",backupImportConfirm:`Importing will replace your current prompts, settings, theme and conversation groups. This cannot be undone.
Continue?`,backupExportSuccess:"Backup exported",backupImportSuccess:"Backup imported. Reloading\u2026",backupInvalidFile:"Not a valid ChatGPT Helper backup file",backupImportFailed:"Import failed. The backup file may be corrupted",backupIncludeHint:"{prompts} prompts, {conversations} conversations, {assets} wallpapers",backupReadingHint:"Reading backup data\u2026",onboardingTitle:"Meet your sidebar",onboardingSubtitle:"Find the tools you will use most, right where they live. You can skip at any time.",onboardingDuration:"Quick tour \xB7 About a minute",onboardingGuide:"Quick tour",onboardingStart:"Take the tour",onboardingSkip:"Skip",onboardingPrevious:"Back",onboardingNext:"Next",onboardingFinish:"Get started",tour_prompts_label:"Prompts",tour_prompts_title:"Keep useful prompts close",tour_prompts_body:"Choose a prompt to insert it into the composer. Type // to open the quick menu.",tour_outline_label:"Outline",tour_outline_title:"Jump to the part you need",tour_outline_body:"Select an entry to jump to its content. Use Return to get back to your reading position.",tour_outline_empty:"The outline appears when a conversation has content. Try opening a previous chat.",tour_organize_label:"Organize & export",tour_organize_title:"Find old chats. Keep the useful parts.",tour_organize_body:"Search, pin and group chats in Conversations. Save the current chat from Export.",tour_panel_label:"Sidebar",tour_panel_title:"More room when you need it",tour_panel_body:"Drag the left edge to resize. Keep dragging right to collapse, or use the shortcut.",tour_appearance_label:"Appearance",tour_appearance_title:"Themes and wallpaper",tour_appearance_body:"Choose light or dark, add a wallpaper and adjust the glass effect. Replay this tour from Settings.",tour_focus_composer:"Focus composer",tour_open_conversations:"View conversations",tour_open_export:"Open export",tour_collapse_panel:"Try collapsing",tour_expand_panel:"Expand sidebar",tour_open_theme:"Open theme settings",tour_target_missing:"This area is collapsed or hidden. You can continue to the next step.",replayOnboarding:"Replay Onboarding",promptSortLabel:"Sort",promptSortManual:"Manual",promptSortRecent:"Recent",promptSortFrequent:"Frequent",promptVariablesTitle:"Fill in Variables",promptVariablesDesc:"This prompt contains variables. Fill them in before inserting:",promptInsert:"Insert",promptQuickMenuEnabledLabel:"Slash Quick Menu",promptQuickMenuEnabledDesc:"Typing // in the ChatGPT input opens a quick prompt picker (single / belongs to ChatGPT native commands)",quickMenuEmpty:"No matching prompts",quickMenuHint:"\u2191\u2193 navigate \xB7 Enter insert \xB7 Esc close",shortcutHintLabel:"Panel Shortcut",shortcutHintDesc:"Alt+Shift+H toggles the panel. Change it at chrome://extensions/shortcuts",selectMessageTitle:"Select this message",selectedMessagesCount:"{count} selected",exportSelectedImage:"Image",exportSelectedMarkdown:"Markdown",exportSelectedJson:"JSON",exportSelectedTxt:"TXT",copySelectedMessages:"Copy",clearSelection:"Clear",selectedExported:"Selected messages exported",selectedExportEmpty:"Select messages first",selectedCopied:"Selected messages copied",selectedNoContent:"The selected messages have no text content to export",exportEngineLoading:"Loading export engine\u2026",exportEngineInjectFailed:"Failed to load the export engine. Refresh the page and try again",exportProtocolMismatch:"The export module is incompatible with this page. Reload the extension and refresh the page.",reloadPage:"Refresh page"}};function Ve(){const t=window.GM_getValue(Z.LANGUAGE,"auto");return t!=="auto"&&Object.prototype.hasOwnProperty.call(je,t)?t:(navigator.language||navigator.userLanguage||"en").startsWith("zh")?"zh-CN":"en"}let lt=Ve();function re(t){return je[lt]?.[t]||je.en?.[t]||t}const Ct={prompts:{id:"prompts",label:"\u63D0\u793A\u8BCD",iconName:"edit"},outline:{id:"outline",label:"\u5927\u7EB2",iconName:"list"},conversations:{id:"conversations",label:"\u4F1A\u8BDD",iconName:"message"},export:{id:"export",label:"\u5BFC\u51FA",iconName:"export"},settings:{id:"settings",label:"\u8BBE\u7F6E",iconName:"settings"}},Fe={scrollTop:{iconName:"arrowUp",labelKey:"buttonScrollTop",canToggle:!1,isPanelOnly:!1},panel:{icon:"",iconType:"helper-logo",labelKey:null,label:"ChatGPT Helper",canToggle:!1,isPanelOnly:!0},anchor:{iconName:"anchor",labelKey:"buttonAnchor",canToggle:!0,isPanelOnly:!0},theme:{iconName:"sun",labelKey:"buttonTheme",canToggle:!0,isPanelOnly:!0},manualAnchor:{iconName:"pin",labelKey:"buttonManualAnchor",canToggle:!0,isPanelOnly:!1,isGroup:!0},scrollBottom:{iconName:"arrowDown",labelKey:"buttonScrollBottom",canToggle:!1,isPanelOnly:!1}},ht=[{id:"scrollTop",enabled:!0},{id:"panel",enabled:!0},{id:"anchor",enabled:!0},{id:"theme",enabled:!0},{id:"manualAnchor",enabled:!0},{id:"scrollBottom",enabled:!0}],St=[{key:"original",labelKey:"themePresetOriginal",primary:"#64748b",secondary:"#94a3b8",accent:"#475569",light:"#f8fafc",isOriginal:!0},{key:"blue",primary:"#4285f4",secondary:"#60a5fa",accent:"#2563eb",light:"#eaf2ff"},{key:"gray",primary:"#52525b",secondary:"#71717a",accent:"#3f3f46",light:"#f3f4f6"},{key:"red",primary:"#dc2626",secondary:"#f87171",accent:"#b91c1c",light:"#ffecec"},{key:"pink",primary:"#db2777",secondary:"#f472b6",accent:"#be185d",light:"#ffe6f3"},{key:"purple",primary:"#9333ea",secondary:"#c084fc",accent:"#7e22ce",light:"#f2e9ff"},{key:"cyan",primary:"#0891b2",secondary:"#22d3ee",accent:"#0e7490",light:"#e2fbff"},{key:"teal",primary:"#0d9488",secondary:"#2dd4bf",accent:"#0f766e",light:"#e2fdf8"},{key:"green",primary:"#16a34a",secondary:"#4ade80",accent:"#15803d",light:"#e8ffe8"},{key:"yellow",primary:"#ca8a04",secondary:"#facc15",accent:"#a16207",light:"#fff8d8"},{key:"orange",primary:"#ea580c",secondary:"#fb923c",accent:"#c2410c",light:"#fff0e4"}],ct=St.reduce((t,e)=>(t[e.key]=e,t),{}),gn=["--gh-theme-primary","--gh-theme-secondary","--gh-theme-accent","--gh-theme-accent-dark","--gh-theme-light","--gh-primary","--gh-primary-hover","--gh-tag-active-bg","--gh-gradient","--gh-header-bg","--gh-theme-surface-light-base","--gh-theme-surface-light-accent","--gh-theme-surface-dark-base","--gh-theme-surface-dark-accent","--gh-page-sidebar-bg-light","--gh-page-chat-bg-light","--gh-page-composer-bg-light","--gh-page-sidebar-bg-dark","--gh-page-chat-bg-dark","--gh-page-composer-bg-dark","--gh-page-accent-soft","--gh-page-accent-soft-dark","--gh-page-accent-strong","--gh-page-link","--gh-page-selection"],rr="chatgpt_helper_theme",nr=1,Qe="assets",ar=5*1024*1024,or=["image/png","image/jpeg","image/webp"],un="",ir="https://github.com/zhiwuyazhe-fjr/ChatGPT-Helper/issues/new",sr="https://github.com/zhiwuyazhe-fjr/ChatGPT-Helper",lr="https://github.com/zhiwuyazhe-fjr",hr="ChatGPT Helper",We="2.8.1",cr="zhiwuyazhe_fjr",pr="MIT",mn=["data-gh-theme-host-sidebar-shell","data-gh-theme-host-sidebar","data-gh-theme-host-main","data-gh-theme-host-chat-list","data-gh-theme-host-composer","data-gh-theme-host-composer-surface"],pe={appearanceMode:"system",presetKey:"original",backgroundImageEnabled:!1,backgroundBlurPx:5,messageGlassEnabled:!1,messageGlassIntensity:60,panelGlassIntensity:45,sidebarTextEnhanceEnabled:!0,sidebarTextEnhanceIntensity:20,backgroundAssetId:null,updatedAt:""},pt={panelWidth:320,defaultPanelState:!0,prompts:{enabled:!0},promptSortMode:"manual",promptQuickMenuEnabled:!0,outline:{enabled:!0,showUserQueries:!0,autoUpdate:!0,syncScroll:!0,updateInterval:2,maxLevel:6},conversations:{enabled:!0},tabOrder:["prompts","outline","conversations","export"],collapsedButtonsOrder:ht,themeMode:null,themeConfig:{...pe},anchorEnabled:!0,themeEnabled:!0,manualAnchorEnabled:!0,preventAutoScroll:!1,readingHistory:{persistence:!0,autoRestore:!1},formulaCopy:{enabled:!0},tableCopy:{enabled:!0},tabSettings:{enabled:!0,showStatus:!0,notificationSound:!1,notificationVolume:.5,titleFormat:"{status}{title}",privacyMode:!1,privacyTitle:"ChatGPT"}};function Ye(){return[{id:"default_3",title:re("defaultPromptResearchTitle"),content:re("defaultPromptResearchContent"),category:re("defaultPromptResearchCategory")},{id:"default_4",title:re("defaultPromptPlanningTitle"),content:re("defaultPromptPlanningContent"),category:re("defaultPromptPlanningCategory")},{id:"default_5",title:re("defaultPromptWritingTitle"),content:re("defaultPromptWritingContent"),category:re("defaultPromptWritingCategory")},{id:"default_6",title:re("defaultPromptDebugTitle"),content:re("defaultPromptDebugContent"),category:re("defaultPromptDebugCategory")},{id:"default_7",title:re("defaultPromptDecisionTitle"),content:re("defaultPromptDecisionContent"),category:re("defaultPromptDecisionCategory")}]}const bn=Ye(),Ke=220,dt=640,fn=new Set(["id","name","type","value","title","placeholder","checked","disabled","readOnly","min","max","step","alt","draggable","download","accept","htmlFor","tabIndex","spellcheck","indeterminate","selected","maxLength","rows","cols","wrap","target","rel","dir","lang","inputMode"]);function xn(t,e){if(typeof e!="string"||!e)return!0;const r=e.trim().toLowerCase();return!(r.startsWith("javascript:")||r.startsWith("vbscript:")||r.startsWith("data:text/html")||(t==="src"||t==="srcset")&&r.startsWith("data:")&&!r.startsWith("data:image/"))}function d(t,e={},r=""){const n=document.createElement(t);return typeof e=="string"&&(r=e,e={}),Object.entries(e).forEach(([a,o])=>{a==="className"?n.className=o:a==="style"&&typeof o=="object"?Object.assign(n.style,o):a==="style"&&typeof o=="string"?/url\(/i.test(o)||(n.style.cssText=o):a.startsWith("data-")||a.startsWith("aria-")||a==="role"?n.setAttribute(a,o):/^on/i.test(a)||a==="innerHTML"||a==="outerHTML"||a==="srcdoc"||a==="formAction"?console.warn("[ChatGPT Helper] createElement \u62D2\u7EDD\u5371\u9669\u5C5E\u6027:",a):a==="href"||a==="src"?xn(a,o)?n.setAttribute(a,o):console.warn("[ChatGPT Helper] createElement \u62D2\u7EDD\u4E0D\u5B89\u5168 URL \u5C5E\u6027:",a):fn.has(a)?n[a]=o:n.setAttribute(a,o)}),r&&(n.textContent=r),n}function Oe(){return typeof browser<"u"&&browser.runtime?browser.runtime:typeof chrome<"u"&&chrome.runtime?chrome.runtime:null}function dr(t){const e=Oe();try{return e&&typeof e.getURL=="function"?e.getURL(t):t}catch{return t}}function gr(){const t=Oe(),e={name:hr,version:We,author:cr,license:pr};try{const r=t&&typeof t.getManifest=="function"?t.getManifest():null;return r?{...e,...r}:e}catch{return e}}function Xe(t){if(!t)return!1;try{return window.open(t,"_blank","noopener,noreferrer"),!0}catch{try{return window.open(t,"_blank"),!0}catch{return!1}}}const vn=new Set(["chatgpt.com","chat.openai.com","new.oaifree.com"]);function gt(t){if(typeof t!="string")return null;const e=t.trim();if(!e)return null;try{const r=new URL(e,window.location.origin);return r.protocol!=="https:"&&r.protocol!=="http:"||!vn.has(r.hostname.toLowerCase())?null:r.href}catch{return null}}async function ut(t){if(!t)return!1;try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}try{const e=d("textarea",{value:t});e.setAttribute("readonly","readonly"),e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",e.style.left="-9999px",e.style.top="0",document.body.appendChild(e),e.focus(),e.select(),e.setSelectionRange(0,e.value.length);const r=document.execCommand("copy");return e.remove(),!!r}catch{return!1}}function yn(){const t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("viewBox","0 0 48 48"),t.setAttribute("fill","none"),t.setAttribute("aria-hidden","true"),t.style.width="100%",t.style.height="100%",t.style.display="block";const e=document.createElementNS("http://www.w3.org/2000/svg","circle");e.setAttribute("cx","24"),e.setAttribute("cy","24"),e.setAttribute("r","21"),e.setAttribute("fill","#ffffff"),e.setAttribute("stroke","#111827"),e.setAttribute("stroke-width","3"),t.appendChild(e);const r=document.createElementNS("http://www.w3.org/2000/svg","path");r.setAttribute("d","M18.5 15.5 24 12l5.5 3.5v6.3L35 25.1v6.2L24 38l-11-6.7v-6.2l5.5-3.3v-6.3Z M18.5 21.8 24 25l5.5-3.2 M18.5 28.2 24 31.5l5.5-3.3"),r.setAttribute("stroke","#111827"),r.setAttribute("stroke-width","3"),r.setAttribute("stroke-linecap","round"),r.setAttribute("stroke-linejoin","round"),t.appendChild(r);const n=document.createElementNS("http://www.w3.org/2000/svg","path");n.setAttribute("d","M35.5 8v12"),n.setAttribute("stroke","#facc15"),n.setAttribute("stroke-width","4.5"),n.setAttribute("stroke-linecap","round"),t.appendChild(n);const a=document.createElementNS("http://www.w3.org/2000/svg","path");return a.setAttribute("d","M29.5 14h12"),a.setAttribute("stroke","#facc15"),a.setAttribute("stroke-width","4.5"),a.setAttribute("stroke-linecap","round"),t.appendChild(a),t}function qe(t={}){const{size:e=18,className:r="",alt:n="ChatGPT Helper",title:a=""}=t,o=d("span",{className:r,title:a,role:"img","aria-label":n});o.style.width=`${e}px`,o.style.height=`${e}px`,o.style.display="inline-flex",o.style.alignItems="center",o.style.justifyContent="center",o.style.flexShrink="0",o.style.lineHeight="0",o.style.position="relative",o.style.overflow="hidden";const i=yn();i.classList.add("chatgpt-helper-logo-fallback-svg");const s=d("img",{className:"chatgpt-helper-logo-svg",alt:"",draggable:!1,"aria-hidden":"true"});return s.addEventListener("load",()=>{s.dataset.loaded="true"}),s.addEventListener("error",()=>{s.style.display="none",i.dataset.active="true"}),s.src=dr("icons/logo.svg"),o.appendChild(i),o.appendChild(s),o}const Tt={inbox:[["path",{d:"M4 13 6.5 5h11L20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"}],["path",{d:"M4 13h5l1.5 2h3L15 13h5"}]],edit:[["path",{d:"M12 20h9"}],["path",{d:"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"}]],list:[["path",{d:"M8 6h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 18h13"}],["path",{d:"M3 6h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 18h.01"}]],message:[["path",{d:"M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"}]],info:[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]],user:[["path",{d:"M19 21a7 7 0 0 0-14 0"}],["circle",{cx:"12",cy:"8",r:"4"}]],shield:[["path",{d:"M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3Z"}],["path",{d:"m9 12 2 2 4-4"}]],github:[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5a10.5 10.5 0 0 0-6 0C8 2 7 2 7 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 6 9c0 3.5 3 5.5 6 5.5a4.8 4.8 0 0 0-1 3.5v4"}],["path",{d:"M9 18c-4.5 2-5-2-7-2"}]],external:[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]],share:[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["path",{d:"m8.6 13.5 6.8 4"}],["path",{d:"m15.4 6.5-6.8 4"}]],export:[["path",{d:"M12 3v12"}],["path",{d:"m7 8 5-5 5 5"}],["path",{d:"M5 21h14"}],["path",{d:"M19 15v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-4"}]],image:[["rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}],["circle",{cx:"8.5",cy:"10.5",r:"1.5"}],["path",{d:"m21 15-5-5L5 21"}]],settings:[["path",{d:"M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5Z"}],["path",{d:"M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6V20a2 2 0 1 1-4 0v-.08a1.7 1.7 0 0 0-1-.6 1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1H4a2 2 0 1 1 0-4h.08a1.7 1.7 0 0 0 .6-1 1.7 1.7 0 0 0-.34-1.88l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6V4a2 2 0 1 1 4 0v.08a1.7 1.7 0 0 0 1 .6 1.7 1.7 0 0 0 1.88-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.12.36.32.7.6 1H20a2 2 0 1 1 0 4h-.08a1.7 1.7 0 0 0-.52 1Z"}]],arrowUp:[["path",{d:"m18 15-6-6-6 6"}],["path",{d:"M12 9v12"}],["path",{d:"M5 3h14"}]],arrowDown:[["path",{d:"m6 9 6 6 6-6"}],["path",{d:"M12 15V3"}],["path",{d:"M5 21h14"}]],anchor:[["circle",{cx:"12",cy:"5",r:"3"}],["path",{d:"M12 8v13"}],["path",{d:"M5 12H2a10 10 0 0 0 20 0h-3"}],["path",{d:"m19 12-2 2"}],["path",{d:"m5 12 2 2"}]],sun:[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]],moon:[["path",{d:"M20.98 15.57A9 9 0 1 1 8.43 3.02 7 7 0 0 0 20.98 15.57Z"}]],plus:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],minus:[["path",{d:"M5 12h14"}]],search:[["circle",{cx:"11",cy:"11",r:"7"}],["path",{d:"m21 21-4.3-4.3"}]],refresh:[["path",{d:"M21 12a9 9 0 0 1-15.2 6.5"}],["path",{d:"M3 12A9 9 0 0 1 18.2 5.5"}],["path",{d:"M18 2v4h-4"}],["path",{d:"M6 22v-4h4"}]],collapse:[["path",{d:"m15 18-6-6 6-6"}]],expand:[["path",{d:"m9 18 6-6-6-6"}]],panelCollapse:[["rect",{x:"3",y:"4.5",width:"18",height:"15",rx:"2.5"}],["path",{d:"M14.5 4.5v15"}],["path",{d:"m8.5 9.5 2.5 2.5-2.5 2.5"}]],panelExpand:[["rect",{x:"3",y:"4.5",width:"18",height:"15",rx:"2.5"}],["path",{d:"M14.5 4.5v15"}],["path",{d:"m11 9.5-2.5 2.5 2.5 2.5"}]],pin:[["path",{d:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"}],["circle",{cx:"12",cy:"10",r:"3"}]],back:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10a6 6 0 0 1 0 12h-2"}]],close:[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],check:[["path",{d:"m20 6-11 11-5-5"}]],checkSquare:[["rect",{x:"3",y:"3",width:"18",height:"18",rx:"3"}],["path",{d:"m8 12 2.5 2.5L16 9"}]],tag:[["path",{d:"M12.6 2H4a2 2 0 0 0-2 2v8.6a2 2 0 0 0 .59 1.41l7.4 7.4a2 2 0 0 0 2.82 0l8.6-8.6a2 2 0 0 0 0-2.82l-7.4-7.4A2 2 0 0 0 12.6 2Z"}],["path",{d:"M7 7h.01"}]],folder:[["path",{d:"M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"}]],folderPlus:[["path",{d:"M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"}],["path",{d:"M12 10v6m-3-3h6"}]],trash:[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}],["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}]]};function j(t,e={}){const r=document.createElementNS("http://www.w3.org/2000/svg","svg"),n=e.size||16;return r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("fill","none"),r.setAttribute("stroke","currentColor"),r.setAttribute("stroke-width",e.strokeWidth||"2"),r.setAttribute("stroke-linecap","round"),r.setAttribute("stroke-linejoin","round"),r.setAttribute("aria-hidden","true"),r.classList.add("chatgpt-helper-svg-icon"),e.className&&e.className.split(/\s+/).filter(Boolean).forEach(o=>r.classList.add(o)),r.style.width=`${n}px`,r.style.height=`${n}px`,r.style.flexShrink="0",(Tt[t]||Tt.list).forEach(([o,i])=>{const s=document.createElementNS("http://www.w3.org/2000/svg",o);Object.entries(i).forEach(([l,h])=>s.setAttribute(l,h)),r.appendChild(s)}),r}function ke(t,e,r={}){t&&t.replaceChildren(j(e,r))}function At(t,e={}){return t&&t.iconType==="helper-logo"?qe({size:e.size||18,className:e.className||"chatgpt-helper-icon-logo",title:e.title||t.label||"ChatGPT Helper"}):j(t&&t.iconName?t.iconName:"list",e)}function ce(t){for(;t.firstChild;)t.firstChild.remove()}function K(t,e,r){const n=Number(t);return Number.isFinite(n)?Math.min(r,Math.max(e,n)):e}function ur(t,e="#4285f4"){if(typeof t!="string")return e;const r=t.trim();return/^#[\da-fA-F]{6}$/.test(r)?r:/^#[\da-fA-F]{3}$/.test(r)?`#${r[1]}${r[1]}${r[2]}${r[2]}${r[3]}${r[3]}`:e}function mt(t,e="#4285f4"){const r=ur(t,e).slice(1);return{r:parseInt(r.slice(0,2),16),g:parseInt(r.slice(2,4),16),b:parseInt(r.slice(4,6),16)}}function B(t,e,r=.5){const n=typeof t=="string"?mt(t):t,a=typeof e=="string"?mt(e):e,o=K(r,0,1);return{r:Math.round(n.r+(a.r-n.r)*o),g:Math.round(n.g+(a.g-n.g)*o),b:Math.round(n.b+(a.b-n.b)*o)}}function z(t,e=1){const r=typeof t=="string"?mt(t):t;return`rgba(${r.r}, ${r.g}, ${r.b}, ${K(e,0,1).toFixed(3)})`}function ie(t,e){return`linear-gradient(${t}, ${e.join(", ")})`}function mr(){return window.crypto&&typeof window.crypto.randomUUID=="function"?window.crypto.randomUUID():`theme-bg-${Date.now()}-${Math.random().toString(36).slice(2,10)}`}function Ce(t){return ct[t]||ct[pe.presetKey]}function Je(t,e,r={}){const n=e&&typeof e=="object"?e:Ce(pe.presetKey),a=!!r.isDark,o=!!r.canRenderBackground,i=o?wn(n,r):{},s=n.primary||"#64748b",l=n.secondary||"#94a3b8",h=n.accent||s,p=n.light||"#f8fafc",c=o?"rgba(32, 33, 35, 0.74)":"#202123",u=o?"rgba(23, 23, 23, 0.66)":"#171717",g=o?`color-mix(in srgb, #ffffff, ${p} 68%)`:"#f9f9f9",k=o?`color-mix(in srgb, #f4f5f2, ${s} 12%)`:"#f9f9f9",b=a?c:g,T=a?u:k,y=a?"rgba(236, 236, 241, 0.96)":"rgba(18, 23, 20, 0.94)",M=a?"rgba(197, 197, 210, 0.74)":"rgba(85, 97, 89, 0.78)",x=a?o?"rgba(255, 255, 255, 0.15)":"rgba(255, 255, 255, 0.12)":o?`color-mix(in srgb, ${s}, rgba(12,18,16,0.14) 44%)`:"rgba(0, 0, 0, 0.10)",I=a?"0 1px 0 rgba(255, 255, 255, 0.035)":o?"0 1px 0 rgba(255, 255, 255, 0.72), 0 8px 22px rgba(18, 23, 20, 0.07)":"0 1px 0 rgba(0, 0, 0, 0.025)",q=a?o?"0 8px 20px rgba(0, 0, 0, 0.20)":"0 0 0 0 rgba(0, 0, 0, 0)":o?`0 12px 30px color-mix(in srgb, rgba(18,23,20,0.12), ${s} 18%)`:"0 0 0 0 rgba(0, 0, 0, 0)";return{...t,"--gh-theme-primary":s,"--gh-theme-secondary":l,"--gh-theme-accent":h,"--gh-theme-accent-dark":h,"--gh-theme-light":p,"--gh-primary":s,"--gh-primary-hover":h,"--gh-tag-active-bg":s,"--gh-gradient":`linear-gradient(135deg, ${s} 0%, ${l} 100%)`,"--gh-header-bg":`linear-gradient(135deg, ${s} 0%, ${l} 100%)`,"--gh-text":t["--gh-text"]||y,"--gh-text-secondary":t["--gh-text-secondary"]||M,"--gh-panel-surface":`linear-gradient(180deg, ${b} 0%, ${T} 100%)`,"--gh-panel-subtle":a?o?"rgba(255, 255, 255, 0.045)":"color-mix(in srgb, #202123, #ffffff 2%)":o?`color-mix(in srgb, ${b}, ${s} 4%)`:"#f3f3f3","--gh-panel-card":t["--gh-panel-card-bg"]||(a?o?"rgba(255, 255, 255, 0.060)":"color-mix(in srgb, #202123, #ffffff 5%)":o?`color-mix(in srgb, ${b}, #ffffff 52%)`:"#ffffff"),"--gh-panel-card-hover":a?o?"rgba(255, 255, 255, 0.090)":"color-mix(in srgb, #202123, #ffffff 9%)":o?`color-mix(in srgb, ${b}, ${s} 9%)`:"#ececec","--gh-panel-line":x,"--gh-panel-muted-line":`color-mix(in srgb, ${x}, transparent 42%)`,"--gh-panel-elevated-shadow":q,"--gh-panel-card-shadow":I,"--gh-header-quiet-bg":a?"var(--gh-panel-surface)":o?`linear-gradient(180deg, color-mix(in srgb, ${b}, ${s} 8%) 0%, ${b} 100%)`:"var(--gh-panel-surface)","--gh-focus-ring":`color-mix(in srgb, ${s}, transparent ${a?56:68}%)`,"--gh-control-bg":a?o?"rgba(255, 255, 255, 0.055)":"color-mix(in srgb, #202123, #ffffff 5%)":o?`color-mix(in srgb, ${b}, #ffffff 48%)`:"#ffffff","--gh-control-bg-hover":a?o?"rgba(255, 255, 255, 0.090)":"color-mix(in srgb, #202123, #ffffff 9%)":o?`color-mix(in srgb, ${b}, ${s} 8%)`:"#ececec","--gh-control-border":`color-mix(in srgb, ${x}, transparent 8%)`,"--gh-control-radius":"8px","--gh-card-radius":"8px","--gh-danger":"#ef4444","--gh-success":"#10b981","--gh-warning":"#f59e0b","--gh-folder-bg-default":`color-mix(in srgb, ${s}, transparent ${a?78:86}%)`,"--gh-folder-bg-expanded":`color-mix(in srgb, ${s}, transparent ${a?68:78}%)`,"--gh-border-active":s,"--gh-checkbox-bg":h,...i}}function wn(t,e){const r=K(e.panelIntensity,0,100)/100,n=K(e.messageIntensity,0,100)/100,a=t.isOriginal?0:.045,o=B("#ffffff",t.primary,a),i=B("#202123",t.primary,a),s=e.isDark?i:o,l=.12+r*.62,h=z(s,l),p=z(s,.06+r*.14),c=z(s,.12+r*.18);return{"--gh-right-overlay":h,"--gh-page-sidebar-bg-light":z(o,l),"--gh-page-sidebar-bg-dark":z(i,l),"--gh-panel-surface":"transparent","--gh-header-quiet-bg":"transparent","--gh-panel-subtle":z(s,.04+r*.06),"--gh-panel-card-bg":p,"--gh-panel-card":p,"--gh-panel-card-hover":c,"--gh-control-bg":c,"--gh-input-bg":c,"--gh-control-bg-hover":z(s,.18+r*.18),"--gh-panel-card-shadow":"none","--gh-panel-elevated-shadow":"none","--gh-sidebar-button-bg":c,"--gh-msg-user-bg":z(s,.1+n*.48),"--gh-msg-assistant-bg":z(s,.06+n*.5),"--gh-page-composer-bg-light":z(o,.55+r*.3),"--gh-page-composer-bg-dark":z(i,.55+r*.3)}}function Et(t,e={}){const r=t&&typeof t=="object"?t:Ce(pe.presetKey),n=!!e.isDark,a=!!(r&&r.isOriginal),o=!!e.canRenderBackground,i=K(e.panelIntensity,0,100)/100,s=K(e.messageIntensity,0,100)/100,l=i,h=`${o?Math.round(i*40):0}px`,p=`${o?Math.round(s*32):0}px`,c=`${o?Math.round(l*24):0}px`;if(a)return Je(n?{"--gh-bg":o?"rgba(32, 33, 35, 0.180)":"#202123","--gh-bg-secondary":o?"rgba(23, 23, 23, 0.140)":"#171717","--gh-text":"#ececf1","--gh-text-secondary":"rgba(236, 236, 241, 0.72)","--gh-border":o?"rgba(255, 255, 255, 0.150)":"rgba(255, 255, 255, 0.120)","--gh-hover":o?"rgba(255, 255, 255, 0.080)":"#2a2b2d","--gh-shadow":o?"0 8px 20px rgba(0, 0, 0, 0.180)":"0 0 0 0 rgba(0, 0, 0, 0)","--gh-input-bg":o?"rgba(255, 255, 255, 0.060)":"#2a2b2d","--gh-input-border":o?"rgba(255, 255, 255, 0.150)":"rgba(255, 255, 255, 0.120)","--gh-active-bg":o?"rgba(255, 255, 255, 0.100)":"#343541","--gh-right-overlay":o?"linear-gradient(180deg, rgba(32, 33, 35, 0.700) 0%, rgba(23, 23, 23, 0.600) 100%)":"linear-gradient(180deg, #202123 0%, #171717 100%)","--gh-panel-card-bg":o?"rgba(255, 255, 255, 0.060)":"#2a2b2d","--gh-panel-card-border":o?"rgba(255, 255, 255, 0.150)":"rgba(255, 255, 255, 0.120)","--gh-sidebar-button-bg":o?"rgba(255, 255, 255, 0.060)":"#2a2b2d","--gh-msg-user-bg":o?"linear-gradient(135deg, rgba(32, 33, 35, 0.220) 0%, rgba(52, 53, 65, 0.120) 100%)":"rgba(52, 53, 65, 0.940)","--gh-msg-assistant-bg":o?"linear-gradient(135deg, rgba(32, 33, 35, 0.160) 0%, rgba(23, 23, 23, 0.090) 100%)":"transparent","--gh-msg-border":o?"rgba(255, 255, 255, 0.150)":"rgba(255, 255, 255, 0.120)","--gh-msg-shadow":o?"0 8px 20px rgba(0, 0, 0, 0.120)":"none","--gh-msg-blur":p,"--gh-panel-blur":h,"--gh-composer-blur":c,"--gh-composer-shadow":o?"0 8px 20px rgba(0, 0, 0, 0.120)":"none","--gh-page-sidebar-bg-light":"color-mix(in srgb, #ffffff, transparent 84%)","--gh-page-chat-bg-light":"transparent","--gh-page-composer-bg-light":"color-mix(in srgb, #ffffff, transparent 78%)","--gh-page-sidebar-bg-dark":o?"linear-gradient(180deg, rgba(32, 33, 35, 0.120) 0%, rgba(23, 23, 23, 0.070) 100%)":"transparent","--gh-page-chat-bg-dark":"transparent","--gh-page-composer-bg-dark":o?"linear-gradient(135deg, rgba(32, 33, 35, 0.800) 0%, rgba(23, 23, 23, 0.720) 100%)":"transparent","--gh-page-accent-soft":"rgba(59, 130, 246, 0.100)","--gh-page-accent-soft-dark":o?"rgba(255, 255, 255, 0.100)":"rgba(255, 255, 255, 0.080)","--gh-page-accent-strong":"#2563eb","--gh-page-link":"#2563eb","--gh-page-selection":"rgba(59, 130, 246, 0.180)"}:{"--gh-bg":"#f9f9f9","--gh-bg-secondary":"#f3f3f3","--gh-text":"#0d0d0d","--gh-text-secondary":"rgba(13, 13, 13, 0.64)","--gh-border":"rgba(0, 0, 0, 0.10)","--gh-hover":"#ececec","--gh-shadow":o?"0 8px 20px rgba(0, 0, 0, 0.080)":"0 0 0 0 rgba(0,0,0,0)","--gh-input-bg":o?"linear-gradient(135deg, rgba(255, 255, 255, 0.860) 0%, rgba(248, 250, 252, 0.760) 100%)":"#ffffff","--gh-input-border":o?"rgba(226, 232, 240, 0.860)":"rgba(0, 0, 0, 0.10)","--gh-active-bg":"#ececec","--gh-right-overlay":o?"linear-gradient(180deg, rgba(255, 255, 255, 0.560) 0%, rgba(248, 250, 252, 0.420) 100%)":"#f9f9f9","--gh-panel-card-bg":o?"rgba(255, 255, 255, 0.540)":"#ffffff","--gh-panel-card-border":o?"rgba(255, 255, 255, 0.460)":"rgba(0, 0, 0, 0.10)","--gh-sidebar-button-bg":o?"rgba(255, 255, 255, 0.420)":"#ececec","--gh-msg-user-bg":o?"linear-gradient(135deg, rgba(255, 255, 255, 0.340) 0%, rgba(248, 250, 252, 0.240) 100%)":"rgba(255, 255, 255, 0.920)","--gh-msg-assistant-bg":o?"linear-gradient(135deg, rgba(255, 255, 255, 0.280) 0%, rgba(248, 250, 252, 0.180) 100%)":"transparent","--gh-msg-border":o?"rgba(255, 255, 255, 0.420)":"rgba(209, 213, 219, 0.580)","--gh-msg-shadow":o?"0 14px 32px rgba(15, 23, 42, 0.100)":"none","--gh-msg-blur":p,"--gh-panel-blur":h,"--gh-composer-blur":c,"--gh-composer-shadow":o?"0 10px 24px rgba(15, 23, 42, 0.100)":"none","--gh-page-sidebar-bg-light":o?"linear-gradient(180deg, rgba(255, 255, 255, 0.360) 0%, rgba(248, 250, 252, 0.220) 100%)":"#f9f9f9","--gh-page-chat-bg-light":"transparent","--gh-page-composer-bg-light":o?"linear-gradient(135deg, rgba(255, 255, 255, 0.900) 0%, rgba(248, 250, 252, 0.800) 100%)":"transparent","--gh-page-sidebar-bg-dark":"linear-gradient(180deg, rgba(2, 6, 23, 0.260) 0%, rgba(2, 6, 23, 0.160) 100%)","--gh-page-chat-bg-dark":"transparent","--gh-page-composer-bg-dark":"linear-gradient(135deg, rgba(8, 17, 29, 0.240) 0%, rgba(8, 17, 29, 0.160) 100%)","--gh-page-accent-soft":"rgba(59, 130, 246, 0.120)","--gh-page-accent-soft-dark":"rgba(59, 130, 246, 0.260)","--gh-page-accent-strong":"#2563eb","--gh-page-link":"#2563eb","--gh-page-selection":"rgba(59, 130, 246, 0.180)"},r,e);if(n){const A=o?B("#202123",r.primary,.04+i*.04):B("#202123",r.primary,.06+i*.04),L=o?B("#171717",r.secondary,.03+i*.04):B("#171717",r.secondary,.04+i*.03),F=o?B("#202123",r.primary,.04+i*.05):B("#202123",r.primary,.06+i*.04),R=o?B("#171717",r.secondary,.03+i*.05):B("#171717",r.secondary,.04+i*.03),H=o?B("#2a2b2d",r.primary,.04+i*.05):B("#2a2b2d",r.primary,.05+i*.04),_=o?B("#202123",r.secondary,.03+i*.04):B("#202123",r.secondary,.04+i*.03),G=o?B("#202123",r.light,.04+s*.05):B("#202123",r.light,.03+s*.03),V=o?B("#202123",r.primary,.06+s*.06):B("#202123",r.primary,.08+s*.04),m=o?B("#252628",r.secondary,.05+s*.05):B("#252628",r.secondary,.07+s*.04),Q=B("#343541",r.primary,.12+i*.06),W=o?B("#000000",r.primary,.04):"#000000",f=o?B("#2a2b2d",r.light,.04+l*.05):B("#2a2b2d",r.light,.03+l*.03),ne=o?B("#202123",r.primary,.06+l*.06):B("#202123",r.primary,.08+l*.04);return Je({"--gh-bg":z(H,o?.28+i*.14:.98),"--gh-bg-secondary":z(_,o?.22+i*.12:.96),"--gh-text":"#ececf1","--gh-text-secondary":"rgba(236, 236, 241, 0.72)","--gh-border":o?"rgba(255, 255, 255, 0.150)":"rgba(255, 255, 255, 0.120)","--gh-hover":o?"rgba(255, 255, 255, 0.080)":"#2a2b2d","--gh-shadow":o?`0 8px 20px ${z(W,.14+i*.04)}`:"0 0 0 0 rgba(0, 0, 0, 0)","--gh-input-bg":ie("135deg",[`${z(f,o?.46+l*.16:.94)} 0%`,`${z(ne,o?.36+l*.14:.96)} 100%`]),"--gh-input-border":o?"rgba(255, 255, 255, 0.150)":"rgba(255, 255, 255, 0.120)","--gh-active-bg":z(Q,o?.18+i*.06:.9),"--gh-right-overlay":ie("180deg",[`${z(F,o?.48+i*.12:.99)} 0%`,`${z(R,o?.36+i*.1:.97)} 100%`]),"--gh-panel-card-bg":ie("135deg",[`${z(H,o?.42+i*.14:.98)} 0%`,`${z(_,o?.32+i*.12:.96)} 100%`]),"--gh-panel-card-border":o?"rgba(255, 255, 255, 0.150)":"rgba(255, 255, 255, 0.120)","--gh-sidebar-button-bg":z(Q,o?.3+i*.12:.82),"--gh-msg-user-bg":ie("135deg",[`${z(G,o?.18+s*.12:.98)} 0%`,`${z(m,o?.09+s*.08:.94)} 100%`]),"--gh-msg-assistant-bg":o?ie("135deg",[`${z(G,.16+s*.12)} 0%`,`${z(V,.08+s*.08)} 100%`]):"transparent","--gh-msg-border":o?"rgba(255, 255, 255, 0.140)":"rgba(255, 255, 255, 0.110)","--gh-msg-shadow":o?`0 8px 20px ${z(W,.1+s*.05)}`:"none","--gh-msg-blur":p,"--gh-panel-blur":h,"--gh-composer-blur":c,"--gh-composer-shadow":o?`0 8px 20px ${z(W,.1+l*.04)}`:"none","--gh-page-sidebar-bg-light":ie("180deg",[`${z(B("#ffffff",r.light,.7),.18)} 0%`,`${z(B("#ffffff",r.primary,.16),.08)} 100%`]),"--gh-page-chat-bg-light":"transparent","--gh-page-composer-bg-light":ie("135deg",[`${z(B("#ffffff",r.light,.62),.22)} 0%`,`${z(B("#ffffff",r.primary,.18),.12)} 100%`]),"--gh-page-sidebar-bg-dark":ie("180deg",[`${z(A,o?.12+i*.08:.99)} 0%`,`${z(L,o?.07+i*.06:.97)} 100%`]),"--gh-page-chat-bg-dark":"transparent","--gh-page-composer-bg-dark":ie("135deg",[`${z(f,o?.76+l*.12:.98)} 0%`,`${z(ne,o?.66+l*.12:.95)} 100%`]),"--gh-page-accent-soft":z(B("#ffffff",r.primary,.34),.22+i*.08),"--gh-page-accent-soft-dark":z(Q,o?.2+i*.08:.9),"--gh-page-accent-strong":r.accent,"--gh-page-link":r.accent,"--gh-page-selection":z(B("#0b1324",r.primary,.72),o?.22:.32)},r,e)}const u=o?B("#ffffff",r.light,.72):B("#ffffff",r.light,.92),g=o?B("#ffffff",r.primary,.16+i*.12):B("#ffffff",r.primary,.24+i*.16),k=o?B("#ffffff",r.light,.78):B("#ffffff",r.light,.9),b=o?B("#ffffff",r.secondary,.18+i*.14):B("#ffffff",r.secondary,.26+i*.16),T=o?B("#ffffff",r.light,.6):B("#ffffff",r.light,.88),y=o?B("#ffffff",r.secondary,.2+i*.1):B("#ffffff",r.primary,.2+i*.14),M=o?B("#ffffff",r.light,.7):B("#ffffff",r.light,.9),x=o?B("#ffffff",r.secondary,.16+s*.14):B("#ffffff",r.secondary,.2+s*.14),I=o?B("#ffffff",r.light,.76):B("#ffffff",r.light,.94),q=o?B("#ffffff",r.primary,.18+s*.16):B("#ffffff",r.primary,.18+s*.14),w=o?B("#ffffff",r.primary,.12):B("#cbd5e1",r.primary,.18),N=o?B("#ffffff",r.primary,.16):B("#cbd5e1",r.primary,.18),D=B("#eff6ff",r.primary,o?.34:.46),v=o?B("#0f172a",r.primary,.16):B("#94a3b8",r.primary,.1),E=o?B("#ffffff",r.light,.64):B("#ffffff",r.light,.9),C=B("#ffffff",r.primary,.18+l*.12);return o?B("#ffffff",r.light,.34):B("#ffffff",r.light,.6),o?B("#ffffff",r.primary,.08+i*.06):B("#ffffff",r.primary,.12+i*.08),Je({"--gh-bg":z(T,o?.4+i*.16:.97),"--gh-bg-secondary":z(y,o?.3+i*.14:.93),"--gh-text":"rgba(15, 23, 42, 0.92)","--gh-text-secondary":"rgba(51, 65, 85, 0.78)","--gh-border":z(w,o?.2+i*.1:.34+i*.08),"--gh-hover":z(b,o?.1+i*.08:.6+i*.1),"--gh-shadow":o?`0 8px 20px ${z(v,.1+i*.06)}`:"0 0 0 0 rgba(0, 0, 0, 0)","--gh-input-bg":ie("135deg",[`${z(E,o?.72+l*.16:.96)} 0%`,`${z(C,o?.62+l*.14:.9)} 100%`]),"--gh-input-border":z(N,o?.38+l*.12:.38+l*.08),"--gh-active-bg":z(D,o?.18+i*.08:.34+i*.1),"--gh-right-overlay":o?ie("180deg",[`${z(k,.56+i*.16)} 0%`,`${z(b,.42+i*.14)} 100%`]):"#f9f9f9","--gh-panel-card-bg":o?ie("135deg",[`${z(T,.48+i*.16)} 0%`,`${z(y,.36+i*.14)} 100%`]):"#ffffff","--gh-panel-card-border":o?z(w,.32+i*.12):"rgba(0, 0, 0, 0.10)","--gh-sidebar-button-bg":o?z(D,.32+i*.12):"#ececec","--gh-msg-user-bg":ie("135deg",[`${z(M,o?.26+s*.18:.96)} 0%`,`${z(x,o?.1+s*.1:.88)} 100%`]),"--gh-msg-assistant-bg":o?ie("135deg",[`${z(I,.24+s*.16)} 0%`,`${z(q,.12+s*.12)} 100%`]):"transparent","--gh-msg-border":z(N,o?.24+s*.12:.38+s*.1),"--gh-msg-shadow":o?`0 14px 32px ${z(v,.08+s*.08)}`:"none","--gh-msg-blur":p,"--gh-panel-blur":h,"--gh-composer-blur":c,"--gh-composer-shadow":o?`0 10px 24px ${z(v,.08+l*.08)}`:"none","--gh-page-sidebar-bg-light":o?ie("180deg",[`${z(u,.3+i*.14)} 0%`,`${z(g,.18+i*.12)} 100%`]):"#f9f9f9","--gh-page-chat-bg-light":"transparent","--gh-page-composer-bg-light":ie("135deg",[`${z(E,o?.8+l*.14:.97)} 0%`,`${z(C,o?.68+l*.12:.9)} 100%`]),"--gh-page-sidebar-bg-dark":ie("180deg",[`${z(B("#020617",r.primary,.22),.36)} 0%`,`${z(B("#020617",r.secondary,.16),.24)} 100%`]),"--gh-page-chat-bg-dark":"transparent","--gh-page-composer-bg-dark":ie("135deg",[`${z(B("#08111d",r.light,.12),.86)} 0%`,`${z(B("#08111d",r.primary,.18),.76)} 100%`]),"--gh-page-accent-soft":z(D,o?.2+i*.08:.88),"--gh-page-accent-soft-dark":z(B("#0b1324",r.primary,.72),.24+i*.1),"--gh-page-accent-strong":r.accent,"--gh-page-link":r.accent,"--gh-page-selection":z(B("#ffffff",r.primary,.38),o?.28:.34)},r,e)}function Mt(t,e){const r=t&&typeof t=="object"?t:{},n=r.appearanceMode||e||"system",a=["system","light","dark"].includes(n)?n:"system",o=ct[r.presetKey]?r.presetKey:pe.presetKey,i=typeof r.backgroundAssetId=="string"&&r.backgroundAssetId.trim()?r.backgroundAssetId.trim():null,s=!!r.backgroundImageEnabled&&!!i,l=typeof r.updatedAt=="string"&&r.updatedAt?r.updatedAt:new Date().toISOString();return{appearanceMode:a,presetKey:o,backgroundImageEnabled:s,backgroundBlurPx:r.backgroundBlurPx==null?pe.backgroundBlurPx:Math.round(K(r.backgroundBlurPx,0,20)),messageGlassEnabled:!!r.messageGlassEnabled,messageGlassIntensity:r.messageGlassIntensity==null?pe.messageGlassIntensity:Math.round(K(r.messageGlassIntensity,0,100)),panelGlassIntensity:r.panelGlassIntensity==null?pe.panelGlassIntensity:Math.round(K(r.panelGlassIntensity,0,100)),sidebarTextEnhanceEnabled:typeof r.sidebarTextEnhanceEnabled=="boolean"?r.sidebarTextEnhanceEnabled:!0,sidebarTextEnhanceIntensity:r.sidebarTextEnhanceIntensity==null?pe.sidebarTextEnhanceIntensity:Math.round(K(r.sidebarTextEnhanceIntensity,0,100)),backgroundAssetId:i,updatedAt:l}}function Ze(){return lt}function Lt(t){return lt=t,lt}class It{constructor(){this.dbPromise=null}openDB(){return this.dbPromise?this.dbPromise:(this.dbPromise=new Promise((e,r)=>{const n=indexedDB.open(rr,nr);n.onupgradeneeded=()=>{const a=n.result;a.objectStoreNames.contains(Qe)||a.createObjectStore(Qe,{keyPath:"id"})},n.onsuccess=()=>{const a=n.result;a.onversionchange=()=>{a.close(),this.dbPromise=null},a.onclose=()=>{this.dbPromise=null},e(a)},n.onerror=()=>r(n.error||new Error("IndexedDB open failed"))}),this.dbPromise.catch(()=>{this.dbPromise=null}),this.dbPromise)}async transaction(e,r){const n=await this.openDB();return new Promise((a,o)=>{const i=n.transaction(Qe,e);let s;i.oncomplete=()=>a(s),i.onerror=()=>o(i.error||new Error("Theme asset transaction failed")),i.onabort=()=>o(i.error||new Error("Theme asset transaction aborted"));try{const l=r(i.objectStore(Qe));l.onsuccess=()=>{s=l.result},l.onerror=()=>o(l.error||new Error("Theme asset request failed"))}catch(l){i.abort(),o(l)}})}async getAsset(e){return e&&await this.transaction("readonly",r=>r.get(e))||null}async getAllAssets(){return await this.transaction("readonly",e=>e.getAll())||[]}async putAsset(e,r,n=null){const a=new Date().toISOString(),o={id:n||mr(),mimeType:r||e.type,size:e.size,blob:e,createdAt:a,updatedAt:a};return await this.transaction("readwrite",i=>i.put(o)),o}async deleteAsset(e){e&&await this.transaction("readwrite",r=>r.delete(e))}}class Be{constructor(){this.cleanups=[],this.jobs=new Map,this.disposed=!1}listen(e,r,n,a){return e?.addEventListener(r,n,a),this.cleanups.push(()=>e?.removeEventListener(r,n,a)),n}observe(e,r,n){const a=new MutationObserver(n);return a.observe(e,r),this.cleanups.push(()=>a.disconnect()),a}schedule(e,r,n=100){this.disposed||this.jobs.has(e)||this.jobs.set(e,setTimeout(()=>{this.jobs.delete(e),this.disposed||r()},n))}dispose(){this.disposed=!0,this.jobs.forEach(clearTimeout),this.jobs.clear(),this.cleanups.splice(0).reverse().forEach(e=>e())}}function se(t){return!!(t?.nodeType===1?t:t?.parentElement)?.closest?.('textarea, #prompt-textarea, [data-composer-markdown], [contenteditable=""], [contenteditable="true" i], [contenteditable="plaintext-only" i]')}function Pt(t){return!!(t.target?.nodeType===1?t.target:t.target?.parentElement)?.closest('[id^="chatgpt-helper"], [data-gh-owned], .chatgpt-helper-dialog-overlay, #outline-content')}class br{constructor(e){this.scope=new Be,this.destroyed=!1,this.container=e.container,this.settings=e.settings,this.adapter=e.adapter,this.t=e.i18n||(r=>r),this.data=this.loadData(),this.searchQuery="",this.filterPinned=!1,this.filterTagIds=new Set,this.expandedFolderId=null,this.selectedIds=new Set,this.batchMode=!1,this.autoSyncInterval=null,this.syncPromise=null,this.lastSyncTime=0,this.syncFailed=!1,this._loadedWithUnreadyCache&&this.scope.listen(window,"ch-helper-storage-ready",()=>this.reloadData(),{once:!0}),this.startAutoSync()}loadData(){const e=window.__MY_EXT__;this._loadedWithUnreadyCache=!!(e?.storageCache&&!e.storageCacheInitialized);const r=window.GM_getValue("chatgpt_conversations",null);if(r&&typeof r=="object"){const n=structuredClone(r);return this.sanitizeLoadedData(n),n}return{folders:[{id:"inbox",name:"\u6536\u4EF6\u7BB1",icon:"",isDefault:!0}],tags:[],conversations:{},lastUsedFolderId:"inbox"}}reloadData(){this.destroyed||(this.data=this.loadData(),this.container?.children.length&&this.createUI())}destroy(){this.destroyed||(this.destroyed=!0,this.syncController?.abort(),this.stopAutoSync(),this.scope.dispose())}saveData(){if(!this.destroyed){if(this._loadedWithUnreadyCache){console.warn("[ChatGPT Helper] \u5B58\u50A8\u7F13\u5B58\u672A\u5C31\u7EEA\uFF0C\u8DF3\u8FC7\u672C\u6B21\u4F1A\u8BDD\u6570\u636E\u5199\u5165");return}window.GM_setValue("chatgpt_conversations",this.data)}}sanitizeLoadedData(e){try{Array.isArray(e.folders)||(e.folders=[]),Array.isArray(e.tags)||(e.tags=[]),(!e.conversations||typeof e.conversations!="object"||Array.isArray(e.conversations))&&(e.conversations={}),Object.entries(e.conversations).forEach(([r,n])=>{if(!n||typeof n!="object"){delete e.conversations[r];return}const a=gt(n.url);a?n.url=a:delete n.url})}catch(r){console.error("[ChatGPT Helper] \u4F1A\u8BDD\u6570\u636E\u51C0\u5316\u5931\u8D25:",r)}}ensureInboxFolder(){Array.isArray(this.data.folders)||(this.data.folders=[]),this.data.folders.some(e=>e&&e.id==="inbox")||this.data.folders.unshift({id:"inbox",name:"\u6536\u4EF6\u7BB1",icon:"",isDefault:!0})}getFolderDisplayName(e){return e?e.id==="inbox"?this.t("inbox"):(e.name||"").replace(e.icon||"","").trim()||e.name||"":""}getFolderOptionLabel(e){return e?.id==="inbox"?this.getFolderDisplayName(e):`${e?.icon||""} ${this.getFolderDisplayName(e)}`.trim()}getTargetFolderId(){this.ensureInboxFolder();const e=new Set(this.data.folders.map(r=>r&&r.id).filter(Boolean));return this.data.lastUsedFolderId&&e.has(this.data.lastUsedFolderId)?this.data.lastUsedFolderId:(this.data.lastUsedFolderId="inbox","inbox")}normalizeConversationFolders(){this.ensureInboxFolder();const e=new Set(this.data.folders.map(r=>r&&r.id).filter(Boolean));Object.values(this.data.conversations||{}).forEach(r=>{!r||e.has(r.folderId)||(r.folderId="inbox")})}startAutoSync(){this.autoSyncInterval&&clearInterval(this.autoSyncInterval),this.autoSyncInterval=setInterval(()=>{this.syncConversations()},5*60*1e3)}stopAutoSync(){this.autoSyncInterval&&(clearInterval(this.autoSyncInterval),this.autoSyncInterval=null)}createUI(){if(this.destroyed)return;window.__MY_EXT__?.storageCacheInitialized&&(this.data=this.loadData()),ce(this.container),Date.now()-this.lastSyncTime>6e4&&this.scope.schedule("initial-sync",()=>this.syncConversations(),500);const e=d("div",{className:"chatgpt-helper-conversations-toolbar",style:{padding:"10px 12px",borderBottom:"1px solid var(--gh-border)",display:"flex",gap:"6px",alignItems:"center",flexShrink:0}}),r=d("select",{className:"chatgpt-helper-folder-select"});this.data.folders.forEach(p=>{const c=d("option",{value:p.id},this.getFolderOptionLabel(p));p.id===this.data.lastUsedFolderId&&(c.selected=!0),r.appendChild(c)}),r.addEventListener("change",()=>{this.data.lastUsedFolderId=r.value,this.saveData(),this.renderConversationList()}),e.appendChild(r);const n=d("button",{className:"chatgpt-helper-conversations-toolbar-btn sync",type:"button",title:this.t("syncConversations")||"\u540C\u6B65\u4F1A\u8BDD","aria-label":this.t("syncConversations")||"\u540C\u6B65\u4F1A\u8BDD"});n.appendChild(j("refresh",{size:18,strokeWidth:"1.7"})),n.addEventListener("click",()=>this.syncConversations({showAlreadySyncing:!0})),e.appendChild(n);const a=d("button",{className:"chatgpt-helper-conversations-toolbar-btn add-folder",type:"button",title:this.t("newFolder")||"\u65B0\u5EFA\u6587\u4EF6\u5939","aria-label":this.t("newFolder")||"\u65B0\u5EFA\u6587\u4EF6\u5939"});a.appendChild(j("folderPlus",{size:18,strokeWidth:"1.7"})),a.addEventListener("click",()=>this.showCreateFolderDialog()),e.appendChild(a);const o=d("button",{className:"chatgpt-helper-conversations-toolbar-btn batch-mode"+(this.batchMode?" active":""),type:"button",title:this.t("batchMode")||"\u6279\u91CF\u64CD\u4F5C","aria-label":this.t("batchMode")||"\u6279\u91CF\u64CD\u4F5C","aria-pressed":String(this.batchMode)});if(o.appendChild(j("checkSquare",{size:18,strokeWidth:"1.7"})),o.addEventListener("click",()=>{this.batchMode=!this.batchMode,this.batchMode||this.selectedIds.clear(),this.createUI()}),e.appendChild(o),this.batchMode){this.batchToolbar=d("div",{className:"chatgpt-helper-batch-toolbar"}),this.batchToolbar.appendChild(d("span",{style:{color:"var(--gh-text)",fontWeight:"500"}},`${this.t("selected")||"\u5DF2\u9009\u62E9"} ${this.selectedIds.size} ${this.t("items")||"\u9879"}`));const p=d("button",{className:"chatgpt-helper-batch-toolbar-btn"},`\u{1F4C1} ${this.t("move")||"\u79FB\u52A8"}`);p.addEventListener("click",()=>this.batchMove()),this.batchToolbar.appendChild(p);const c=d("button",{className:"chatgpt-helper-batch-toolbar-btn danger"},"\u{1F5D1} "+(this.t("delete")||"\u5220\u9664"));c.addEventListener("click",()=>this.batchDelete()),this.batchToolbar.appendChild(c),this.container.appendChild(this.batchToolbar)}this.container.appendChild(e);const i=d("div",{className:"chatgpt-helper-conversations-search"}),s=d("input",{className:"chatgpt-helper-conversations-search-input",type:"text",placeholder:this.t("searchConversations")||"\u641C\u7D22\u4F1A\u8BDD...",value:this.searchQuery});let l=null;s.addEventListener("input",()=>{this.searchQuery=s.value.trim(),l&&clearTimeout(l),l=setTimeout(()=>this.renderConversationList(),150)}),i.appendChild(s),this.container.appendChild(i);const h=d("div",{className:"chatgpt-helper-conversations-root",style:{flex:1,overflowY:"auto",padding:"8px"}});this.container.appendChild(h),this.listContainer=h,this.renderConversationList()}renderConversationList(){if(!this.listContainer)return;ce(this.listContainer);const e=this.data.folders||[],r=[];if(e.forEach((n,a)=>{let o=Object.values(this.data.conversations||{}).filter(i=>i.folderId===n.id);if(this.searchQuery){const i=this.searchQuery.toLowerCase();o=o.filter(s=>s.title&&s.title.toLowerCase().includes(i))}this.filterPinned&&(o=o.filter(i=>i.pinned)),!(this.searchQuery&&o.length===0)&&r.push({folder:n,index:a,conversations:o})}),r.length===0){this.listContainer.appendChild(d("div",{className:"chatgpt-helper-conversations-empty"},this.searchQuery?this.t("noSearchResults"):this.t("noConversations")));return}r.forEach((n,a)=>{const{folder:o,index:i,conversations:s}=n,l=this.createFolderItem(o,i,s.length);this.listContainer.appendChild(l);const h=this.expandedFolderId===o.id,p=d("div",{className:"chatgpt-helper-conversations-list","data-folder-id":o.id,style:h?"display: block;":"display: none;"});l.addEventListener("click",c=>{if(c.target.closest("button"))return;this.listContainer.querySelectorAll(".chatgpt-helper-folder-item.expanded").forEach(k=>{if(k!==l){k.classList.remove("expanded");const b=this.listContainer.querySelector(`.chatgpt-helper-conversations-list[data-folder-id="${CSS.escape(k.dataset.folderId||"")}"]`);b&&(b.style.display="none");const T=k.querySelector(".chatgpt-helper-folder-arrow");T&&(T.style.transform="rotate(0deg)")}});const u=l.classList.toggle("expanded");this.expandedFolderId=u?o.id:null;const g=l.querySelector(".chatgpt-helper-folder-arrow");g&&(g.style.transform=u?"rotate(90deg)":"rotate(0deg)"),u?(this.renderConversationsInFolder(o.id,p),p.style.display="block"):p.style.display="none"}),h&&(l.classList.add("expanded"),this.renderConversationsInFolder(o.id,p)),this.listContainer.appendChild(p),o.id==="inbox"&&r.slice(a+1).some(u=>u.folder&&u.folder.id!=="inbox")&&this.listContainer.appendChild(d("div",{className:"chatgpt-helper-folder-divider"}))})}createFolderItem(e,r,n){const a=d("div",{className:"chatgpt-helper-folder-item"+(e.isDefault?" default":""),"data-folder-id":e.id}),o=d("div",{className:"chatgpt-helper-folder-info"}),i=d("span",{className:"chatgpt-helper-folder-icon","aria-hidden":"true"});e.id==="inbox"?i.appendChild(j("inbox",{size:19,strokeWidth:"1.7"})):i.textContent=e.icon||"\u{1F4C1}",o.appendChild(i);const s=d("span",{className:"chatgpt-helper-folder-name"},this.getFolderDisplayName(e));o.appendChild(s);const l=d("span",{className:"chatgpt-helper-folder-count"},`(${n})`);o.appendChild(l),a.appendChild(o);const h=d("div",{className:"chatgpt-helper-folder-actions"});if(!e.isDefault&&e.id!=="inbox"){const c=d("button",{className:"chatgpt-helper-folder-delete-btn",title:this.t("deleteFolder")||"\u5220\u9664\u6587\u4EF6\u5939"},"\u{1F5D1}");c.addEventListener("click",u=>{u.stopPropagation(),this.deleteFolder(e.id)}),h.appendChild(c)}const p=d("span",{className:"chatgpt-helper-folder-arrow",style:{transform:this.expandedFolderId===e.id?"rotate(90deg)":"rotate(0deg)"}},"\u25B8");return h.appendChild(p),a.appendChild(h),a}renderConversationsInFolder(e,r){ce(r);let n=Object.values(this.data.conversations).filter(a=>a.folderId===e);if(this.searchQuery){const a=this.searchQuery.toLowerCase();n=n.filter(o=>o.title&&o.title.toLowerCase().includes(a))}if(this.filterPinned&&(n=n.filter(a=>a.pinned)),n.length===0){const a=this.syncFailed&&!Object.keys(this.data.conversations).length;r.appendChild(d("div",{className:"chatgpt-helper-conversations-empty"},this.t(a?"conversationSyncFailed":"noConversations")));return}n.sort((a,o)=>a.pinned!==o.pinned?o.pinned?1:-1:(o.updatedAt||0)-(a.updatedAt||0)),n.forEach(a=>{const o=d("div",{className:"chatgpt-helper-conversation-item"+(a.pinned?" pinned":""),"data-conv-id":a.id});if(this.batchMode){const l=d("input",{type:"checkbox",checked:this.selectedIds.has(a.id),style:{position:"absolute",left:"8px",top:"50%",transform:"translateY(-50%)",cursor:"pointer",width:"18px",height:"18px"}});l.addEventListener("click",h=>{h.stopPropagation(),l.checked?this.selectedIds.add(a.id):this.selectedIds.delete(a.id),this.updateBatchToolbar()}),o.appendChild(l)}if(a.pinned){const l=d("span",{className:"chatgpt-helper-conversation-pin",style:{position:"absolute",top:"8px",right:"8px"}});l.appendChild(j("pin",{size:13})),o.appendChild(l)}const i=d("div",{style:{fontWeight:"500",color:"var(--gh-text)",marginBottom:"4px",fontSize:"14px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",paddingRight:a.pinned?"20px":"0",paddingLeft:this.batchMode?"30px":"0"}},a.title||this.t("untitledConversation"));if(o.appendChild(i),a.tagIds&&a.tagIds.length>0&&this.data.tags){const l=d("div",{className:"chatgpt-helper-conversation-tags"});a.tagIds.forEach(h=>{const p=this.data.tags.find(c=>c.id===h);if(p){const c=d("span",{className:"chatgpt-helper-conversation-tag"},p.name);c.style.setProperty("--gh-tag-color",p.color||"var(--gh-primary)"),l.appendChild(c)}}),o.appendChild(l)}const s=d("div",{style:{fontSize:"12px",color:"var(--gh-text-secondary)",marginTop:"4px"}},this.formatTime(a.updatedAt));o.appendChild(s),o.addEventListener("contextmenu",l=>{l.preventDefault(),this.showContextMenu(l,a)}),o.addEventListener("click",l=>{if(this.batchMode&&l.target.type!=="checkbox"){const h=o.querySelector('input[type="checkbox"]');h&&(h.checked=!h.checked,h.checked?this.selectedIds.add(a.id):this.selectedIds.delete(a.id),this.updateBatchToolbar())}else if(!this.batchMode&&a.url){const h=gt(a.url);h&&(window.location.href=h)}}),r.appendChild(o)})}async syncConversations(e={}){if(this.destroyed)return{total:0,newCount:0,updatedCount:0};if(this.syncPromise)return e.showAlreadySyncing&&this.showToast(this.t("conversationSyncing")||"\u6B63\u5728\u540C\u6B65\u4F1A\u8BDD..."),this.syncPromise;const r=this.syncController=new AbortController;return this.syncPromise=(async()=>{try{const n=await Promise.resolve(this.adapter.getConversationList({signal:r.signal}));r.signal.throwIfAborted(),this.lastSyncTime=Date.now();const a=this.syncFailed;if(this.syncFailed=!1,!Array.isArray(n)||n.length===0)return a&&this.renderConversationList(),this.showToast(this.t("conversationSyncNoResults")||"\u672A\u52A0\u8F7D\u5230\u5386\u53F2\u4F1A\u8BDD\uFF0C\u8BF7\u786E\u8BA4\u5DF2\u767B\u5F55 ChatGPT \u540E\u91CD\u8BD5"),{total:0,newCount:0,updatedCount:0};this.data.conversations||(this.data.conversations={}),this.normalizeConversationFolders();let o=0,i=0;const s=this.getTargetFolderId();if(n.forEach(h=>{if(!h||!h.id)return;const p=h.id,c=h.title||this.t("untitledConversation"),u=gt(h.url)||void 0,g=h.createdAt||null,k=h.updatedAt||g,b=this.data.conversations[p],T=k||b?.updatedAt||b?.createdAt||Date.now(),y=g||b?.createdAt||T;if(!b){this.data.conversations[p]={id:p,title:c,url:u,folderId:s,pinned:!!h.isPinned,createdAt:y,updatedAt:T},o++;return}b.title!==c&&(b.title=c,i++),u&&b.url!==u&&(b.url=u,i++),b.folderId||(b.folderId=s),b.pinned===void 0&&(b.pinned=!!h.isPinned),y&&(!b.createdAt||y<b.createdAt)&&(b.createdAt=y,i++);const M=b.updatedAt||0;T>M&&(b.updatedAt=T,i++)}),this.saveData(),this.renderConversationList(),(o>0||i>0)&&this.expandedFolderId){const h=this.listContainer?.querySelector(`.chatgpt-helper-conversations-list[data-folder-id="${CSS.escape(this.expandedFolderId||"")}"]`);h&&this.renderConversationsInFolder(this.expandedFolderId,h)}const l=o>0?`${this.t("synced")||"\u5DF2\u540C\u6B65"} ${o} ${this.t("newSessions")||"\u4E2A\u65B0\u4F1A\u8BDD"}`:i>0?`${this.t("synced")||"\u5DF2\u540C\u6B65"} ${i} ${this.t("updatedSessions")||"\u4E2A\u4F1A\u8BDD"}`:this.t("synced")||"\u540C\u6B65\u5B8C\u6210";return this.showToast(l),{total:n.length,newCount:o,updatedCount:i}}catch(n){return r.signal.aborted?{total:0,newCount:0,updatedCount:0}:(console.error("[ChatGPT Helper] \u540C\u6B65\u4F1A\u8BDD\u5931\u8D25:",n),this.syncFailed=!0,this.renderConversationList(),this.lastSyncTime=Date.now(),this.showToast(this.t("conversationSyncFailed")||"\u4F1A\u8BDD\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"),{total:0,newCount:0,updatedCount:0,error:n})}finally{this.syncPromise=null}})(),this.syncPromise}showCreateFolderDialog(){const e=prompt(this.t("promptFolderName"));if(!e||!e.trim())return;const r={id:"folder_"+Date.now(),name:`\u{1F4C1} ${e.trim()}`,icon:"\u{1F4C1}",isDefault:!1};this.data.folders.push(r),this.saveData(),this.createUI()}deleteFolder(e){if(!e||e==="inbox")return;const r=(this.data.folders||[]).find(s=>s.id===e);if(!r||r.isDefault)return;const n=(r.name||"").trim()||e,o=(this.t("deleteFolderConfirm")||`\u786E\u5B9A\u8981\u5220\u9664\u6587\u4EF6\u5939 "{name}" \u5417\uFF1F
\u6587\u4EF6\u5939\u5185\u7684\u4F1A\u8BDD\u5C06\u79FB\u52A8\u5230\u6536\u4EF6\u7BB1\u3002`).replace("{name}",n.replace(/"/g,""));if(!confirm(o))return;const i=this.data.conversations||{};Object.values(i).forEach(s=>{s&&s.folderId===e&&(s.folderId="inbox")}),this.data.folders=(this.data.folders||[]).filter(s=>s.id!==e),this.data.lastUsedFolderId===e&&(this.data.lastUsedFolderId="inbox"),this.expandedFolderId===e&&(this.expandedFolderId=null),this.saveData(),this.createUI(),this.showToast(this.t("folderDeleted")||"\u6587\u4EF6\u5939\u5DF2\u5220\u9664")}formatTime(e){if(!e)return"";const r=new Date(e);try{const n=Ze&&Ze()==="zh-CN"?"zh-CN":"en-US";return r.toLocaleString(n,{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return r.toLocaleString()}}updateBatchToolbar(){if(this.batchToolbar){const e=this.batchToolbar.querySelector("span");e&&(e.textContent=`${this.t("selected")} ${this.selectedIds.size} ${this.t("items")}`)}}batchMove(){if(this.selectedIds.size===0){this.showToast(this.t("selectConversationsFirst")||"\u8BF7\u5148\u9009\u62E9\u8981\u79FB\u52A8\u7684\u4F1A\u8BDD");return}this.showMoveToFolderDialog(null,!0)}batchDelete(){if(this.selectedIds.size===0){this.showToast(this.t("selectConversationsFirst")||"\u8BF7\u5148\u9009\u62E9\u8981\u5220\u9664\u7684\u4F1A\u8BDD");return}confirm(this.t("confirmDeleteConversations").replace("{count}",this.selectedIds.size))&&(this.selectedIds.forEach(e=>{delete this.data.conversations[e]}),this.selectedIds.clear(),this.saveData(),this.renderConversationList(),this.updateBatchToolbar(),this.showToast(this.t("deleted")))}async batchExport(){if(this.selectedIds.size===0){this.showToast(this.t("selectConversationsFirst")||"\u8BF7\u5148\u9009\u62E9\u8981\u5BFC\u51FA\u7684\u4F1A\u8BDD");return}const e=prompt(this.t("exportFormat"),"1");if(!e)return;const n={1:"markdown",2:"json",3:"txt"}[e]||"markdown";for(const a of this.selectedIds){const o=this.data.conversations[a];o&&o.url&&await this.exportConversation(o,n)}this.showToast(this.t("exportedConversations").replace("{count}",this.selectedIds.size))}async exportConversation(e,r="markdown"){const n=(window.location.pathname.match(/\/c\/([^/?]+)/)||[])[1];if(!n||n!==e.id){this.showToast(this.t("openConversationFirst").replace("{title}",e.title||this.t("untitledConversation")));return}const a=this.extractMessages();if(a.length===0){this.showToast(this.t("noContent")||"\u672A\u627E\u5230\u5BF9\u8BDD\u5185\u5BB9");return}const o=String(e.title||this.t("untitledConversation")).replace(/[\\/:*?"<>|\r\n]+/g,"_").replace(/\s+/g," ").trim().slice(0,80)||"conversation";let i="";const s=`${o}_${Date.now()}`;switch(r){case"markdown":i=this.formatToMarkdown(e,a),this.downloadFile(i,`${s}.md`,"text/markdown");break;case"json":i=this.formatToJSON(e,a),this.downloadFile(i,`${s}.json`,"application/json");break;case"txt":i=this.formatToTXT(e,a),this.downloadFile(i,`${s}.txt`,"text/plain");break}}extractMessages(){const e=[];return this.adapter.getChatMessages().forEach((n,a)=>{const o=n.getAttribute("data-message-author-role")||(n.querySelector('[data-message-author-role="user"]')?"user":"assistant"),i=(n.innerText||n.textContent||"").trim();i&&e.push({role:o,content:i})}),e}formatToMarkdown(e,r){const n=[],a=new Date().toLocaleString(),o=this.t("userRole");return n.push(`# \u{1F4E4} ${this.t("exportInfoHeading")}`),n.push(`- **${this.t("conversationTitleLabel")}**: ${e.title||this.t("untitledConversation")}`),n.push(`- **${this.t("exportTimeLabel")}**: ${a}`),n.push(`- **${this.t("sourceLabel")}**: ChatGPT`),n.push(`- **${this.t("linkLabel")}**: ${window.location.href}`),n.push("---"),n.push(""),r.forEach(i=>{i.role==="user"?(n.push(`## \u{1F64B} ${o}`),n.push(""),n.push(i.content),n.push(""),n.push("---"),n.push("")):(n.push("## \u{1F916} ChatGPT"),n.push(""),n.push(i.content),n.push(""),n.push("---"),n.push(""))}),n.join(`
`)}formatToJSON(e,r){const n={metadata:{title:e.title||this.t("untitledConversation"),id:e.id,url:window.location.href,exportTime:new Date().toISOString(),source:"ChatGPT"},messages:r.map(a=>({role:a.role,content:a.content}))};return JSON.stringify(n,null,2)}formatToTXT(e,r){const n=[],a=new Date().toLocaleString(),o=this.t("userRole");return n.push(`${this.t("conversationTitleLabel")}: ${e.title||this.t("untitledConversation")}`),n.push(`${this.t("exportTimeLabel")}: ${a}`),n.push(`${this.t("sourceLabel")}: ChatGPT`),n.push(`${this.t("linkLabel")}: ${window.location.href}`),n.push(""),n.push("=".repeat(50)),n.push(""),r.forEach(i=>{i.role==="user"?n.push(`[${o}]`):n.push("[ChatGPT]"),n.push(i.content),n.push(""),n.push("-".repeat(50)),n.push("")}),n.join(`
`)}downloadFile(e,r,n){const a=new Blob([e],{type:n}),o=URL.createObjectURL(a),i=document.createElement("a");i.href=o,i.download=r,document.body.appendChild(i),i.click(),document.body.removeChild(i),URL.revokeObjectURL(o)}showMoveToFolderDialog(e,r=!1){const n=d("div",{className:"chatgpt-helper-prompt-dialog-overlay",role:"presentation"}),a=d("div",{className:"chatgpt-helper-prompt-dialog chatgpt-helper-compact-dialog",role:"dialog","aria-modal":"true","aria-label":this.t("moveToFolder")});a.appendChild(d("div",{className:"chatgpt-helper-prompt-dialog-title"},this.t("moveToFolder")));const o=d("select",{className:"chatgpt-helper-prompt-dialog-field"});this.data.folders.forEach(h=>{const p=d("option",{value:h.id},this.getFolderOptionLabel(h));o.appendChild(p)}),a.appendChild(o);const i=d("div",{className:"chatgpt-helper-prompt-dialog-actions"}),s=d("button",{className:"chatgpt-helper-prompt-dialog-btn secondary",type:"button"},this.t("cancel"));s.addEventListener("click",()=>n.remove());const l=d("button",{className:"chatgpt-helper-prompt-dialog-btn primary",type:"button"},this.t("confirm"));l.addEventListener("click",()=>{if(!n.isConnected)return;const h=o.value;r?(this.selectedIds.forEach(p=>{this.data.conversations[p]&&(this.data.conversations[p].folderId=h)}),this.saveData(),this.renderConversationList(),this.updateBatchToolbar(),this.showToast(`${this.t("moved")} ${this.selectedIds.size} ${this.t("updatedSessions")}`)):e&&(e.folderId=h,this.saveData(),this.renderConversationList(),this.showToast(this.t("moved"))),n.remove()}),i.appendChild(s),i.appendChild(l),a.appendChild(i),n.appendChild(a),document.body.appendChild(n),n.addEventListener("click",h=>{h.target===n&&n.remove()})}showContextMenu(e,r){const n=document.querySelector(".chatgpt-helper-context-menu");n&&n.remove();const a=d("div",{className:"chatgpt-helper-context-menu",style:{position:"fixed",top:e.clientY+"px",left:e.clientX+"px"}});[{label:r.pinned?this.t("unpinned"):this.t("pinned"),iconName:"pin",action:()=>this.togglePin(r)},{label:this.t("move"),iconName:"folder",action:()=>this.showMoveToFolderDialog(r)},{label:this.t("addTag"),iconName:"tag",action:()=>this.showTagDialog(r)},{label:this.t("delete"),iconName:"trash",danger:!0,action:()=>this.deleteConversation(r)}].forEach(s=>{const l=d("div",{className:`chatgpt-helper-context-menu-item${s.danger?" danger":""}`,role:"menuitem"});l.appendChild(j(s.iconName,{size:14})),l.appendChild(d("span",{},s.label)),l.addEventListener("click",()=>{s.action(),a.remove()}),a.appendChild(l)}),document.body.appendChild(a);const i=()=>{a.remove(),document.removeEventListener("click",i)};setTimeout(()=>document.addEventListener("click",i),100)}togglePin(e){e.pinned=!e.pinned,this.saveData(),this.renderConversationList(),this.showToast(e.pinned?this.t("pinned"):this.t("unpinned"))}deleteConversation(e){const r=e.title||this.t("untitledConversation");confirm(this.t("confirmDeleteConversation").replace("{title}",r.replace(/"/g,"")))&&(delete this.data.conversations[e.id],this.saveData(),this.renderConversationList(),this.showToast(this.t("deleted")))}showTagDialog(e){const r=prompt(this.t("tagPrompt"));if(r!==null){if(this.data.tags||(this.data.tags=[]),r.trim()){let n=this.data.tags.find(a=>a.name.toLowerCase()===r.toLowerCase());if(!n){const a=Ce(this.settings?.themeConfig?.presetKey||pe.presetKey);n={id:"tag_"+Date.now(),name:r.trim(),color:a.primary},this.data.tags.push(n)}e.tagIds||(e.tagIds=[]),e.tagIds.includes(n.id)||e.tagIds.push(n.id)}else delete e.tagIds;this.saveData(),this.renderConversationList(),this.showToast(this.t("tagUpdated"))}}showToast(e){const r=document.getElementById("chatgpt-helper-toast");r&&r.remove();const n=d("div",{id:"chatgpt-helper-toast",className:"chatgpt-helper-toast"},e);document.body.appendChild(n),setTimeout(()=>n.remove(),2e3)}}function Nt(t,e){const n=t===document.scrollingElement?0:t.getBoundingClientRect().top+t.clientTop,a=parseFloat(getComputedStyle(t).scrollPaddingTop)||0,o=e?.querySelector('#page-header, [data-testid="conversation-header"], header'),i=o?.getBoundingClientRect(),s=i&&i.top<=n+1&&i.bottom>n&&["sticky","fixed"].includes(getComputedStyle(o).position)?i.bottom-n+8:0;return n+Math.max(a||12,s)}class fr{constructor(e){this.adapter=e,this.lockManager=null,this.cancelPending=null}get container(){return this.adapter.getScrollContainer?.()||this.adapter.getResponseContainer()||document.scrollingElement}get scrollTop(){return this.container?.scrollTop??window.scrollY}set scrollTop(e){this.scrollTo({top:e,behavior:"instant"})}get scrollHeight(){return this.container?.scrollHeight??document.documentElement.scrollHeight}get clientHeight(){return this.container?.clientHeight??window.innerHeight}cancel(){this.cancelPending?.()}scrollTo(e={}){this.cancel();const r=this.container;if(!r)return;const n=x=>Math.max(0,Math.min(x,Math.max(0,r.scrollHeight-r.clientHeight))),o=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"instant":e.behavior||"smooth",i=this.lockManager;let s=!1,l,h;const p=(x=!1,I=null,q=!1)=>{if(!s){s=!0,clearTimeout(l),clearTimeout(h),g.removeEventListener("scrollend",c);for(const w of["wheel","touchstart","pointerdown","keydown"])window.removeEventListener(w,u,!0);i&&(i.navigationActive=!1,i.markUserInteraction()),this.cancelPending=null,e.onComplete?.({cancelled:x,top:r.scrollTop,element:I,timedOut:q})}},c=()=>p(!1),u=x=>{x?.isTrusted!==!1&&(x?.type==="keydown"&&!["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(x.key)||(r.scrollTo({top:r.scrollTop,behavior:"instant"}),p(!0)))},g=r===document.scrollingElement?document:r;this.cancelPending=()=>u(),i&&(i.navigationActive=!0,i.markUserInteraction());for(const x of["wheel","touchstart","pointerdown","keydown"])window.addEventListener(x,u,{capture:!0,passive:!0});if(!e.resolveTarget){l=setTimeout(c,1200),g.addEventListener("scrollend",c,{once:!0}),r.scrollTo({top:n(Number(typeof e=="number"?e:e.top)||0),behavior:o});return}let k=null,b=0,T=null,y=null;const M=()=>{if(r!==this.container)return p(!0);const x=e.resolveTarget(r);if(!x)return p(!0);const{element:I,estimate:q}=x,w=Nt(r,this.adapter.getChatContainer()),N=n(I?r.scrollTop+I.getBoundingClientRect().top-w:q);if(I&&Math.abs(r.scrollTop-N)<=2){if((!b||I!==T)&&(b=performance.now()),performance.now()-b>=240)return p(!1,I)}else{b=0;const D=I&&y!==null&&Math.abs(y-r.scrollTop)<1;(k==null||Math.abs(k-N)>1||I!==T||D)&&(r.scrollTo({top:N,behavior:I&&k==null?o:"instant"}),k=N)}T=I,y=r.scrollTop,h=setTimeout(M,80)};l=setTimeout(()=>p(!0,null,!0),6e3),M()}isAtBottom(e=100){return this.scrollHeight-this.clientHeight-this.scrollTop<=e}}class xr{constructor(e,r,n){this.scrollManager=e,this.showToast=r||(()=>{}),this.t=n||(a=>a),this.isLoading=!1,this.aborted=!1,this.overlay=null}async loadAllAndScrollTop(){if(this.isLoading){this.showToast(this.t("historyLoading"));return}const e=this.scrollManager.container;if(!e){this.showToast(this.t("scrollContainerMissing"));return}this.isLoading=!0,this.aborted=!1;const r=800,n=3,a=50,o=e.scrollHeight;let i=o,s=0,l=0;e.scrollTop=0;const h=()=>{if(this.aborted){this.finish(!1);return}if(l++,l>=a){this.finish(!0);return}e.scrollTop=0,e.dispatchEvent(new WheelEvent("wheel",{deltaY:-100,bubbles:!0})),setTimeout(()=>{if(this.aborted){this.finish(!1);return}const p=e.scrollHeight;if(p>i)i=p,s=0,this.updateOverlayText(`${this.t("historyLoading")} (${Math.round(p/1e3)}k)`),h();else{s++;const c=e.scrollTop<10;l===1&&p===o&&c?this.finish(!1,!0):s>=n?this.finish(!0):(this.updateOverlayText(`${this.t("historyLoading")} (${s}/${n})`),h())}},r)};h()}finish(e,r=!1){this.isLoading=!1,this.aborted=!1,this.hideOverlay(),e&&!r&&this.showToast(this.t("historyLoadComplete"))}abort(){this.aborted=!0}showOverlay(){if(this.overlay)return;const e=d("div",{id:"chatgpt-helper-loading-overlay",className:"chatgpt-helper-loading-overlay"}),r=d("div",{className:"chatgpt-helper-loading-spinner"}),n=d("div",{id:"chatgpt-helper-loading-text",className:"chatgpt-helper-loading-text"},this.t("historyLoading")),a=d("div",{className:"chatgpt-helper-loading-hint"},this.t("pleaseWait")),o=d("button",{className:"chatgpt-helper-loading-stop-btn",type:"button"},this.t("stop"));o.addEventListener("click",()=>this.abort()),e.appendChild(r),e.appendChild(n),e.appendChild(a),e.appendChild(o),document.body.appendChild(e),this.overlay=e}hideOverlay(){this.overlay&&(this.overlay.remove(),this.overlay=null)}updateOverlayText(e){if(this.overlay){const r=this.overlay.querySelector("#chatgpt-helper-loading-text");r&&(r.textContent=e)}}}class vr{constructor(e,r){this.scrollManager=e,this.showToast=r||(()=>{}),this.previousAnchor=null,this.currentAnchor=null,this.onAnchorChange=null}bindUI(e){this.onAnchorChange=e}_captureCurrentPosition(){return{top:this.scrollManager.scrollTop,ts:Date.now()}}setAnchor(e){this.previousAnchor={top:e!==void 0?e:this.scrollManager.scrollTop,ts:Date.now()},this.onAnchorChange&&this.onAnchorChange(!0)}backToAnchor(){if(!this.previousAnchor)return!1;const e=this._captureCurrentPosition();return this.previousAnchor.top!==void 0?(this.scrollManager.scrollTo({top:this.previousAnchor.top,behavior:"smooth"}),this.currentAnchor=this.previousAnchor,this.previousAnchor=e,!0):!1}hasAnchor(){return this.previousAnchor!==null}reset(){this.previousAnchor=null,this.currentAnchor=null,this.onAnchorChange&&this.onAnchorChange(!1)}}class yr{constructor(e,r,n,a){this.settings=e,this.scrollManager=r,this.adapter=n,this.showToast=a||(()=>{}),this.lastSaveTime=0,this.isRecording=!1,this.scrollHandler=null,this.restoredTop=null,this.trailingSaveTimer=null}startRecording(){if(this.isRecording||!this.settings.readingHistory?.persistence)return;this.isRecording=!0,this.scrollHandler=()=>this.handleScroll();const e=this.recordingContainer=this.scrollManager.container;e&&e.addEventListener("scroll",this.scrollHandler,{passive:!0}),window.addEventListener("scroll",this.scrollHandler,{capture:!0,passive:!0})}stopRecording(){if(this.isRecording){if(this.isRecording=!1,this.scrollHandler){const e=this.recordingContainer;this.recordingContainer=null,e&&e.removeEventListener("scroll",this.scrollHandler),window.removeEventListener("scroll",this.scrollHandler,{capture:!0}),this.scrollHandler=null}this.trailingSaveTimer&&(clearTimeout(this.trailingSaveTimer),this.trailingSaveTimer=null)}}handleScroll(){if(!this.settings.readingHistory?.persistence)return;const e=Date.now();e-this.lastSaveTime>1e3&&(this.saveProgress(),this.lastSaveTime=e),this.trailingSaveTimer&&clearTimeout(this.trailingSaveTimer),this.trailingSaveTimer=setTimeout(()=>{this.trailingSaveTimer=null,this.saveProgress()},1200)}getKey(){const e=window.location.href,r=e.match(/\/c\/([^\/\?]+)/)||e.match(/\/chat\/([^\/\?]+)/);return r?`chatgpt:${r[1]}`:null}saveProgress(){if(!this.isRecording||this.adapter.isNewConversation&&this.adapter.isNewConversation())return;const e=this.scrollManager.scrollTop;if(e<0)return;const r=this.getKey();if(!r)return;const n={top:e,ts:Date.now()},a=(typeof window.GM_getValue=="function"?window.GM_getValue("chatgpt_reading_progress",{}):{})||{};!a||typeof a!="object"||(a[r]=n,window.GM_setValue("chatgpt_reading_progress",a))}async restoreProgress(){if(this.cancelRestore?.(),!this.settings.readingHistory?.autoRestore)return!1;const e=this.getKey(),r=window.GM_getValue("chatgpt_reading_progress",{})?.[e];return!r||!Number.isFinite(r.top)||r.top<0?!1:new Promise(n=>{let a=0,o,i=!1;const s=p=>{if(!i){i=!0,clearTimeout(o);for(const c of["wheel","touchstart","pointerdown","keydown"])window.removeEventListener(c,l,!0);this.cancelRestore=null,n(p)}},l=p=>{p?.isTrusted!==!1&&s(!1)};this.cancelRestore=()=>s(!1);for(const p of["wheel","touchstart","pointerdown","keydown"])window.addEventListener(p,l,{capture:!0,passive:!0});const h=()=>{if(!i){if(this.getKey()!==e||a++>=30)return s(!1);this.scrollManager.scrollHeight-this.scrollManager.clientHeight>=r.top?(this.scrollManager.scrollTo({top:r.top,behavior:"instant"}),this.restoredTop=r.top,s(!0)):o=setTimeout(h,500)}};h()})}cleanup(){const e=window.GM_getValue("chatgpt_progress_cleanup_last_run",0),r=Date.now();if(r-e<24*60*60*1e3)return;const n=this.settings.readingHistory?.cleanupDays||30;if(n===-1)return;const a=n*24*60*60*1e3,o=window.GM_getValue("chatgpt_reading_progress",{});let i=!1;Object.keys(o).forEach(s=>{r-o[s].ts>a&&(delete o[s],i=!0)}),i&&window.GM_setValue("chatgpt_reading_progress",o),window.GM_setValue("chatgpt_progress_cleanup_last_run",r)}}class Bt{constructor(e){this.siteAdapter=e,this.enabled=!1,this.observer=null,this.autoScrollObserver=null,this.cleanupInterval=null,this.lastScrollTop=this.getCurrentScrollTop(),this.lockedScrollTop=this.lastScrollTop,this.listeningContainer=null,this._cachedScrollContainer=null,this._cachedResponseContainer=null,this._cacheTimestamp=0,this._cacheTimeout=2e3,this._debounceTimer=null,this._throttleTimer=null,this._isUpdatingScroll=!1,this._rafId=null,this._pendingScrollUpdate=!1,this._correctionRaf=null,this._lastUserInteractionAt=0,this._lastProgrammaticFixAt=0,this._userIntentWindowMs=480,this._scrollJumpThreshold=140,this._userInputHandler=null,this._lastTouchY=null}getScrollContainer(){const e=Date.now();if(this._cachedScrollContainer&&this._cachedScrollContainer.isConnected&&e-this._cacheTimestamp<this._cacheTimeout)return this._cachedScrollContainer;const r=this.siteAdapter?.getScrollContainer?.(),n=r&&r.isConnected?r:document.scrollingElement||document.documentElement||document.body;return this._cachedScrollContainer=n,this._cacheTimestamp=e,n}getResponseContainer(){const e=Date.now();if(this._cachedResponseContainer&&this._cachedResponseContainer.isConnected&&e-this._cacheTimestamp<this._cacheTimeout)return this._cachedResponseContainer;const r=this.siteAdapter?.getResponseContainer?.()||this.siteAdapter?.getScrollContainer?.();return r&&r.isConnected&&(this._cachedResponseContainer=r,this._cacheTimestamp=e),r}clearCache(){this._correctionRaf&&cancelAnimationFrame(this._correctionRaf),this._correctionRaf=null,this._cachedScrollContainer=null,this._cachedResponseContainer=null,this._cacheTimestamp=0}getCurrentScrollTop(){const e=this.getScrollContainer();return e?e.scrollTop||0:window.scrollY||0}refreshContainerListener(){if(!this.onScrollHandler)return;const e=this.getScrollContainer();if(this.listeningContainer===e)return;if(this.listeningContainer)try{this.listeningContainer.removeEventListener("scroll",this.onScrollHandler)}catch{}if(e)try{e.addEventListener("scroll",this.onScrollHandler,{passive:!0})}catch(n){console.error("[ChatGPT Helper] \u6DFB\u52A0\u6EDA\u52A8\u76D1\u542C\u5668\u9519\u8BEF:",n)}this.listeningContainer=e;const r=this.getCurrentScrollTop();this.lastScrollTop=r,this.lockedScrollTop=r}setEnabled(e){this.enabled!==e&&(this.enabled=e,e?this.enable():this.disable())}enable(){this.clearCache(),this.lastScrollTop=this.getCurrentScrollTop(),this.lockedScrollTop=this.lastScrollTop,this.startObserver(),this.startScrollListener(),this.stopAutoScroll()}disable(){this.clearCache(),this.stopObserver(),this.stopScrollListener(),this.stopAutoScroll(),this._correctionRaf&&(cancelAnimationFrame(this._correctionRaf),this._correctionRaf=null),this._isUpdatingScroll=!1}markUserInteraction(){this._correctionRaf&&cancelAnimationFrame(this._correctionRaf),this._correctionRaf=null,this._lastUserInteractionAt=Date.now();const e=this.getCurrentScrollTop();this.lastScrollTop=e,this.lockedScrollTop=e}hasRecentUserInteraction(){return Date.now()-this._lastUserInteractionAt<this._userIntentWindowMs}isProtectingPosition(){return!this.enabled||this.navigationActive||this.hasRecentUserInteraction()?!1:!!this.siteAdapter?.isGenerating?.()}startScrollListener(){const e=()=>{const n=this.getCurrentScrollTop();if(!this.enabled){this.lastScrollTop=n,this.lockedScrollTop=n;return}if(this._isUpdatingScroll||Date.now()-this._lastProgrammaticFixAt<80){this.lastScrollTop=n,this.lockedScrollTop=n;return}if(!this.isProtectingPosition()){this.lastScrollTop=n,this.lockedScrollTop=n;return}if(n>this.lockedScrollTop+this._scrollJumpThreshold){this.scheduleScrollCorrection(this.lockedScrollTop);return}this.lastScrollTop=n},r=n=>{if(this.enabled&&!(n.type==="keydown"&&!["ArrowUp","ArrowDown","PageUp","PageDown","Home","End","Space"].includes(n.key))){if(n.type==="touchmove"&&n.touches&&n.touches.length){const a=n.touches[0].clientY;if(this._lastTouchY!=null&&Math.abs(a-this._lastTouchY)<3)return;this._lastTouchY=a}this.markUserInteraction()}};this.onScrollHandlerOptions={passive:!0,capture:!0},window.addEventListener("scroll",e,this.onScrollHandlerOptions),this.onScrollHandler=e,this._userInputHandler=r,window.addEventListener("wheel",r,{passive:!0,capture:!0}),window.addEventListener("touchstart",r,{passive:!0,capture:!0}),window.addEventListener("touchmove",r,{passive:!0,capture:!0}),window.addEventListener("pointerdown",r,{passive:!0,capture:!0}),window.addEventListener("mousedown",r,{passive:!0,capture:!0}),window.addEventListener("keydown",r,{capture:!0}),this.refreshContainerListener()}stopScrollListener(){this.onScrollHandler&&(window.removeEventListener("scroll",this.onScrollHandler,this.onScrollHandlerOptions||{capture:!0}),this.listeningContainer&&(this.listeningContainer.removeEventListener("scroll",this.onScrollHandler),this.listeningContainer=null),this.onScrollHandler=null,this.onScrollHandlerOptions=null),this._userInputHandler&&(window.removeEventListener("wheel",this._userInputHandler,{capture:!0}),window.removeEventListener("touchstart",this._userInputHandler,{capture:!0}),window.removeEventListener("touchmove",this._userInputHandler,{capture:!0}),window.removeEventListener("pointerdown",this._userInputHandler,{capture:!0}),window.removeEventListener("mousedown",this._userInputHandler,{capture:!0}),window.removeEventListener("keydown",this._userInputHandler,{capture:!0}),this._userInputHandler=null),this._lastTouchY=null}hasNewResponseContent(e){let r,n=0;for(const a of e)if(!(!a.addedNodes.length||se(a.target))){if(++n>10)break;for(let o=0;o<Math.min(a.addedNodes.length,5);o++){const i=a.addedNodes[o];if(!(i.nodeType!==1||se(i))){if(r||(r=this.getResponseContainer()),!r)return!1;if(r.contains(i))return!0}}}return!1}startObserver(){const e=a=>{this.enabled&&this.hasNewResponseContent(a)&&(this._debounceTimer&&clearTimeout(this._debounceTimer),this._debounceTimer=setTimeout(()=>{this._updateScrollPosition()},40))};this.observer=new MutationObserver(e);const n=this.getResponseContainer()||document.body;this.observer.observe(n,{childList:!0,subtree:!0}),this.cleanupInterval=setInterval(()=>{this.enabled&&(this.refreshContainerListener(),this._checkAndFixScroll())},1500)}scheduleScrollCorrection(e){this.enabled&&(this._correctionRaf&&cancelAnimationFrame(this._correctionRaf),this._pendingScrollUpdate=!0,this._correctionRaf=requestAnimationFrame(()=>{this._pendingScrollUpdate=!1,this._correctionRaf=null,this.applyScrollCorrection(e)}))}applyScrollCorrection(e){const r=this.getScrollContainer();if(!(!r||!this.isProtectingPosition())&&!this._isUpdatingScroll)try{this._isUpdatingScroll=!0,typeof r.scrollTo=="function"?r.scrollTo({top:e,behavior:"instant"}):r.scrollTop=e,this._lastProgrammaticFixAt=Date.now(),this.lastScrollTop=e,this.lockedScrollTop=e}catch(n){console.warn("[ChatGPT Helper] \u4FEE\u6B63\u6EDA\u52A8\u4F4D\u7F6E\u5931\u8D25:",n)}finally{setTimeout(()=>{this._isUpdatingScroll=!1},0)}}_updateScrollPosition(){if(this._isUpdatingScroll)return;const e=this.getScrollContainer();if(!e)return;const r=e.scrollTop;if(!this.isProtectingPosition()){this.lastScrollTop=r,this.lockedScrollTop=r;return}if(r>this.lockedScrollTop+this._scrollJumpThreshold){this.scheduleScrollCorrection(this.lockedScrollTop);return}this.lastScrollTop=r}_checkAndFixScroll(){if(this._isUpdatingScroll)return;const e=this.getScrollContainer();if(!e)return;const r=e.scrollTop;if(!this.isProtectingPosition()){this.lastScrollTop=r,this.lockedScrollTop=r;return}if(r>this.lockedScrollTop+this._scrollJumpThreshold){this.scheduleScrollCorrection(this.lockedScrollTop);return}this.lastScrollTop=r}stopObserver(){this.observer&&(this.observer.disconnect(),this.observer=null),this.cleanupInterval&&(clearInterval(this.cleanupInterval),this.cleanupInterval=null),this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._debounceTimer&&(clearTimeout(this._debounceTimer),this._debounceTimer=null),this._throttleTimer&&(clearTimeout(this._throttleTimer),this._throttleTimer=null),this._correctionRaf&&(cancelAnimationFrame(this._correctionRaf),this._correctionRaf=null),this._isUpdatingScroll=!1,this._pendingScrollUpdate=!1}startAutoScroll(){if(this.autoScrollObserver&&this.stopAutoScroll(),this.enabled)return;let e=null,r=0;const n=200;this.autoScrollObserver=new MutationObserver(i=>{this.enabled||Date.now()-r<n||this.hasNewResponseContent(i)&&(e&&clearTimeout(e),e=setTimeout(()=>{if(this.siteAdapter?.isGenerating?.()){const h=this.getScrollContainer();if(!h)return;if(h.scrollHeight-h.scrollTop-h.clientHeight<=100){const c=Math.max(0,h.scrollHeight-h.clientHeight);try{h.scrollTo({top:c,behavior:"smooth"})}catch{h.scrollTop!==void 0&&(h.scrollTop=c)}r=Date.now()}}},100))});const a=this.getResponseContainer(),o=a||document.body;this.autoScrollObserver.observe(o,{childList:!0,subtree:!!a})}stopAutoScroll(){this.autoScrollObserver&&(this.autoScrollObserver.disconnect(),this.autoScrollObserver=null)}}class wr{constructor(e,r){this.siteAdapter=e,this.widthConfig=r,this.styleElement=null}apply(){if(this.styleElement&&(this.styleElement.remove(),this.styleElement=null),this.widthConfig&&this.widthConfig.enabled){const e=this.generateCSS();this.styleElement=document.createElement("style"),this.styleElement.id="chatgpt-helper-width-styles",this.styleElement.textContent=e,document.head.appendChild(this.styleElement)}}generateCSS(){const e=`${this.widthConfig.value}${this.widthConfig.unit}`;return["main",'[role="main"]','div[class*="flex"][class*="flex-col"]'].map(n=>`${n} { max-width: ${e} !important; margin-left: auto !important; margin-right: auto !important; }`).join(`
`)}updateConfig(e){this.widthConfig=e,this.apply()}}class kr{constructor(e){this.config=e,this.container=e.container,this.settings=e.settings,this.siteAdapter=e.siteAdapter,this.onSettingsChange=e.onSettingsChange,this.onJumpBefore=e.onJumpBefore,this.t=e.i18n||(r=>r),this.state={tree:null,treeKey:"",minLevel:1,expandLevel:this.settings.outline?.maxLevel??6,includeUserQueries:this.settings.outline?.showUserQueries??!1,levelCounts:{},isAllExpanded:!1,rawOutline:[],searchQuery:"",searchLevelManual:!1,searchResults:null,preSearchState:null},this.observer=null,this.updateDebounceTimer=null,this.isActive=!1,this.syncScrollHandler=null,this.syncScrollThrottleTimer=null,this.currentHighlightedItem=null,this.init()}init(){this.createUI(),this.updateAutoUpdateState()}setActive(e){!e&&this.navigationTarget&&(this.navigationTarget.settledTop==null&&this.config.cancelNavigation?.(),this.navigationTarget=null),this.isActive=e,this.destroyed=!1,this.updateAutoUpdateState(),this.updateSyncScrollState()}updateAutoUpdateState(){this.settings.outline?.enabled&&this.settings.outline?.autoUpdate&&this.isActive?this.startObserver():this.stopObserver()}updateSyncScrollState(){this.settings.outline?.enabled&&this.settings.outline?.syncScroll&&this.isActive?this.startSyncScroll():this.stopSyncScroll()}startSyncScroll(){const e=this.siteAdapter?.getScrollContainer?.(),r=e===document.scrollingElement?document:e;r===this.syncScrollTarget&&this.syncScrollHandler||(this.stopSyncScroll(),r&&(this.syncScrollTarget=r,this.syncScrollHandler=()=>{this.state.searchQuery||this.syncScrollThrottleTimer||(this.syncScrollThrottleTimer=setTimeout(()=>{this.syncScrollThrottleTimer=null,this.isActive&&this.handleSyncScroll()},100))},r.addEventListener("scroll",this.syncScrollHandler,{passive:!0}),this.handleSyncScroll()))}stopSyncScroll(){this.syncScrollTarget?.removeEventListener("scroll",this.syncScrollHandler),this.syncScrollTarget=null,this.syncScrollHandler=null,clearTimeout(this.syncScrollThrottleTimer),this.syncScrollThrottleTimer=null,this.currentHighlightedItem?.classList.remove("sync-highlight"),this.currentHighlightedItem?.removeAttribute("aria-current"),this.currentHighlightedItem=null}getCurrentItem(){const e=this.siteAdapter?.getScrollContainer?.();if(!e||!this.state.tree?.length)return null;const r=Nt(e,this.siteAdapter.getChatContainer());if(this.navigationTarget){const{id:i,settledTop:s}=this.navigationTarget;if(s==null||Math.abs(e.scrollTop-s)<3){const l=this.findItem(i);if(l)return l}this.navigationTarget=null}let n=null,a=null;const o=i=>i.forEach(s=>{s.element?.isConnected&&(s.element.getBoundingClientRect().top<=r+2?n=s:a||(a=s)),o(s.children)});return o(this.state.tree),n||a}findItem(e){const r=n=>{for(const a of n||[]){if(a.id===e)return a;const o=r(a.children);if(o)return o}return null};return r(this.state.tree)}handleSyncScroll(e=this.getCurrentItem()){if(!e)return;this.currentHighlightedItem&&(this.currentHighlightedItem.classList.remove("sync-highlight"),this.currentHighlightedItem.removeAttribute("aria-current"));const r=this.container.querySelector("#outline-list");if(!r)return;let n=r.querySelector(`.outline-item[data-index="${e.index}"]`);if(!n)return;if(n.classList.contains("outline-hidden")){let o=n.previousElementSibling;for(;o;){if(o.classList.contains("outline-item")&&!o.classList.contains("outline-hidden")){const i=parseInt(o.dataset.level,10),s=parseInt(n.dataset.level,10);if(i<s){n=o;break}}o=o.previousElementSibling}if(n.classList.contains("outline-hidden"))return}n.classList.add("sync-highlight"),n.setAttribute("aria-current","location"),this.currentHighlightedItem=n;const a=this.container.querySelector("#outline-list-wrapper");if(a){const o=a.getBoundingClientRect(),i=n.getBoundingClientRect();if(i.top<o.top||i.bottom>o.bottom){const s=i.top-o.top-o.height/2+i.height/2;a.scrollBy({top:s,behavior:"smooth"})}}}startObserver(){if(this.observer)return;const e='main, [role="main"], [data-message-author-role], [data-testid^="conversation-turn-"]',r="[data-turn-key], [data-message-id], [data-message-author-role], [data-content-search-unit-key], [data-chatgpt-search-unit-key], [data-chatgpt-selection-message-id], [data-user-message-bubble]",n=a=>a?.closest?.("#chatgpt-helper-right, [data-gh-owned]");this.observer=new MutationObserver(a=>{let o=!1;for(const i of a){const s=i.target.nodeType===1?i.target:i.target.parentElement;if(se(s)||n(s))continue;const l=[...i.addedNodes,...i.removedNodes];if(!(!s?.closest(e)&&!l.some(h=>h.nodeType===1&&!n(h)&&(h.matches(e)||h.querySelector(e))))&&(o=!0,i.type==="attributes"||l.some(h=>h.nodeType===1&&(h.matches(r)||h.querySelector(r))))){this.triggerAutoUpdate(!0);return}}o&&this.triggerAutoUpdate()}),this.observer.observe(document.body,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["data-message-id","data-chatgpt-selection-message-id","data-turn-key","data-content-search-unit-key","data-chatgpt-search-unit-key","data-message-author-role"]})}stopObserver(){this.observer&&(this.observer.disconnect(),this.observer=null),this.updateDebounceTimer&&(clearTimeout(this.updateDebounceTimer),this.updateDebounceTimer=null)}destroy(){this.destroyed=!0,this.isActive=!1,clearTimeout(this.searchDebounceTimer),this.stopObserver(),this.stopSyncScroll()}triggerAutoUpdate(e=!1){if(!this.isActive||this.destroyed)return;const r=Math.max(250,Math.min(1e4,(this.settings.outline?.updateInterval??1)*1e3));e&&!this.windowUpdateQueued&&(clearTimeout(this.updateDebounceTimer),this.updateDebounceTimer=null,this.windowUpdateQueued=!0),this.updateDebounceTimer||(this.updateDebounceTimer=setTimeout(()=>{this.executeAutoUpdate()},e?0:r))}executeAutoUpdate(){this.windowUpdateQueued=!1,this.updateDebounceTimer&&(clearTimeout(this.updateDebounceTimer),this.updateDebounceTimer=null),!(!this.isActive||this.destroyed)&&(this.config.onAutoUpdate?this.config.onAutoUpdate():window.dispatchEvent(new CustomEvent("chatgpt-helper-outline-auto-refresh")))}createUI(){clearTimeout(this.searchDebounceTimer),this.renderedTreeKey=null,ce(this.container);const e=d("div",{className:"outline-content"}),r=d("div",{className:"outline-fixed-toolbar"}),n=d("div",{className:"outline-toolbar-row"}),a=()=>{const L=document.createElementNS("http://www.w3.org/2000/svg","svg");L.setAttribute("viewBox","0 0 16 16"),L.setAttribute("fill","none"),L.setAttribute("stroke","currentColor"),L.setAttribute("stroke-width","2"),L.style.width="14px",L.style.height="14px";const F=document.createElementNS("http://www.w3.org/2000/svg","circle");F.setAttribute("cx","8"),F.setAttribute("cy","8"),F.setAttribute("r","6.5"),L.appendChild(F);const R=document.createElementNS("http://www.w3.org/2000/svg","line");R.setAttribute("x1","4"),R.setAttribute("y1","8"),R.setAttribute("x2","12"),R.setAttribute("y2","8"),L.appendChild(R);const H=document.createElementNS("http://www.w3.org/2000/svg","line");return H.setAttribute("x1","8"),H.setAttribute("y1","4"),H.setAttribute("x2","8"),H.setAttribute("y2","12"),L.appendChild(H),L},o=()=>{const L=document.createElementNS("http://www.w3.org/2000/svg","svg");L.setAttribute("viewBox","0 0 16 16"),L.setAttribute("fill","none"),L.setAttribute("stroke","currentColor"),L.setAttribute("stroke-width","2"),L.style.width="14px",L.style.height="14px";const F=document.createElementNS("http://www.w3.org/2000/svg","circle");F.setAttribute("cx","8"),F.setAttribute("cy","8"),F.setAttribute("r","6.5"),L.appendChild(F);const R=document.createElementNS("http://www.w3.org/2000/svg","line");return R.setAttribute("x1","4"),R.setAttribute("y1","8"),R.setAttribute("x2","12"),R.setAttribute("y2","8"),L.appendChild(R),L};this._createExpandIcon=a,this._createCollapseIcon=o;const i=this.settings.outline?.showUserQueries??!1,s=i?this.t("outlineHideUserQueriesTooltip")||"\u9690\u85CF\u7528\u6237\u63D0\u95EE":this.t("outlineShowUserQueriesTooltip")||"\u663E\u793A\u7528\u6237\u63D0\u95EE",l=d("button",{className:"outline-toolbar-btn"+(i?" active":""),id:"outline-group-btn",title:s},"\u{1F64B}");l.addEventListener("click",()=>this.toggleGroupMode()),n.appendChild(l);const h=d("button",{className:"outline-toolbar-btn",id:"outline-expand-btn",title:this.t("outlineExpandAll")||"\u5C55\u5F00\u5168\u90E8"});h.appendChild(a()),h.addEventListener("click",()=>this.toggleExpandAll()),n.appendChild(h);const p=d("button",{className:"outline-toolbar-btn",id:"outline-locate-btn",title:this.t("outlineLocateCurrent")||"\u5B9A\u4F4D\u5F53\u524D\u4F4D\u7F6E"}),c=document.createElementNS("http://www.w3.org/2000/svg","svg");c.setAttribute("viewBox","0 0 18 18"),c.setAttribute("fill","none"),c.setAttribute("stroke","currentColor"),c.setAttribute("stroke-width","2"),c.setAttribute("stroke-linecap","round"),c.setAttribute("stroke-linejoin","round"),c.style.width="18px",c.style.height="18px";const u=document.createElementNS("http://www.w3.org/2000/svg","circle");u.setAttribute("cx","9"),u.setAttribute("cy","9"),u.setAttribute("r","4.5"),c.appendChild(u);const g=document.createElementNS("http://www.w3.org/2000/svg","line");g.setAttribute("x1","9"),g.setAttribute("y1","1"),g.setAttribute("x2","9"),g.setAttribute("y2","3.5"),c.appendChild(g);const k=document.createElementNS("http://www.w3.org/2000/svg","line");k.setAttribute("x1","9"),k.setAttribute("y1","14.5"),k.setAttribute("x2","9"),k.setAttribute("y2","17"),c.appendChild(k);const b=document.createElementNS("http://www.w3.org/2000/svg","line");b.setAttribute("x1","1"),b.setAttribute("y1","9"),b.setAttribute("x2","3.5"),b.setAttribute("y2","9"),c.appendChild(b);const T=document.createElementNS("http://www.w3.org/2000/svg","line");T.setAttribute("x1","14.5"),T.setAttribute("y1","9"),T.setAttribute("x2","17"),T.setAttribute("y2","9"),c.appendChild(T),p.appendChild(c),p.addEventListener("click",()=>this.locateCurrentPosition()),n.appendChild(p);const y=d("button",{className:"outline-toolbar-btn",id:"outline-scroll-btn",title:this.t("outlineScrollBottom")||"\u6EDA\u52A8\u5230\u5E95\u90E8"});y.appendChild(j("arrowDown",{size:14})),y.addEventListener("click",()=>this.scrollList()),n.appendChild(y);const M=d("div",{className:"outline-search-wrapper"}),x=d("input",{type:"text",className:"outline-search-input",placeholder:this.t("outlineSearch")||"\u641C\u7D22\u5927\u7EB2...",value:this.state.searchQuery}),I=d("button",{className:"outline-search-clear"+(this.state.searchQuery?"":" hidden"),title:this.t("clear")||"\u6E05\u9664"},"\xD7");x.addEventListener("input",L=>{const F=L.target.value;I.classList.toggle("hidden",!F),clearTimeout(this.searchDebounceTimer),this.searchDebounceTimer=setTimeout(()=>{this.handleSearch(F.trim())},300)}),x.addEventListener("keydown",L=>{L.key==="Escape"&&(x.value="",I.classList.add("hidden"),clearTimeout(this.searchDebounceTimer),this.handleSearch(""),x.blur())}),I.addEventListener("click",()=>{x.value="",I.classList.add("hidden"),clearTimeout(this.searchDebounceTimer),this.handleSearch(""),x.focus()}),M.appendChild(x),M.appendChild(I),n.appendChild(M),r.appendChild(n);const q=d("div",{className:"outline-toolbar-row"}),w=d("div",{className:"outline-level-slider-container"}),N=d("div",{className:"outline-level-dots",id:"outline-level-dots"}),D=d("div",{className:"outline-level-line"}),v=d("div",{className:"outline-level-progress",id:"outline-level-progress"});D.appendChild(v),N.appendChild(D);for(let L=0;L<=6;L++){const F=d("div",{className:`outline-level-dot ${L<=this.state.expandLevel?"active":""}`,"data-level":L}),R=d("div",{className:"outline-level-dot-tooltip"});R.textContent=L===0?"\u2296":`H${L}`,F.appendChild(R),F.addEventListener("click",()=>this.setLevel(L)),N.appendChild(F)}w.appendChild(N),q.appendChild(w),r.appendChild(q),e.appendChild(r);const E=d("div",{className:"outline-result-bar hidden",id:"outline-result-bar"});e.appendChild(E);const C=d("div",{className:"outline-list-wrapper",id:"outline-list-wrapper"}),A=d("div",{className:"outline-list",id:"outline-list"});C.appendChild(A),e.appendChild(C),this.container.appendChild(e)}update(e=[]){if(!this.container.querySelector("#outline-list"))return;this.state.rawOutline=e,this.state.includeUserQueries=this.settings.outline?.showUserQueries??!1;const n=JSON.stringify(e.map(({id:l,level:h,text:p,isUserQuery:c})=>[l,h,p,c]));if(n===this.state.treeKey&&this.state.tree){const l=new Map(e.map(p=>[p.id,p])),h=p=>p.forEach(c=>{const u=l.get(c.id);u&&Object.assign(c,u),h(c.children)});h(this.state.tree),this.renderedTreeKey!==n&&this.refreshCurrent();return}const a={};this.state.tree&&this.captureTreeState(this.state.tree,a);const o=e.filter(l=>!l.isUserQuery).map(l=>l.level);this.state.minLevel=o.length?Math.min(...o):1,this.state.tree=this.buildTree(e,this.state.minLevel),this.state.treeKey=n,this.state.levelCounts={};const i=l=>l.forEach(h=>{this.state.levelCounts[h.relativeLevel]=(this.state.levelCounts[h.relativeLevel]||0)+1,i(h.children)});i(this.state.tree),this.updateTooltips();const s=Math.max(this.state.includeUserQueries?0:1,this.state.expandLevel??6);this.initializeCollapsedState(this.state.tree,s),this.restoreTreeState(this.state.tree,a),this.state.searchQuery&&this.performSearch(this.state.searchQuery),this.refreshCurrent()}buildTree(e,r){const n=[],a=[],o=new Map;e.filter(l=>!l.isUserQuery).forEach(l=>{o.set(l.messageId,Math.min(o.get(l.messageId)??6,l.level))});let i,s=0;return e.forEach((l,h)=>{const p=l.isUserQuery?0:l.level-(o.get(l.messageId)??r)+1;if(l.messageId!==i){const u=a.find(g=>g.isUserQuery);a.length=0,u&&!l.isUserQuery&&a.push(u),i=l.messageId}const c={...l,questionNumber:l.isUserQuery?++s:null,relativeLevel:p,index:h,children:[],collapsed:!1,forceExpanded:!1};for(;a.length>0&&a[a.length-1].relativeLevel>=p;)a.pop();a.length===0?n.push(c):a[a.length-1].children.push(c),a.push(c)}),n}initializeCollapsedState(e,r){e.forEach(n=>{if(n.forceExpanded===void 0&&(n.forceExpanded=!1),n.children&&n.children.length>0){const a=n.children.every(o=>o.relativeLevel>r);n.collapsed=a,this.initializeCollapsedState(n.children,r)}else n.collapsed=!1})}captureTreeState(e,r){e.forEach(n=>{const a=n.id||`${n.index}_${n.level}_${n.text}`,o=n.children&&n.children.length>0;r[a]={collapsed:n.collapsed,forceExpanded:n.forceExpanded,hadChildren:o},o&&this.captureTreeState(n.children,r)})}restoreTreeState(e,r){e.forEach(n=>{const a=n.id||`${n.index}_${n.level}_${n.text}`,o=r[a];if(o){const i=n.children&&n.children.length>0;(o.hadChildren||!i)&&(n.collapsed=o.collapsed),o.forceExpanded!==void 0&&(n.forceExpanded=o.forceExpanded)}n.children&&n.children.length>0&&this.restoreTreeState(n.children,r)})}clearForceExpandedState(e,r){e.forEach(n=>{if(n.forceExpanded=!1,n.children&&n.children.length>0){const a=n.children.every(o=>o.relativeLevel>r);n.collapsed=a,this.clearForceExpandedState(n.children,r)}else n.collapsed=!1})}refreshCurrent(){const e=this.container.querySelector("#outline-list");if(this.state.tree&&e){if(ce(e),this.renderedTreeKey=this.state.treeKey,!this.state.tree.length){e.appendChild(d("div",{className:"outline-empty",role:"status"},this.t("outlineNoContent")));return}let r;this.state.searchQuery&&!this.state.searchLevelManual?r=100:r=this.state.expandLevel??6;const n=this.state.includeUserQueries?0:1;r<n&&(r=n),this.renderItems(e,this.state.tree,this.state.minLevel,r),this.isActive&&this.handleSyncScroll();const a=s=>s.some(l=>l.children.length&&(l.collapsed||a(l.children))),o=Math.max(1,...Object.keys(this.state.levelCounts).map(Number));this.state.isAllExpanded=r>=o&&!a(this.state.tree);const i=this.container.querySelector("#outline-expand-btn");i&&(i.title=this.t(this.state.isAllExpanded?"outlineCollapseAll":"outlineExpandAll"),i.setAttribute("aria-label",i.title),i.replaceChildren(this.state.isAllExpanded?this._createCollapseIcon():this._createExpandIcon()))}}renderItems(e,r,n,a,o=!1,i=!1){const s=this.state.includeUserQueries?0:1;r.forEach(l=>{const h=l.children&&l.children.length>0,p=l.relativeLevel===s;let c;const u=l.relativeLevel<=a||i;if(p)this.state.searchQuery?c=l.isMatch||l.hasMatchedDescendant:c=!0;else{const x=!this.state.searchQuery||l.isMatch||l.hasMatchedDescendant||i;this.state.searchQuery&&!this.state.searchLevelManual?c=x&&!o:this.state.searchQuery&&this.state.searchLevelManual?c=x&&u&&!o:c=u&&!o}o&&(c=!1);let k=`outline-item outline-level-${l.relativeLevel}`;l.isUserQuery&&(k+=" user-query-node");const b=d("div",{className:k,role:"button",tabIndex:0,"aria-label":l.text,"data-index":l.index,"data-outline-id":l.id,"data-level":l.relativeLevel});b.addEventListener("keydown",x=>{x.target===b&&(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),b.click())});const T=h&&!l.collapsed,y=d("span",{className:`outline-item-toggle ${h?T?"expanded":"":"invisible"}`,role:"button",tabIndex:h?0:-1,"aria-label":this.t(T?"outlineCollapseAll":"outlineExpandAll"),"aria-expanded":String(T)},"\u25B8");if(h&&(y.addEventListener("keydown",x=>{(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),x.stopPropagation(),y.click())}),y.addEventListener("click",x=>{x.stopPropagation(),x.preventDefault(),l.collapsed=!l.collapsed,l.collapsed||(l.forceExpanded=!0),y.classList.toggle("expanded",!l.collapsed),this.refreshCurrent()})),b.appendChild(y),l.isUserQuery){const x=d("span",{className:"user-query-badge"}),I=d("span",{className:"user-query-badge-icon"});I.appendChild(j("message",{size:12}));const q=d("span",{className:"user-query-badge-number"},`${l.questionNumber}`);x.appendChild(I),x.appendChild(q),b.appendChild(x)}const M=d("span",{className:"outline-item-text"});if(this.state.searchQuery&&l.isMatch)try{const x=this.state.searchQuery,I=x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),q=new RegExp(`(${I})`,"gi"),w=l.text.split(q);ce(M),w.forEach(N=>{if(N.toLowerCase()===x.toLowerCase()){const D=document.createElement("mark");D.textContent=N,D.style.backgroundColor="rgba(255, 235, 59, 0.5)",D.style.color="inherit",D.style.padding="0",D.style.borderRadius="2px",M.appendChild(D)}else M.appendChild(document.createTextNode(N))})}catch{M.textContent=l.text,M.title=l.text}else M.textContent=l.text,M.title=l.text;if(b.appendChild(M),l.isUserQuery){const x=d("span",{className:"outline-item-copy-btn"});x.title="Copy";const I=()=>{const w=document.createElementNS("http://www.w3.org/2000/svg","svg");w.setAttribute("viewBox","0 0 24 24"),w.setAttribute("fill","none"),w.setAttribute("stroke","currentColor"),w.setAttribute("stroke-width","2"),w.setAttribute("stroke-linecap","round"),w.setAttribute("stroke-linejoin","round"),w.style.width="14px",w.style.height="14px";const N=document.createElementNS("http://www.w3.org/2000/svg","rect");N.setAttribute("x","9"),N.setAttribute("y","9"),N.setAttribute("width","13"),N.setAttribute("height","13"),N.setAttribute("rx","2"),N.setAttribute("ry","2");const D=document.createElementNS("http://www.w3.org/2000/svg","path");return D.setAttribute("d","M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"),w.appendChild(N),w.appendChild(D),w},q=()=>{const w=document.createElementNS("http://www.w3.org/2000/svg","svg");w.setAttribute("viewBox","0 0 24 24"),w.setAttribute("fill","none"),w.setAttribute("stroke","#10b981"),w.setAttribute("stroke-width","2"),w.setAttribute("stroke-linecap","round"),w.setAttribute("stroke-linejoin","round"),w.style.width="14px",w.style.height="14px";const N=document.createElementNS("http://www.w3.org/2000/svg","polyline");return N.setAttribute("points","20 6 9 17 4 12"),w.appendChild(N),w};x.appendChild(I()),x.addEventListener("click",async w=>{w.stopPropagation();try{let N=l.text;l.isTruncated&&l.element&&l.element.isConnected&&(N=this.siteAdapter&&this.siteAdapter.extractUserQueryText?this.siteAdapter.extractUserQueryText(l.element):l.text,N||(N=l.text)),await navigator.clipboard.writeText(N),x.replaceChildren(q()),setTimeout(()=>{x.replaceChildren(I())},1500)}catch(N){console.error("Failed to copy: ",N)}}),b.appendChild(x)}if(b.addEventListener("click",x=>{if(x.target.closest(".outline-item-toggle, .outline-item-copy-btn"))return;const I=this.findItem(l.id)||l;this.onJumpBefore?.();const q={id:l.id,settledTop:null};this.navigationTarget=q,this.handleSyncScroll(I),this.config.onNavigate(I,({cancelled:w,top:N,element:D})=>{if(!(this.navigationTarget!==q||this.destroyed)){if(w){this.navigationTarget=null,this.settings.outline?.syncScroll&&this.handleSyncScroll();return}q.settledTop=N,this.handleSyncScroll(this.findItem(q.id)),D.classList.add("outline-highlight"),setTimeout(()=>D.classList.remove("outline-highlight"),2e3)}})}),c||(b.tabIndex=-1,b.classList.add("outline-hidden")),e.appendChild(b),h){const x=l.collapsed||o;this.renderItems(e,l.children,n,a,x,l.forceExpanded||i)}})}handleSearch(e){if(!e){this.state.searchQuery="",this.state.searchResults=null,this.state.searchLevelManual=!1;const r=this.container.querySelector("#outline-result-bar");if(r&&r.classList.add("hidden"),this.state.tree){const n=this.state.expandLevel??6;this.clearForceExpandedState(this.state.tree,n),this.state.preSearchState&&(this.restoreTreeState(this.state.tree,this.state.preSearchState),this.state.preSearchState=null)}this.refreshCurrent();return}!this.state.searchQuery&&this.state.tree&&(this.state.preSearchState={},this.captureTreeState(this.state.tree,this.state.preSearchState),this.clearForceExpandedState(this.state.tree,0)),this.state.searchQuery=e,this.state.searchLevelManual=!1,this.performSearch(e),this.refreshCurrent()}performSearch(e,r=!0){if(!this.state.tree)return;const n=s=>s.toLowerCase(),a=n(e);let o=0;const i=s=>{let l=!1;return s.forEach(h=>{const p=n(h.text).includes(a);if(p&&o++,h.isMatch=p,h.children&&h.children.length>0){const c=i(h.children);h.hasMatchedDescendant=c}else h.hasMatchedDescendant=!1;h.hasMatchedDescendant&&(h.collapsed=!1),(p||h.hasMatchedDescendant)&&(l=!0)}),l};if(i(this.state.tree),r){const s=this.container.querySelector("#outline-result-bar");s&&(s.textContent=`${o} ${this.t("outlineSearchResult")||"\u4E2A\u7ED3\u679C"}`,s.classList.remove("hidden"))}}toggleGroupMode(){const e=this.container.querySelector("#outline-group-btn");this.settings.outline&&(this.settings.outline.showUserQueries=!this.settings.outline.showUserQueries,this.state.includeUserQueries=this.settings.outline.showUserQueries,e&&(e.classList.toggle("active",this.settings.outline.showUserQueries),this.settings.outline.showUserQueries?e.title=this.t("outlineHideUserQueriesTooltip")||"\u9690\u85CF\u7528\u6237\u63D0\u95EE":e.title=this.t("outlineShowUserQueriesTooltip")||"\u663E\u793A\u7528\u6237\u63D0\u95EE"),this.onSettingsChange&&this.onSettingsChange({showUserQueries:this.settings.outline.showUserQueries}),this.config.onAutoUpdate?this.config.onAutoUpdate():window.dispatchEvent(new CustomEvent("chatgpt-helper-outline-auto-refresh")))}toggleExpandAll(){if(this.container.querySelector("#outline-expand-btn"))if(this.state.isAllExpanded){const r=this.settings.outline?.showUserQueries?0:1;this.setLevel(r)}else{const n=this.state.levelCounts&&Object.keys(this.state.levelCounts).length>0?Math.max(...Object.keys(this.state.levelCounts).map(Number),1):6;this.setLevel(n)}}locateCurrentPosition(){if(!this.state.tree||this.state.tree.length===0||!this.siteAdapter)return;if(this.state.searchQuery){this.handleSearch("");const l=this.container.querySelector(".outline-search-input"),h=this.container.querySelector(".outline-search-clear");l&&(l.value=""),h&&h.classList.add("hidden")}let e=this.getCurrentItem();if(!e)return;const r=(l,h,p=[])=>{for(const c of l){const u=[...p,c];if(c.index===h)return u;if(c.children&&c.children.length>0){const g=r(c.children,h,u);if(g)return g}}return null},n=r(this.state.tree,e.index)||[e];let a=this.state.expandLevel??6;const o=this.state.includeUserQueries?0:1;a<o&&(a=o);let i=e;for(let l=n.length-1;l>=0;l--){const h=n[l];if(h.relativeLevel<=a&&!h.isUserQuery){i=h;break}}e=i;const s=(l,h,p=[])=>{for(const c of l){if(c.index===h)return p.forEach(u=>{u.collapsed=!1,u.forceExpanded=!0}),!0;if(c.children&&c.children.length>0&&s(c.children,h,[...p,c]))return!0}return!1};s(this.state.tree,e.index),this.refreshCurrent(),setTimeout(()=>{const l=this.container.querySelector("#outline-list");if(!l)return;let h=l.querySelector(`.outline-item[data-index="${e.index}"]`);if(!h||h.classList.contains("outline-hidden")){const c=n&&n.length>0?[...n].reverse().map(u=>u.index):[e.index];for(const u of c){const g=l.querySelector(`.outline-item[data-index="${u}"]`);if(g&&!g.classList.contains("outline-hidden")){h=g;break}}}if(!h)return;const p=this.container.querySelector("#outline-list-wrapper");if(p){const c=p.getBoundingClientRect(),u=h.getBoundingClientRect(),g=u.top-c.top-c.height/2+u.height/2;p.scrollBy({top:g,behavior:"smooth"})}h.classList.add("highlight"),setTimeout(()=>h.classList.remove("highlight"),2e3)},50)}setLevel(e){this.state.expandLevel=e,this.state.tree&&this.clearForceExpandedState(this.state.tree,e),this.container.querySelectorAll(".outline-level-dot").forEach(s=>{const l=parseInt(s.dataset.level,10);s.classList.toggle("active",l<=e)});const n=this.container.querySelector("#outline-level-progress");n&&(n.style.width=`${e/6*100}%`),this.state.searchQuery&&(this.state.searchLevelManual=!0);const a=this.container.querySelector("#outline-expand-btn"),i=this.state.levelCounts&&Object.keys(this.state.levelCounts).length>0?Math.max(...Object.keys(this.state.levelCounts).map(Number),1):6;a&&(e>=i?(a.replaceChildren(this._createCollapseIcon?this._createCollapseIcon():document.createTextNode("\u2296")),a.title=this.t("outlineCollapseAll"),this.state.isAllExpanded=!0):(a.replaceChildren(this._createExpandIcon?this._createExpandIcon():document.createTextNode("\u2295")),a.title=this.t("outlineExpandAll"),this.state.isAllExpanded=!1)),this.refreshCurrent()}updateTooltips(){const e=this.container.querySelectorAll(".outline-level-dot"),r=this.settings.outline?.showUserQueries||!1;e.forEach(n=>{const a=parseInt(n.dataset.level,10),o=n.querySelector(".outline-level-dot-tooltip");if(o)if(a===0)o.textContent=r?this.t("outlineOnlyUserQueries")||"\u53EA\u663E\u793A\u7528\u6237\u63D0\u95EE":"\u2296";else{const i=this.state.levelCounts[a]||0;o.textContent=`H${a}: ${i}`}})}scrollList(){const e=this.container.querySelector("#outline-list-wrapper"),r=this.container.querySelector("#outline-scroll-btn");if(!e||!r)return;e.scrollTop+e.clientHeight>=e.scrollHeight-10?(e.scrollTo({top:0,behavior:"smooth"}),ke(r,"arrowDown",{size:14}),r.title=this.t("outlineScrollBottom")||"\u6EDA\u52A8\u5230\u5E95\u90E8"):(e.scrollTo({top:e.scrollHeight,behavior:"smooth"}),ke(r,"arrowUp",{size:14}),r.title=this.t("outlineScrollTop")||"\u6EDA\u52A8\u5230\u9876\u90E8")}}const zt="//",Cr=24,kn=9;function Rt(t){const e=String(t||"").replace(/^\s+/,"");if(!e.startsWith(zt))return null;const r=e.slice(zt.length);return r.startsWith("/")||/\s/.test(r)||r.length>Cr?null:{query:r}}class Sr{constructor(e={}){this.getPrompts=e.getPrompts||(()=>[]),this.isEnabled=e.isEnabled||(()=>!0),this.onInsert=e.onInsert||(()=>{}),this.getComposer=e.getComposer,this.insertPrompt=e.insertPrompt,this.t=e.t||(r=>r),this.menuEl=null,this.items=[],this.activeIndex=0,this.query="",this.composer=null,this.isOpen=!1,this.suppressedComposer=null,this._started=!1,this._suppressInput=!1}start(){this._started||(this._started=!0,this._onInput=e=>this.handleInput(e),this._onKeyDown=e=>this.handleKeyDown(e),this._onMouseDown=e=>this.handleMouseDown(e),this._onResize=()=>{this.isOpen&&this.positionMenu()},document.addEventListener("input",this._onInput,!0),document.addEventListener("keydown",this._onKeyDown,!0),document.addEventListener("mousedown",this._onMouseDown,!0),window.addEventListener("resize",this._onResize))}stop(){this._started&&(this._started=!1,document.removeEventListener("input",this._onInput,!0),document.removeEventListener("keydown",this._onKeyDown,!0),document.removeEventListener("mousedown",this._onMouseDown,!0),window.removeEventListener("resize",this._onResize),this.resetContext())}destroy(){this.stop(),this.menuEl&&this.menuEl.parentNode&&this.menuEl.parentNode.removeChild(this.menuEl),this.menuEl=null}getComposerTrigger(e){if(e.tagName==="TEXTAREA"||e.tagName==="INPUT")return Rt(e.value);const r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n="";for(let a=r.nextNode();a;a=r.nextNode()){const o=n?a.data:a.data.trimStart();if(n.length+o.length>zt.length+Cr||(n+=o,n&&!n.startsWith("/")))return null}return Rt(n)}handleInput(e){if(!this._started||e.isComposing||this._suppressInput||!this.isEnabled())return;const r=e.target;if(!r?.matches?.("textarea, [contenteditable]"))return;const n=this.getComposerTrigger(r);if(!n){r===this.suppressedComposer&&(this.suppressedComposer=null),r===this.composer&&this.close();return}r===this.suppressedComposer||r!==this.getComposer()||(this.composer=r,this.query=n.query,this.show())}handleKeyDown(e){if(this.isOpen&&!(e.isComposing||e.keyCode===229)){if(e.target!==this.composer||this.composer!==this.getComposer()){this.close();return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),e.stopPropagation(),this.items.length===0)return;const r=e.key==="ArrowDown"?1:-1;this.activeIndex=(this.activeIndex+r+this.items.length)%this.items.length,this.updateActiveItem();return}if(e.key==="Enter"||e.key==="Tab"){e.preventDefault(),e.stopPropagation(),this.insertActive();return}e.key==="Escape"&&(this.suppressedComposer=this.composer,this.close())}}handleMouseDown(e){this.isOpen&&(this.menuEl&&e.target&&this.menuEl.contains(e.target)||this.composer&&this.composer.contains&&this.composer.contains(e.target)||this.close())}filterPrompts(){const e=this.getPrompts()||[],r=this.query.toLowerCase();return e.filter(a=>{if(!a)return!1;const o=(a.title||"").toLowerCase(),i=(a.content||"").toLowerCase(),s=(a.category||"").toLowerCase();return r?o.includes(r)||i.includes(r)||s.includes(r):!0}).slice(0,kn)}show(){this.items=this.filterPrompts(),this.activeIndex=0,this.menuEl||(this.menuEl=this.buildMenu(),this.menuEl.id="chatgpt-helper-quick-menu",document.body.appendChild(this.menuEl)),this.menuEl.classList.add("open"),this.renderItems(),this.positionMenu(),this.isOpen=!0}close(){this.menuEl&&this.menuEl.classList.remove("open"),this.isOpen=!1,this.composer=null}resetContext(){this.close(),this.suppressedComposer=null}buildMenu(){const e=d("div",{className:"gh-quick-menu",role:"listbox","aria-label":"ChatGPT Helper prompts"}),r=d("div",{className:"gh-quick-menu-list"});e.appendChild(r);const n=d("div",{className:"gh-quick-menu-hint"},this.t("quickMenuHint"));return e.appendChild(n),e}renderItems(){const e=this.menuEl.querySelector(".gh-quick-menu-list");if(e){for(;e.firstChild;)e.firstChild.remove();if(this.items.length===0){const r=d("div",{className:"gh-quick-menu-empty"},this.t("quickMenuEmpty"));e.appendChild(r);return}this.items.forEach((r,n)=>{const a=kt(r.content),o=d("div",{className:`gh-quick-menu-item${n===this.activeIndex?" active":""}`,role:"option","aria-selected":String(n===this.activeIndex),"data-index":String(n)}),i=d("span",{className:"gh-quick-menu-item-icon"});i.appendChild(j("edit",{size:13})),o.appendChild(i);const s=d("div",{className:"gh-quick-menu-item-main"});s.appendChild(d("span",{className:"gh-quick-menu-item-title"},r.title||""));const l=d("span",{className:"gh-quick-menu-item-meta"});r.category&&l.appendChild(d("span",{className:"gh-quick-menu-item-category"},r.category)),a.length>0&&l.appendChild(d("span",{className:"gh-quick-menu-item-vars"},`${a.length} {{}}`)),s.appendChild(l),o.appendChild(s),o.addEventListener("mousedown",h=>{h.preventDefault(),h.stopPropagation()}),o.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation(),this.activeIndex=n,this.insertActive()}),o.addEventListener("mousemove",()=>{this.activeIndex!==n&&(this.activeIndex=n,this.updateActiveItem())}),e.appendChild(o)})}}updateActiveItem(){if(!this.menuEl)return;const e=this.menuEl.querySelectorAll(".gh-quick-menu-item");e.forEach((n,a)=>{const o=a===this.activeIndex;n.classList.toggle("active",o),n.setAttribute("aria-selected",String(o))});const r=e[this.activeIndex];r&&r.scrollIntoView&&r.scrollIntoView({block:"nearest"})}positionMenu(){if(!this.menuEl||!this.composer)return;const e=this.composer.getBoundingClientRect(),r=this.menuEl.getBoundingClientRect();let n=e.left;n+r.width>window.innerWidth-12&&(n=Math.max(12,window.innerWidth-r.width-12));let a=e.top-r.height-8;a<12&&(a=e.bottom+8),this.menuEl.style.left=`${Math.round(n)}px`,this.menuEl.style.top=`${Math.round(a)}px`}insertActive(){const e=this.items[this.activeIndex];if(!e)return;const r=this.composer;if(this.close(),!(!r||r!==this.getComposer()))try{this.onInsert(e,r)}catch(n){console.error("[ChatGPT Helper] \u5FEB\u901F\u83DC\u5355\u63D2\u5165\u5931\u8D25:",n)}}applyPrompt(e,r,n=!0){this._suppressInput=!0;try{return this.insertPrompt(e,{editor:r,replace:n})}finally{this._suppressInput=!1}}}const Tr=["data-latex","data-math","data-formula"],Ar=Tr.map(t=>`[${t}]`).join(", "),bt=`.katex, .katex-display, [data-d-component="math"], math, mjx-container, .MathJax, ${Ar}`,Cn="body, html, main, article, p, li, td, th, [data-message-author-role], [data-markdown-text-style], [data-content-search-unit-key]";function Sn(t){const e=t?.nodeType===1?t:t?.parentElement;if(!e?.closest||se(e)||e.closest("pre, code"))return null;const r=e.closest(".katex");if(r)return r;const n=e.closest(bt);if(!n)return null;const a=n.querySelectorAll(".katex");return a.length>1?null:a[0]||n}function Tn(t){let e=String(t||"").trim(),r;for(const[n,a,o]of[["$$","$$",!0],["\\[","\\]",!0],["\\(","\\)",!1],["$","$",!1]])if(e.length>n.length+a.length&&e.startsWith(n)&&e.endsWith(a)){const i=e.slice(0,-a.length).match(/\\+$/)?.[0].length||0;if(a==="$"&&i%2)continue;e=e.slice(n.length,-a.length).trim(),r=o;break}return{latex:e||null,display:r}}function _t(t){for(const e of Tr){const r=t.getAttribute(e);if(r?.trim())return r}return null}function Er(t){const e=Sn(t);if(!e)return null;const r=Array.from(e.querySelectorAll('annotation[encoding="application/x-tex" i], annotation[encoding="text/x-tex" i]')).map(s=>s.textContent).filter(s=>s?.trim());let n=r.length===1?r[0]:null;if(n||(n=_t(e)),!n&&r.length<=1){const s=Array.from(e.querySelectorAll(Ar)).map(_t).filter(Boolean);s.length===1&&(n=s[0])}for(let s=e.parentElement;!n&&s&&!s.matches(Cn)&&!(s.querySelectorAll(".katex").length>1);s=s.parentElement)n=_t(s);const a=Tn(n),o=e.matches("math")?e:e.querySelector("math"),i=!!(e.closest('.katex-display, [data-d-component="math"][data-d-block]')||o?.getAttribute("display")==="block"||a.display===!0);return{root:e,latex:a.latex,display:i}}function An(t){return t?.latex?t.display?`$$
${t.latex}
$$`:`$${t.latex}$`:null}function En(t){const e=[];let r="";function n(a){if(a.nodeType===Node.TEXT_NODE){r+=a.nodeValue;return}if(a.nodeType!==Node.ELEMENT_NODE)return;const{display:o,visibility:i}=getComputedStyle(a);if(o==="none"||i==="hidden")return;if(a.localName==="br"){r+=" ";return}if(a.matches(bt)){const l=Er(a);if(l?.root===a&&l.latex){e.push(r.replace(/\s+/g," "),`$${l.latex.replace(/[\r\n]+/g," ")}$`),r="";return}const h=l?.root===a&&a.querySelector(".katex-html");if(h){r+=h.innerText;return}}const s=!o.startsWith("inline")&&o!=="contents";s&&(r+=" "),a.querySelector(bt)?a.childNodes.forEach(n):r+=a.innerText??a.textContent,s&&(r+=" ")}return n(t),e.push(r.replace(/\s+/g," ")),e.join("").trim().replace(/\|/g,"\\|")}class Mr{constructor(e,r,n,a){this.settings=e,this.showToast=r||(()=>{}),this.t=n||(o=>o),this.formulaCopyInitialized=!1,this.tableCopyInitialized=!1,this.formulaDblClickHandler=null,this.adapter=a,this.tableScope=null,this.tableMain=null,this.tableButtons=new Map}initFormulaCopy(){if(this.formulaCopyInitialized)return;this.formulaCopyInitialized=!0;const e="chatgpt-helper-formula-copy-style";if(!document.getElementById(e)){const r=document.createElement("style");r.id=e,r.textContent=`
                :is(${bt}):not(pre *):not(code *):not([contenteditable="true"] *) {
                    cursor: copy;
                }
                .katex:hover, math:not(.katex *):hover,
                [data-latex]:not(:has(.katex)):hover,
                [data-math]:not(:has(.katex)):hover,
                [data-formula]:not(:has(.katex)):hover {
                    outline: 1px solid var(--gh-primary, #64748b);
                    outline-offset: 3px;
                    border-radius: 3px;
                }
            `,document.head.appendChild(r)}this.formulaDblClickHandler=async r=>{if(this.settings.formulaCopy?.enabled===!1)return;const n=Er(r.target);if(!n)return;r.preventDefault(),r.stopPropagation();const a=An(n);if(!a){this.showToast(this.t("formulaSourceUnavailable"));return}const o=await ut(a);this.showToast(this.t(o?"formulaCopied":"copyFailed"))},document.addEventListener("dblclick",this.formulaDblClickHandler,!0)}destroyFormulaCopy(){this.formulaCopyInitialized=!1;const e=document.getElementById("chatgpt-helper-formula-copy-style");e&&e.remove(),this.formulaDblClickHandler&&(document.removeEventListener("dblclick",this.formulaDblClickHandler,!0),this.formulaDblClickHandler=null)}initTableCopy(){this.tableCopyInitialized||(this.tableCopyInitialized=!0,this.refreshContext())}refreshContext(e=this.adapter.getChatContainer()){if(!this.tableCopyInitialized||e===this.tableMain||(this.releaseTableControls(),!e))return;const r=this.tableScope=new Be;this.tableMain=e,e.querySelectorAll("table").forEach(n=>this.injectTableButton(n)),r.observe(e,{childList:!0,subtree:!0},n=>{let a=!1;const o=new Set;for(const i of n)if(!(se(i.target)||Pt(i))){for(const s of i.addedNodes)s.nodeType!==1||se(s)||(s.matches("table")&&o.add(s),s.querySelectorAll("table").forEach(l=>o.add(l)));a||(a=Array.from(i.removedNodes).some(s=>s.nodeType===1&&(s.matches("table, .chatgpt-helper-table-copy-btn")||s.querySelector("table"))))}if(a)for(const[i,s]of this.tableButtons)e.contains(i)&&i.nextElementSibling===s||(this.tableButtons.delete(i),s.remove(),o.add(i));o.forEach(i=>this.injectTableButton(i))})}injectTableButton(e){if(!this.tableMain.contains(e)||se(e)||this.tableButtons.has(e))return;const r=this.t("copyAsMarkdown"),n=d("button",{className:"chatgpt-helper-table-copy-btn",type:"button",title:r,"aria-label":r,"data-gh-owned":"table-copy"});n.appendChild(j("list",{size:14}));const a=this.tableScope;n.addEventListener("click",async o=>{if(o.stopPropagation(),!this.adapter.getChatContainer()?.contains(e))return;const i=this.tableToMarkdown(e),s=!!i&&await ut(i);a.disposed||!n.isConnected||(this.showToast(this.t(s?"tableCopied":"copyFailed")),s&&(ke(n,"check",{size:14}),a.schedule(n,()=>ke(n,"list",{size:14}),1e3)))}),e.after(n),this.tableButtons.set(e,n)}tableToMarkdown(e){const r=[];for(const n of e.rows){const{cells:a}=n;if(a.length===0)continue;const o=Array.from(a,En);if(r.push("| "+o.join(" | ")+" |"),r.length===1){const i=Array.from(a).map(s=>{const{textAlign:l,direction:h}=getComputedStyle(s);return l==="center"?":---:":l==="right"||l===(h==="rtl"?"start":"end")?"---:":"---"});r.push("| "+i.join(" | ")+" |")}}return r.join(`
`)}destroyTableCopy(){this.tableCopyInitialized=!1,this.releaseTableControls()}releaseTableControls(){this.tableScope?.dispose(),this.tableScope=null,this.tableMain=null;for(const e of this.tableButtons.values())e.remove();this.tableButtons.clear()}init(){this.settings.formulaCopy?.enabled!==!1&&this.initFormulaCopy(),this.settings.tableCopy?.enabled!==!1&&this.initTableCopy()}destroy(){this.destroyFormulaCopy(),this.destroyTableCopy()}}const Mn='script, style, link, iframe, object, embed, button, input, textarea, select, [hidden], [aria-hidden="true"]:not(.katex-html), .sr-only, .gh-msg-select-check, [data-gh-owned]',Ln=new Set("div span p br hr h1 h2 h3 h4 h5 h6 strong b em i u s del a blockquote pre code ul ol li table thead tbody tfoot tr th td img figure figcaption details summary sup sub math semantics annotation mrow mi mn mo mtext mspace msup msub msubsup mfrac msqrt mroot mtable mtr mtd mover munder munderover mpadded mstyle svg path line rect circle g".split(" ")),In=new Set("alt title colspan rowspan start reversed display encoding xmlns viewBox d fill stroke stroke-width x y x1 y1 x2 y2 width height cx cy r preserveAspectRatio".split(" "));function Pn(t,e=!1){try{const r=new URL(t,location.href);return["https:","http:"].includes(r.protocol)||e&&/^(data:image\/(png|jpeg|webp|gif);|blob:)/i.test(t)?r.href:""}catch{return""}}function Ft(t,e,r){const a=t.getMessageContent(e).cloneNode(!0);a.querySelectorAll(Mn).forEach(i=>i.remove());for(const i of[a,...a.querySelectorAll("*")]){if(!Ln.has(i.localName)){i.replaceWith(...i.childNodes);continue}const s=!!i.closest(".katex, .katex-display");for(const l of[...i.attributes])if(l.name==="href"||l.name==="src"){const h=Pn(l.value,l.name==="src");h?i.setAttribute(l.name,h):i.removeAttribute(l.name)}else if(l.name==="class")s||i.removeAttribute("class");else if(l.name==="style"&&s){const p=[...i.style].filter(c=>/^(height|width|min-width|top|left|right|bottom|vertical-align|margin-(left|right|top|bottom)|padding-(left|right|top|bottom)|border-bottom-width|font-size|line-height|position|display)$/.test(c)).map(c=>[c,i.style.getPropertyValue(c)]);i.removeAttribute("style"),p.forEach(([c,u])=>{/^(?:-?[\d.]+(?:em|px|%)?|relative|absolute|inline-block|block)$/.test(u)&&i.style.setProperty(c,u)})}else In.has(l.name)||i.removeAttribute(l.name);i.localName==="img"&&(i.removeAttribute("width"),i.removeAttribute("height"))}const o=a.cloneNode(!0);return o.querySelectorAll(".katex").forEach(i=>{const s=i.querySelector('annotation[encoding="application/x-tex"]')?.textContent;s&&i.replaceWith(document.createTextNode(i.closest(".katex-display")?`
$$${s}$$
`:`$${s}$`))}),o.querySelectorAll("br").forEach(i=>i.replaceWith(`
`)),o.querySelectorAll("p, div, h1, h2, h3, h4, h5, h6, li, pre, tr").forEach(i=>i.append(`
`)),{id:t.getMessageIdentity(e,r),role:t.getMessageRole(e),content:(o.textContent||"").trim(),html:a.innerHTML,order:r}}function Nn(t){return t.getChatMessages().map((e,r)=>Ft(t,e,r)).filter(e=>["user","assistant"].includes(e.role)&&(e.content||e.html.includes("<img")))}function Ot(t,e){return e.throwIfAborted(),new Promise((r,n)=>{const a=()=>n(e.reason||new DOMException("Cancelled","AbortError"));e.addEventListener("abort",a,{once:!0}),t.then(o=>{e.removeEventListener("abort",a),r(o)},o=>{e.removeEventListener("abort",a),n(o)})})}class et extends Error{constructor(e,r,n=0){super(r),this.name="BackendError",this.status=e,this.retryAfterMs=n}}class qt{constructor({origin:e=location.origin,fetcher:r=(...o)=>fetch(...o),cookie:n=()=>document.cookie,timeout:a=3e4}={}){this.origin=e,this.fetcher=r,this.cookie=n,this.timeout=a,this.context=null}currentContext(){const e=this.cookie().split(";").map(i=>i.trim()),r=i=>e.find(s=>s.startsWith(i+"="))?.slice(i.length+1)||"",n=r("_account"),a=n==="personal"?"":n,o=r("oai-client-session-epoch");return(this.context?.workspace!==a||this.context.epoch!==o)&&(this.context={workspace:a,epoch:o,session:null,sessionFlight:null,accountId:null}),this.context}assertCurrent(e){if(this.currentContext()!==e)throw new et(409,"ChatGPT workspace changed during the request")}async token(e){if(e.session&&e.session.expires>Date.now()+6e4)return e.session.token;if(!e.sessionFlight){const r=new AbortController,n=setTimeout(()=>r.abort(new DOMException("Session request timed out","TimeoutError")),this.timeout);e.sessionFlight=this.fetcher(`${this.origin}/api/auth/session`,{credentials:"include",signal:r.signal}).then(async a=>{if(!a.ok)throw new et(a.status,`Session request failed (${a.status})`);const o=await Ot(a.json(),r.signal);if(typeof o.accessToken!="string"||!o.accessToken)throw new et(401,"ChatGPT session is unavailable");return e.session={token:o.accessToken,accountId:o.account?.id,expires:Date.parse(o.expires)||Date.now()+36e5},o.accessToken}).finally(()=>{clearTimeout(n),e.sessionFlight=null})}return e.sessionFlight}async accountId(e,r){const{workspace:n}=e;if(!n)return null;if(e.session?.accountId===n)return n;if(e.accountId)return e.accountId;const o=(await this.json("/accounts/check/v4-2023-04-27",{signal:r},!1))?.accounts??{},i=Object.values(o).some(s=>s?.account?.account_id===n)?n:o[n]?.account?.account_id;if(!i)throw new et(409,"The selected ChatGPT workspace could not be resolved");return e.accountId=i,i}async request(e,r={},n=!0,a=o=>o){const o=new URL(e.startsWith("/backend-api/")?e:`/backend-api${e}`,this.origin);if(o.origin!==this.origin||!o.pathname.startsWith("/backend-api/"))throw new TypeError("Invalid backend path");const i=this.currentContext(),s=new AbortController,l=()=>s.abort(r.signal?.reason);r.signal?.aborted?l():r.signal?.addEventListener("abort",l,{once:!0});const h=setTimeout(()=>s.abort(new DOMException("Request timed out","TimeoutError")),this.timeout);try{for(let p=0;p<2;p++){s.signal.throwIfAborted();let c;try{c=await Ot(this.token(i),s.signal)}catch{if(s.signal.aborted)throw s.signal.reason}s.signal.throwIfAborted(),this.assertCurrent(i);const u=n?await this.accountId(i,s.signal):null;s.signal.throwIfAborted(),this.assertCurrent(i);const g={...r.headers,...c?{Authorization:`Bearer ${c}`,"X-Authorization":`Bearer ${c}`}:{},...u?{"Chatgpt-Account-Id":u}:{}},k=await this.fetcher(o.href,{...r,credentials:"include",headers:g,signal:s.signal});if(this.assertCurrent(i),k.status!==401||p===1){const b=await Ot(Promise.resolve().then(()=>a(k)),s.signal);return this.assertCurrent(i),b}i.session?.token===c&&(i.session=null)}}finally{clearTimeout(h),r.signal?.removeEventListener("abort",l)}}async json(e,r={},n=!0){return this.request(e,r,n,async a=>{if(!a.ok){const o=a.headers?.get("Retry-After"),i=o==null?NaN:Number(o),s=Number.isFinite(i)?Math.max(0,i*1e3):Math.max(0,Date.parse(o)-Date.now())||3e4;throw new et(a.status,`ChatGPT request failed (${a.status})`,a.status===429?s:0)}return a.json()})}}const ze="[data-message-author-role]",tt="[data-content-search-unit-key], [data-chatgpt-search-unit-key]",Dt="[data-chatgpt-selection-message-id]",Ht=`${ze}, ${tt}, ${Dt}, [data-testid^="conversation-turn-"], [data-turn="user"], [data-turn="assistant"]`,Se=`${Ht}, [data-user-message-bubble]`,Bn=`[data-oai-writing-block-surface], [id^="chatgpt-helper"], [hidden], [inert], [aria-hidden="true"], ${Se}`;class Lr{constructor(e=new qt){this.client=e,this.textarea=null,this.lastResponseContainer=null,this.anonymousMessages=new WeakMap,this.nextAnonymousId=0,this.findTextarea()}findTextarea(e=this.getChatContainer()){if(this.textarea=null,!e)return null;const r=['[data-composer-markdown][contenteditable="true"]',"#prompt-textarea",'textarea[placeholder*="Message"]','textarea[placeholder*="\u6D88\u606F"]','textarea[data-id="root"]','div[contenteditable="true"][role="textbox"]','div[contenteditable="true"]',"textarea"];for(const n of r)for(const a of e.querySelectorAll(n))if(!(a.closest(Bn)||a.getClientRects().length===0||getComputedStyle(a).visibility==="hidden")&&(a.isContentEditable||a.matches("textarea:not(:disabled):not([readonly])")))return this.textarea=a,a;return null}getSidebarContainer(){return document.querySelector('nav[aria-label*="Chat history"]')||document.querySelector('nav[aria-label*="\u804A\u5929\u5386\u53F2"]')||document.querySelector('aside[aria-label*="Chat history"]')||document.querySelector('aside[aria-label*="\u804A\u5929\u5386\u53F2"]')||document.querySelector('[data-testid="sidebar"]')||document.querySelector("nav")||document.querySelector("aside")}getChatContainer(){const e=Array.from(document.querySelectorAll('main, [role="main"]')).filter(a=>!a.closest('[data-app-shell-active-page="false"], [hidden]')),r=e.filter(a=>a.closest('[data-app-shell-active-page="true"]')),n=a=>a.getClientRects().length>0&&getComputedStyle(a).visibility!=="hidden";return r.find(n)||r[0]||e.find(n)||null}getMessageRole(e){const n=(e?.getAttribute("data-content-search-unit-key")||e?.getAttribute("data-chatgpt-search-unit-key"))?.split(":").pop();return n==="user"||n==="assistant"?n:e?.getAttribute("data-message-author-role")||e?.closest('[data-turn="user"], [data-turn="assistant"]')?.getAttribute("data-turn")||e?.querySelector("[data-message-author-role]")?.getAttribute("data-message-author-role")||(e?.matches("[data-user-message-bubble]")||e?.querySelector('[data-user-message-bubble], [data-conversation-role="user"]')?"user":null)||(e?.matches("[data-chatgpt-selection-message-id]")||e?.querySelector('[data-conversation-role="assistant"], [data-markdown-text-style="assistant-message"], .markdown, .prose')?"assistant":null)}getMessageContent(e){return this.getMessageRole(e)==="user"?e?.querySelector("[data-user-message-bubble] .whitespace-pre-wrap, [data-user-message-bubble]")||e:e?.querySelector('[data-markdown-text-style="assistant-message"], .markdown, .prose, [data-message-content]')||e}getMessageIdentity(e){return e.getAttribute("data-message-id")||e.getAttribute("data-chatgpt-selection-message-id")||e.querySelector("[data-message-id]")?.getAttribute("data-message-id")||e.querySelector("[data-chatgpt-selection-message-id]")?.getAttribute("data-chatgpt-selection-message-id")||this.getMessageSlot(e)||this.getAnonymousMessageId(e)}getMessageSlot(e){const r=e.closest("[data-turn-key]")?.getAttribute("data-turn-key"),n=e.getAttribute("data-content-search-unit-key")||e.getAttribute("data-chatgpt-search-unit-key"),a=e.closest('[data-testid^="conversation-turn-"]')?.getAttribute("data-testid");return r||n||a?`${r||""}:${n||a||this.getMessageRole(e)}`:null}getAnonymousMessageId(e){return this.anonymousMessages.has(e)||this.anonymousMessages.set(e,`anonymous-${++this.nextAnonymousId}`),this.anonymousMessages.get(e)}getMessageTurnNumber(e){const r=e.closest('[data-testid^="conversation-turn-"]')?.dataset.testid,n=e.getAttribute("data-content-search-unit-key")||e.getAttribute("data-chatgpt-search-unit-key"),a=r?.match(/^conversation-turn-(\d+)$/)||n?.match(/^(?:fallback-)?turn-(\d+):/)||e.closest("[data-turn-key]")?.dataset.turnKey.match(/^(?:fallback-)?turn-(\d+)$/);return a?Number(a[1]):null}getUserOutlineContent(e){const r=this.getMessageContent(e),n=e.closest('[data-turn="user"], [data-testid^="conversation-turn-"]'),o=n&&!n.querySelector('[data-message-author-role="assistant"], [data-turn="assistant"], [data-content-search-unit-key$=":assistant"], [data-chatgpt-search-unit-key$=":assistant"]')?n:e,i=Array.from(o.querySelectorAll('img, [role="img"]')).filter(l=>!l.closest('[hidden], [aria-hidden="true"], .sr-only, [data-gh-owned], [data-testid*="avatar" i]')&&!l.parentElement?.closest('[role="img"]')),s=this.getMessageBodyText(r);return{element:s?r:i[0],text:s,imageCount:i.length}}getMessageBodyText(e){const r='button, [role="button"], [hidden], [aria-hidden="true"], .sr-only, [data-gh-owned], .gh-msg-select-check, img, [role="img"]';let n=e.innerText||e.textContent;if(e.querySelector(r)){const a=e.cloneNode(!0);a.querySelectorAll(r).forEach(o=>o.remove()),a.querySelectorAll("br, p, div").forEach(o=>o.append(" ")),n=a.textContent}return n.trim()}isScrollableOverflowValue(e){return e==="auto"||e==="scroll"||e==="overlay"}hasScrollableOverflow(e){return e?this.isScrollableOverflowValue(e.overflowY)||this.isScrollableOverflowValue(e.overflow):!1}isScrollableCandidate(e){if(!e||!e.isConnected||e.clientHeight<=0||e.getClientRects().length===0)return!1;const r=window.getComputedStyle(e);return e.scrollHeight>e.clientHeight&&this.hasScrollableOverflow(r)}canScrollElement(e){return this.isScrollableCandidate(e)}cacheResponseContainer(e){return e&&e.isConnected&&(this.lastResponseContainer=e),e}getCachedResponseContainer(e){return this.lastResponseContainer?!e||this.lastScrollMain!==e||!(e.contains(this.lastResponseContainer)||this.lastResponseContainer.contains(e))||!this.isScrollableCandidate(this.lastResponseContainer)?(this.lastResponseContainer=null,null):this.lastResponseContainer:null}insertPrompt(e,{replace:r=!1,editor:n}={}){const a=this.findTextarea();if(!a||n&&n!==a)return!1;try{if(a.focus(),document.activeElement!==a)return!1;if(a.tagName==="TEXTAREA")return a.setRangeText(e,r?0:a.value.length,a.value.length,"end"),a.dispatchEvent(new Event("input",{bubbles:!0})),a.dispatchEvent(new Event("change",{bubbles:!0})),!0;const o=window.getSelection(),i=document.createRange();i.selectNodeContents(a),r||i.collapse(!1),o.removeAllRanges(),o.addRange(i);const s=a.textContent;return document.execCommand(r&&!e?"delete":"insertText",!1,e)||a.textContent!==s||r&&s===e}catch(o){return console.error("[ChatGPT Helper] \u63D2\u5165\u63D0\u793A\u8BCD\u5931\u8D25:",o),!1}}getResponseContainer(){const e=this.getChatContainer(),r=this.getCachedResponseContainer(e);if(r)return r;this.lastScrollMain=e;const n=this.getChatMessages(e)[0];let a=null;for(let i=n?.parentElement||e;i;i=i.parentElement)if(i.clientHeight>0&&this.hasScrollableOverflow(window.getComputedStyle(i))){if(i.scrollHeight>i.clientHeight)return this.cacheResponseContainer(i);a||(a=i)}if(e){const i=e.querySelectorAll('[data-scroll-root], [class*="overflow-y-auto"], [class*="overflow-auto"]');for(const s of i)if((!n||s.contains(n))&&s.clientHeight>0&&this.hasScrollableOverflow(window.getComputedStyle(s))){if(s.scrollHeight>s.clientHeight)return this.cacheResponseContainer(s);a||(a=s)}}const o=document.scrollingElement||document.documentElement;return o.scrollHeight>o.clientHeight?o:a||o}getChatMessages(e=this.getChatContainer()){return e?Array.from(e.querySelectorAll(Se)).filter(r=>se(r)||r.closest("#chatgpt-helper-right, [data-gh-owned]")||r.closest('[hidden], [aria-hidden="true"]')?!1:r.matches("[data-user-message-bubble]")&&!r.matches(Ht)?!r.parentElement?.closest(Se)&&!r.querySelector(ze):r.hasAttribute("data-message-author-role")?!r.parentElement?.closest(ze):r.matches(tt)?!r.querySelector(ze)&&!r.parentElement?.closest(tt)&&!!this.getMessageRole(r):r.matches("[data-chatgpt-selection-message-id]")?!r.querySelector(ze)&&!r.parentElement?.closest(`${tt}, ${ze}, ${Dt}`):!r.querySelector(Ht)&&!r.parentElement?.closest(`${ze}, ${tt}, ${Dt}`)&&!!this.getMessageRole(r)):[]}getSessionName(){let e=document.title;if(e&&(e=e.replace(/^[⏳✅]\s*/,"").trim(),e=e.replace(/^\[[\w\s.]+\]\s*/,"").trim(),e&&e!=="ChatGPT"&&e!=="New Chat"))return e;const r=this.getSidebarContainer();if(r){const o=r.querySelector('[aria-current="page"], [data-active="true"], .active');if(o){const i=o.textContent?.trim();if(i&&i!=="New Chat"&&i!=="\u65B0\u5BF9\u8BDD")return i}}const a=window.location.href.match(/\/c\/([a-zA-Z0-9-]+)/);return a?`Chat ${a[1].substring(0,8)}`:null}getModelName(){const e=["[data-model]",'[aria-label*="model"]','[title*="model" i]','select[aria-label*="model" i]',".model-selector",'[class*="model"]'];for(const r of e){const n=document.querySelector(r);if(n){const a=n.getAttribute("data-model")||n.getAttribute("aria-label")||n.getAttribute("title")||n.textContent?.trim();if(a&&a.length<50)return a.replace(/model\s*:?\s*/i,"").trim()}}return null}getBackendApiBaseUrl(){return`${this.client.origin}/backend-api`}fetchBackendJson(e,r={}){const n=new URL(e,this.client.origin);if(n.origin!==this.client.origin)throw new TypeError("Invalid backend origin");return this.client.json(n.pathname+n.search,r)}parseConversationTimestamp(e){if(!e)return null;if(typeof e=="number")return e<1e12?e*1e3:e;const r=Date.parse(e);return Number.isNaN(r)?null:r}normalizeConversationApiItem(e){if(!e||!e.id||e.is_archived||e.is_temporary_chat)return null;const r=this.parseConversationTimestamp(e.create_time),n=this.parseConversationTimestamp(e.update_time)||r,a=(e.title||"").trim()||re("untitledConversation"),o=new URL(`/c/${e.id}`,window.location.origin).href;return{id:e.id,title:a,url:o,isPinned:!!(e.is_starred||e.pinned_time),createdAt:r,updatedAt:n}}async fetchConversationListFromApi(e=1e3,r=100,n){const a=[];let o=0;const i=new Set;let s=0;for(;a.length<e&&s++<Math.ceil(e/r)+10;){n?.throwIfAborted();const l=Math.min(r,e-a.length),h=new URL(`${this.getBackendApiBaseUrl()}/conversations`);h.searchParams.set("offset",String(o)),h.searchParams.set("limit",String(l));const p=await this.fetchBackendJson(h.href,{signal:n}),c=Array.isArray(p?.items)?p.items:[];if(c.length===0)break;const u=c.filter(b=>b?.id&&!i.has(b.id));if(!u.length)break;u.forEach(b=>{i.add(b.id);const T=this.normalizeConversationApiItem(b);T&&a.length<e&&a.push(T)}),o+=c.length;const g=typeof p.total=="number"?p.total:null,k=typeof p.limit=="number"?p.limit:l;if(g!==null&&o>=g||c.length<k)break}return a}async getConversationList(e={}){try{const r=await this.fetchConversationListFromApi(e.maxConversations||1e3,e.pageSize||100,e.signal);if(r.length>0)return r;console.warn("[ChatGPT Helper] API \u672A\u8FD4\u56DE\u5386\u53F2\u4F1A\u8BDD\uFF0C\u56DE\u9000\u5230\u4FA7\u8FB9\u680F DOM \u626B\u63CF")}catch(r){e.signal?.throwIfAborted(),console.warn("[ChatGPT Helper] API \u52A0\u8F7D\u5386\u53F2\u4F1A\u8BDD\u5931\u8D25\uFF0C\u56DE\u9000\u5230\u4FA7\u8FB9\u680F DOM \u626B\u63CF:",r);const n=this.getConversationListFromDom();if(n.length)return n;throw r}return this.getConversationListFromDom()}getConversationListFromDom(){const e=this.getSidebarContainer();if(!e)return[];const r=[],n=new Set,a=['a[href^="/c/"]','a[href*="/c/"]','a[href^="/chat/"]','a[href*="/chat/"]','[data-testid*="history"] a[href*="/c/"]','[data-testid*="conversation"] a[href*="/c/"]','[class*="conversation"] a[href*="/c/"]','nav a[href*="/c/"]','aside a[href*="/c/"]',"nav a","aside a",'[class*="conversation"] a','[data-testid*="conversation"] a'];let o=[];for(const i of a)if(o=Array.from(e.querySelectorAll(i)),o.length>0)break;return o.forEach(i=>{const s=i.getAttribute("href");if(!s)return;const l=s.match(/\/c\/([^\/\?]+)/)||s.match(/\/chat\/([^\/\?]+)/);if(!l)return;const h=l[1];if(n.has(h))return;n.add(h);const p=(i.innerText||i.textContent||"").trim().replace(/\s+/g," ")||re("untitledConversation"),c=new URL(s,window.location.origin).href,u=typeof i.closest=="function"?i.closest.bind(i):()=>null,g=u('[class*="pinned"]')!==null||u('[data-pinned="true"]')!==null||i.getAttribute("data-pinned")==="true";let k=null;try{const b=i.querySelector("time[datetime]")||i.closest("li, div, article, section")?.querySelector("time[datetime]");if(b){const T=b.getAttribute("datetime")||b.dateTime,y=Date.parse(T);Number.isNaN(y)||(k=y)}}catch{}r.push({id:h,title:p,url:c,isPinned:g,updatedAt:k})}),r}getSiteId(){return"chatgpt"}extractUserQueryText(e){return e?(e.textContent||e.innerText||"").trim():""}getScrollContainer(){return this.getResponseContainer()}isGenerating(){const e=document.querySelector('button[aria-label*="Stop" i], button[aria-label*="\u505C\u6B62" i], button[data-testid*="stop" i]');if(e&&e.offsetParent!==null)return!0;const r=['[class*="loading"]','[class*="generating"]','[role="progressbar"]','[data-testid*="loading" i]','[aria-busy="true"]'];for(const n of r){const a=document.querySelector(n);if(a&&a.offsetParent!==null)return!0}return!1}}class Ir{constructor(e={}){this.t=e.t||(r=>r),this.showToast=e.onToast||(r=>{}),this.scope=null,this.adapter=e.adapter,this.onImageExport=e.onImageExport,this.listeners=new Set,this.route=null,this.main=null,this.toolbar=null,this.managedTurns=new Set,this.selections=[]}start(){this.scope||this.refreshContext()}stop(){if(this.scope){this.scope.dispose(),this.scope=null,this.main=null,this.selections=[],this.removeToolbar();for(const e of this.managedTurns)this.removeTurnControls(e);this.managedTurns.clear()}}findTurns(){return this.adapter.getChatMessages(this.main).filter(e=>["user","assistant"].includes(this.adapter.getMessageRole(e)))}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){this.listeners.forEach(e=>e())}refreshContext(e=this.adapter.getChatContainer()){const r=location.pathname;if(this.scope&&this.route===r&&this.main===e)return;this.scope?.dispose();const n=this.scope=new Be;this.route=r,this.main=e,this.clearSelection(),e&&n.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-message-id","data-message-author-role","data-chatgpt-selection-message-id","data-content-search-unit-key","data-chatgpt-search-unit-key","data-turn-key","data-turn","data-testid","data-user-message-bubble","hidden","aria-hidden"]},a=>{a.some(i=>{if(se(i.target)||Pt(i))return!1;if(i.type==="attributes")return i.target.matches(Se)||!!i.target.querySelector(Se)||i.target.classList.contains("gh-msg-select-turn");const s=l=>l.nodeType===1&&(l.matches(Se)||l.querySelector(Se));return Array.from(i.addedNodes).some(s)||Array.from(i.removedNodes).some(l=>s(l)||this.managedTurns.has(i.target)&&l.matches?.(".gh-msg-select-check"))})&&n.schedule("turns",()=>this.syncTurns(),120)}),this.syncTurns()}syncTurns(){const e=new Set(this.selections.map(n=>n.id)),r=new Set(this.findTurns());for(const n of this.managedTurns)r.has(n)||this.removeTurnControls(n);this.managedTurns=r,r.forEach(n=>{const a=e.has(this.adapter.getMessageIdentity(n));n.classList.toggle("gh-msg-selected",a);const o=n.querySelector(":scope > .gh-msg-select-check");if(o){o.classList.toggle("checked",a),o.getAttribute("aria-pressed")!==String(a)&&o.setAttribute("aria-pressed",String(a));return}try{n.classList.add("gh-msg-select-turn");const i=d("button",{className:"gh-msg-select-check",type:"button",title:this.t("selectMessageTitle"),"aria-label":this.t("selectMessageTitle"),"aria-pressed":String(a),"data-gh-owned":"selection"});i.appendChild(j("check",{size:11})),i.addEventListener("click",s=>{s.preventDefault(),s.stopPropagation(),this.toggle(n,i)}),n.insertAdjacentElement("afterbegin",i)}catch{}}),this.updateToolbar()}removeTurnControls(e){e.querySelector(":scope > .gh-msg-select-check")?.remove(),e.classList.remove("gh-msg-select-turn","gh-msg-selected")}toggle(e,r){this.refreshContext();const n=this.findTurns().indexOf(e);if(n===-1)return;const a=this.adapter.getMessageIdentity(e),o=this.selections.findIndex(i=>i.id===a);o!==-1?(this.selections.splice(o,1),e.classList.remove("gh-msg-selected"),r&&(r.classList.remove("checked"),r.setAttribute("aria-pressed","false"))):(this.selections.push(Ft(this.adapter,e,n)),e.classList.add("gh-msg-selected"),r&&(r.classList.add("checked"),r.setAttribute("aria-pressed","true"))),this.updateToolbar(),this.notify()}clearSelection(){this.selections=[],this.managedTurns.forEach(e=>{if(!e.classList.contains("gh-msg-selected"))return;e.classList.remove("gh-msg-selected");const r=e.querySelector(":scope > .gh-msg-select-check");r&&(r.classList.remove("checked"),r.setAttribute("aria-pressed","false"))}),this.updateToolbar(),this.notify()}getConversationTitle(){return this.adapter.getSessionName()||"ChatGPT"}collectSelectedMessages(){if(this.refreshContext(),this.selections.length===0)return[];const e=new Map(this.findTurns().map(r=>[this.adapter.getMessageIdentity(r),r]));return this.selections.map(r=>e.has(r.id)?Ft(this.adapter,e.get(r.id),r.order):r).sort((r,n)=>r.order-n.order)}formatToMarkdown(e,r,n){const a=[`# ${e}`,""];return a.push(`> ${this.t("exportTimeLabel")}: ${n}`),a.push(""),r.forEach((o,i)=>{const s=o.role==="user"?`## \u{1F9D1} ${this.t("userRole")}`:"## \u{1F916} ChatGPT";a.push(s),a.push(""),a.push(o.content),i<r.length-1&&a.push("")}),a.join(`
`)}formatToTxt(e,r,n){const a=[`=== ${e} (${n}) ===`,""];return r.forEach(o=>{const i=o.role==="user"?`[${this.t("userRole")}]`:"[ChatGPT]";a.push(i),a.push(o.content),a.push("")}),a.join(`
`)}formatToJson(e,r,n){return JSON.stringify({title:e,exportedAt:n,source:window.location&&window.location.href?window.location.href:"",messages:r.map(({role:a,content:o})=>({role:a,content:o}))},null,2)}sanitizeFilename(e){return String(e||"conversation").replace(/[\\/:*?"<>|\r\n]+/g,"_").replace(/\s+/g," ").trim().slice(0,80)||"conversation"}downloadFile(e,r,n){const a=new Blob([e],{type:n}),o=URL.createObjectURL(a),i=d("a",{href:o,download:r});document.body.appendChild(i),i.click(),setTimeout(()=>{i.remove(),URL.revokeObjectURL(o)},1e3)}exportSelected(e){const r=this.collectSelectedMessages();if(r.length===0){this.showToast(this.t("selectedExportEmpty"));return}const n=this.getConversationTitle(),a=new Date().toLocaleString(),o=new Date().toISOString().slice(0,10),i=`${this.sanitizeFilename(n)}-${o}`;try{e==="md"?this.downloadFile(this.formatToMarkdown(n,r,a),`chatgpt-helper-${i}.md`,"text/markdown"):e==="json"?this.downloadFile(this.formatToJson(n,r,a),`chatgpt-helper-${i}.json`,"application/json"):this.downloadFile(this.formatToTxt(n,r,a),`chatgpt-helper-${i}.txt`,"text/plain"),this.showToast(this.t("selectedExported"))}catch(s){console.error("[ChatGPT Helper] \u5BFC\u51FA\u6240\u9009\u6D88\u606F\u5931\u8D25:",s),this.showToast(this.t("exportFailed"))}}async copySelected(){const e=this.collectSelectedMessages();if(e.length===0){this.showToast(this.t("selectedExportEmpty"));return}const r=this.getConversationTitle(),n=this.formatToMarkdown(r,e,new Date().toLocaleString()),a=await ut(n);this.showToast(a?this.t("selectedCopied"):this.t("copyFailed"))}ensureToolbar(){if(this.toolbar&&this.toolbar.isConnected)return this.toolbar;this.toolbar=d("div",{id:"chatgpt-helper-msg-select-toolbar",className:"gh-msg-select-toolbar",role:"toolbar","aria-label":"ChatGPT Helper message export","data-gh-owned":"selection"});const e=d("span",{className:"gh-msg-select-toolbar-count"});this.toolbar.appendChild(e);const r=(a,o,i="")=>{const s=d("button",{className:`gh-msg-select-toolbar-btn ${i}`,type:"button"},a);return s.addEventListener("click",l=>{l.preventDefault(),l.stopPropagation(),o()}),s};this.toolbar.appendChild(r(this.t("exportSelectedImage"),()=>this.onImageExport?.())),this.toolbar.appendChild(r(this.t("exportSelectedMarkdown"),()=>this.exportSelected("md"))),this.toolbar.appendChild(r(this.t("exportSelectedJson"),()=>this.exportSelected("json"))),this.toolbar.appendChild(r(this.t("exportSelectedTxt"),()=>this.exportSelected("txt"))),this.toolbar.appendChild(r(this.t("copySelectedMessages"),()=>{this.copySelected()},"secondary")),this.toolbar.appendChild(r(this.t("clearSelection"),()=>this.clearSelection(),"secondary"));const n=d("button",{className:"gh-msg-select-toolbar-close",type:"button",title:this.t("clearSelection"),"aria-label":this.t("clearSelection")});return n.appendChild(j("close",{size:12})),n.addEventListener("click",a=>{a.preventDefault(),a.stopPropagation(),this.clearSelection()}),this.toolbar.appendChild(n),document.body.appendChild(this.toolbar),this.toolbar}removeToolbar(){this.toolbar&&this.toolbar.parentNode&&this.toolbar.parentNode.removeChild(this.toolbar),this.toolbar=null}updateToolbar(){const e=this.selections.length;if(e===0){this.toolbar&&this.toolbar.classList.remove("open");return}const r=this.ensureToolbar(),n=r.querySelector(".gh-msg-select-toolbar-count");if(n){const a=(this.t("selectedMessagesCount")||"{count} selected").replace("{count}",String(e));n.textContent!==a&&(n.textContent=a)}r.classList.add("open")}}class Pr{constructor(e,r,n){this.adapter=e,this.settings=r,this.showToast=n||(()=>{}),this.lastSessionName=null,this.intervalId=null,this.isRunning=!1,this.aiState="idle",this.lastAiState="idle",this.generationObserver=null,this.observerTarget=null,this.notificationAudioContext=null,this.notificationAudioUnlocked=!1,this.pendingNotificationTone=!1,this.notificationUnlockHandler=null}start(){if(this.isRunning)return;this.isRunning=!0,this.updateTabName(),this.settings.tabSettings?.notificationSound&&this.ensureNotificationAudioUnlock();const e=3e3;this.intervalId=setInterval(()=>{if(this.updateTabName(),this.generationObserver){const r=this.adapter.getResponseContainer();r&&r!==this.observerTarget&&(this.generationObserver.observe(r,{childList:!0,subtree:!0,characterData:!0}),this.observerTarget=r)}},e),this.startGenerationObserver()}stop(){this.isRunning&&(this.isRunning=!1,this.intervalId&&(clearInterval(this.intervalId),this.intervalId=null),this.generationObserver&&(this.generationObserver.disconnect(),this.generationObserver=null),this.observerTarget=null,this.teardownNotificationAudioUnlock())}restartInterval(){if(this.isRunning&&this.intervalId){clearInterval(this.intervalId);const e=3e3;this.intervalId=setInterval(()=>this.updateTabName(),e)}}startGenerationObserver(){if(this.generationObserver)return;const e=this.adapter.getResponseContainer();e&&(this.generationObserver=new MutationObserver(r=>{if(r.every(a=>se(a.target)))return;const n=this.adapter.isGenerating();n&&this.aiState!=="generating"?(this.aiState="generating",this.updateTabName()):!n&&this.aiState==="generating"&&this.onAiComplete()}),this.generationObserver.observe(e,{childList:!0,subtree:!0,characterData:!0}),this.observerTarget=e)}onAiComplete(){const e=this.aiState==="generating";this.aiState="completed",e&&this.sendCompletionNotification(),this.updateTabName(!0)}sendCompletionNotification(){const e=this.settings.tabSettings||{};e.notificationSound&&this.playNotificationSound(e.notificationVolume||.5)}ensureNotificationAudioUnlock(){this.notificationUnlockHandler||(this.notificationUnlockHandler=()=>{this.unlockNotificationAudio().then(e=>{e&&this.pendingNotificationTone&&(this.pendingNotificationTone=!1,this.playNotificationSound(this.settings.tabSettings?.notificationVolume||.5))})},["pointerdown","keydown","touchstart"].forEach(e=>{window.addEventListener(e,this.notificationUnlockHandler,{passive:!0,capture:!0})}))}teardownNotificationAudioUnlock(){this.notificationUnlockHandler&&(["pointerdown","keydown","touchstart"].forEach(e=>{window.removeEventListener(e,this.notificationUnlockHandler,{capture:!0})}),this.notificationUnlockHandler=null)}getNotificationAudioContext(){if(this.notificationAudioContext)return this.notificationAudioContext;const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;try{return this.notificationAudioContext=new e,this.notificationAudioContext}catch(r){return console.warn("[ChatGPT Helper] Failed to create AudioContext:",r),null}}async unlockNotificationAudio(){const e=this.getNotificationAudioContext();if(!e)return!1;try{e.state==="suspended"&&await e.resume();const r=e.createGain();r.gain.value=1e-4,r.connect(e.destination);const n=e.createOscillator(),a=e.currentTime;return n.type="sine",n.frequency.value=440,n.connect(r),n.start(a),n.stop(a+.01),this.notificationAudioUnlocked=e.state==="running",this.notificationAudioUnlocked&&this.teardownNotificationAudioUnlock(),this.notificationAudioUnlocked}catch(r){return console.warn("[ChatGPT Helper] Failed to unlock notification sound:",r),!1}}async playNotificationSound(e=.5){const r=Math.max(.1,Math.min(1,Number(e)||.5));this.ensureNotificationAudioUnlock();const n=this.getNotificationAudioContext();if(!n)return this.pendingNotificationTone=!0,!1;if(!await this.unlockNotificationAudio())return this.pendingNotificationTone=!0,!1;try{const o=n.currentTime+.01,i=n.createGain();i.gain.setValueAtTime(1e-4,o),i.gain.exponentialRampToValueAtTime(Math.max(.02,r*.08),o+.01),i.gain.exponentialRampToValueAtTime(1e-4,o+.34),i.connect(n.destination);const s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(880,o),s.connect(i),s.start(o),s.stop(o+.11);const l=n.createOscillator();return l.type="triangle",l.frequency.setValueAtTime(1320,o+.14),l.connect(i),l.start(o+.14),l.stop(o+.32),this.pendingNotificationTone=!1,!0}catch(o){return console.warn("[ChatGPT Helper] Failed to play notification sound:",o),this.pendingNotificationTone=!0,!1}}togglePrivacyMode(){const e=this.settings.tabSettings||{};return e.privacyMode=!e.privacyMode,this.settings.tabSettings=e,this.updateTabName(!0),e.privacyMode}updateTabName(e=!1){const r=this.settings.tabSettings||{};if(r.privacyMode){document.title=r.privacyTitle||"ChatGPT";return}const n=this.getCleanSessionName(r),a=this.isGenerating(),o=r.showStatus!==!1?a?"\u23F3 ":"\u2705 ":"",i=r.titleFormat||"{status}{title}",s=i.includes("{model}")&&this.adapter.getModelName?this.adapter.getModelName():"";let l=i.replace("{status}",o).replace("{title}",n||"ChatGPT").replace("{model}",s?`[${s}] `:"").replace(/\s+/g," ").trim();l&&(e||l!==document.title)&&(document.title=l)}getCleanSessionName(e){if(this.adapter.isNewConversation&&this.adapter.isNewConversation())return this.lastSessionName=null,null;let r=this.adapter.getSessionName?this.adapter.getSessionName():null;return r&&!(a=>a?!!(/^(?:\u23f3|\u2705)\s*/u.test(a)||/^[⏳✅]/.test(a)||/\[[\w\s.]+\]/.test(a)||a===(e.privacyTitle||"ChatGPT")):!1)(r)?(this.lastSessionName=r,r):this.lastSessionName}isGenerating(){return this.aiState==="completed"?!1:this.aiState==="generating"||(this.adapter.isGenerating?this.adapter.isGenerating():!1)}}const zn=window.__MY_EXT__=window.__MY_EXT__||{};class Rn{constructor(){this.scope=new Be,this.backend=new qt,this.adapter=new Lr(this.backend),Lt(Ve()),this.lang=Ve(),this.t=re,this.settings=this.loadSettings(),this.prompts=this.loadPrompts(),this.isCollapsed=!this.settings.defaultPanelState,this.currentTab=this.settings.tabOrder[0]||"prompts",this.selectedCategory=re("allCategory"),this.searchQuery="",this.selectedPrompt=null,this.savedAnchorTop=null,this.hasAnchor=!1,this.panel=null,this.outlineManager=null;const e=r=>this.showToast(r);this.scrollManager=new fr(this.adapter),this.historyLoader=new xr(this.scrollManager,e,re),this.anchorManager=new vr(this.scrollManager,e),this.anchorManager.bindUI(r=>{this.hasAnchor=r,this.updateAnchorButton()}),this.readingProgressManager=new yr(this.settings,this.scrollManager,this.adapter,e),this.copyManager=new Mr(this.settings,e,re,this.adapter),this.tabRenameManager=new Pr(this.adapter,this.settings,e),this.promptQuickMenu=new Sr({getPrompts:()=>this.prompts,isEnabled:()=>this.settings.promptQuickMenuEnabled!==!1,t:r=>this.t(r),getComposer:()=>this.adapter.findTextarea(),insertPrompt:(r,n)=>this.adapter.insertPrompt(r,n),onInsert:(r,n)=>this.usePrompt(r,{editor:n})}),this.messageSelectManager=new Ir({adapter:this.adapter,t:r=>this.t(r),onToast:e,onImageExport:()=>this.openImageExport()}),this.scrollLockManager=new Bt(this.adapter),this.scrollManager.lockManager=this.scrollLockManager,this.widthStyleManager=new wr(this.adapter,this.settings.pageWidth),this.currentEffectiveTheme="light",this.themeAssetRepository=new It,this.themeBackgroundObjectUrl=null,this.themeBackgroundObjectAssetId=null,this.themeRuntimeStyleReady=!1,this.themeHostRefreshQueued=!1,zn.getThemeDiagnostics=()=>this.collectThemeDiagnostics(),this.scope.listen(window,"pagehide",r=>{this.themeSettingSaveTimer&&(clearTimeout(this.themeSettingSaveTimer),this.themeSettingSaveTimer=null,this.saveSettings()),r.persisted||this.destroy()}),this.ready=this.init(),this.ready.catch(r=>console.error("[ChatGPT Helper] \u521D\u59CB\u5316\u5931\u8D25:",r))}runFeature(e,r){try{return Promise.resolve(r()).catch(n=>console.error("[ChatGPT Helper] "+e,n))}catch(n){return console.error("[ChatGPT Helper] "+e,n),Promise.resolve()}}destroy(){if(!this.destroyed){this.destroyed=!0,this.onboardingTour?.destroy({restore:!1}),this.themeBackgroundRevision=(this.themeBackgroundRevision||0)+1,this.disposeExporter?.(),this.scope.dispose(),this.quickButtonsGroup?.remove(),this.quickButtonsGroup=null,this.pageScope?.dispose(),this.themeScope?.dispose();for(const e of["tabSpacingObserver","panelSpacingObserver","headerSpacingObserver","scrollNavObserver","promptsResponsiveObserver"])this[e]?.disconnect();this.themeObserver?.disconnect(),this.stopThemeHostWatchdog(),this.clearThemeHostMarks(),this.stopSystemThemeListener(),this.closeThemeSettingsModal(),this.closeAboutModal?.(),this.revokeThemeBackgroundObjectUrl(),this.scrollManager.cancel(),this.historyLoader.abort(),this.readingProgressManager.stopRecording(),this.readingProgressManager.cancelRestore?.(),this.scrollLockManager.setEnabled(!1),this.outlineManager?.destroy(),this.outlineIndex?.controller.abort(),this.copyManager.destroy(),this.tabRenameManager.stop(),this.promptQuickMenu.destroy(),this.messageSelectManager.stop(),this.conversationManager?.destroy(),this.panelMessageHandler&&Oe()?.onMessage?.removeListener(this.panelMessageHandler)}}}const Nr=["prompts","outline","conversations","export"],_n={enabled:!1,value:1200,unit:"px"},Fn=t=>{const e=Array.isArray(t)?t.filter(n=>Nr.includes(n)):[],r=Array.from(new Set(e));return r.length>0?r:[...Nr]},On=t=>{const e=Array.isArray(t)?t:[],r=Array.from(new Set(e.map(n=>n?.id).filter(n=>Object.hasOwn(Fe,n))));return ht.forEach(n=>{r.includes(n.id)||r.push(n.id)}),r.map(n=>({id:n,enabled:!0}))},qn={loadPrompts(){const e=new Set(["default_1","default_2"]),r=window.GM_getValue(Z.PROMPTS,null);if(!Array.isArray(r))return window.GM_setValue(Z.PROMPT_LIBRARY_VERSION,3),Ye();if((Number(window.GM_getValue(Z.PROMPT_LIBRARY_VERSION,1))||1)>=3)return r;const a=r.filter(l=>!e.has(l?.id)),o=new Set(a.map(l=>l?.id).filter(Boolean)),i=Ye().filter(l=>l.id&&!o.has(l.id)),s=i.length>0?[...a,...i]:a;return window.GM_setValue(Z.PROMPT_LIBRARY_VERSION,3),(i.length>0||a.length!==r.length)&&window.GM_setValue(Z.PROMPTS,s),s},savePrompts(){window.GM_setValue(Z.PROMPTS,this.prompts)},normalizeRuntimeSettings(t={}){const e=t&&typeof t=="object"?t:{},r={...pt,panelWidth:Math.max(Ke,Math.min(dt,parseInt(e.panelWidth)||pt.panelWidth)),defaultPanelState:e.defaultPanelState!==void 0?!!e.defaultPanelState:pt.defaultPanelState,preventAutoScroll:!!e.preventAutoScroll,prompts:{enabled:!0},promptSortMode:["manual","recent","frequent"].includes(e.promptSortMode)?e.promptSortMode:"manual",promptQuickMenuEnabled:e.promptQuickMenuEnabled!==!1,outline:{enabled:!0,showUserQueries:e.outline?.showUserQueries!==!1,autoUpdate:!0,syncScroll:e.outline?.syncScroll!==!1,updateInterval:2,maxLevel:6},conversations:{enabled:!0},pageWidth:{..._n},tabOrder:Fn(e.tabOrder),collapsedButtonsOrder:On(e.collapsedButtonsOrder),quickButtonsState:{minimized:e.quickButtonsState?.minimized===!0,edge:e.quickButtonsState?.edge==="left"?"left":"right",position:Number.isFinite(e.quickButtonsState?.position)?K(e.quickButtonsState.position,0,1):.5},anchorEnabled:!0,themeEnabled:!0,manualAnchorEnabled:!0,readingHistory:{persistence:e.readingHistory?.persistence!==!1,autoRestore:!!e.readingHistory?.autoRestore,cleanupDays:30},formulaCopy:{enabled:e.formulaCopy?.enabled!==!1},tableCopy:{enabled:e.tableCopy?.enabled!==!1},tabSettings:{enabled:e.tabSettings?.enabled!==!1,showStatus:e.tabSettings?.showStatus!==!1,notificationSound:!!e.tabSettings?.notificationSound,notificationVolume:Math.max(.1,Math.min(1,Number(e.tabSettings?.notificationVolume)||.5)),titleFormat:e.tabSettings?.titleFormat||"{status}{title}",privacyMode:!!e.tabSettings?.privacyMode,privacyTitle:e.tabSettings?.privacyTitle||"ChatGPT"}};return r.themeConfig=Mt(e.themeConfig,e.themeMode),r.themeMode=null,r},serializeSettingsForStorage(t=this.settings){const e=this.normalizeRuntimeSettings(t||{});return{panelWidth:e.panelWidth,defaultPanelState:e.defaultPanelState,prompts:{enabled:!0},outline:{enabled:!0,showUserQueries:e.outline.showUserQueries,syncScroll:e.outline.syncScroll},conversations:{enabled:!0},tabOrder:[...e.tabOrder],collapsedButtonsOrder:e.collapsedButtonsOrder.map(r=>({...r,enabled:!0})),quickButtonsState:e.quickButtonsState,themeMode:null,themeConfig:e.themeConfig,anchorEnabled:!0,themeEnabled:!0,manualAnchorEnabled:!0,preventAutoScroll:e.preventAutoScroll,promptSortMode:e.promptSortMode,promptQuickMenuEnabled:e.promptQuickMenuEnabled,readingHistory:{persistence:e.readingHistory.persistence,autoRestore:e.readingHistory.autoRestore},formulaCopy:{enabled:e.formulaCopy.enabled},tableCopy:{enabled:e.tableCopy.enabled},tabSettings:{enabled:e.tabSettings.enabled,showStatus:e.tabSettings.showStatus,notificationSound:e.tabSettings.notificationSound,notificationVolume:e.tabSettings.notificationVolume,titleFormat:e.tabSettings.titleFormat,privacyMode:e.tabSettings.privacyMode,privacyTitle:e.tabSettings.privacyTitle}}},loadSettings(){const t=window.GM_getValue(Z.SETTINGS,null);return this.normalizeRuntimeSettings(t)},saveSettings(){const t=this.normalizeRuntimeSettings(this.settings);Object.keys(this.settings).forEach(e=>delete this.settings[e]),Object.assign(this.settings,t),window.GM_setValue(Z.SETTINGS,this.serializeSettingsForStorage(this.settings))},async init(){if(this.createStyles(),this.createLayout(),!this.panel)throw new Error("Helper panel could not be mounted");if(this.createUI(),this.createCollapsedButtons(),this.bindEvents(),await this.runFeature("theme",()=>this.initializeThemeSystem()),this.destroyed)return;this.monitorTheme(),this.runFeature("reading history",()=>{this.readingProgressManager.startRecording(),this.readingProgressManager.cleanup(),this.settings.readingHistory?.autoRestore&&this.scope.schedule("restore-reading",()=>{this.runFeature("restore reading",async()=>{await this.readingProgressManager.restoreProgress()&&this.anchorManager.setAnchor(this.readingProgressManager.restoredTop)})},500)}),this.runFeature("page width",()=>this.widthStyleManager.apply()),this.runFeature("copy",()=>this.copyManager.init()),this.settings.tabSettings?.enabled!==!1&&this.runFeature("tab status",()=>this.tabRenameManager.start()),this.settings.promptQuickMenuEnabled!==!1&&this.promptQuickMenu.start(),this.runFeature("message selection",()=>this.messageSelectManager.start()),this.scrollLockManager.setEnabled(!!this.settings.preventAutoScroll);const t=Oe();t?.onMessage?.addListener&&(this.panelMessageHandler=e=>{e?.type==="ch-helper-toggle-panel"&&this.toggleCollapse()},t.onMessage.addListener(this.panelMessageHandler)),this.scope.listen(window,"chatgpt-helper-outline-auto-refresh",()=>{this.currentTab==="outline"&&this.refreshOutline()}),this.runFeature("onboarding",()=>this.maybeShowOnboarding())}},Dn=`
    :root[data-gh-mode="light"] {
        --gh-page-text: #202123;
        --gh-page-muted: #62676f;
        --gh-page-surface: #ffffff;
        --gh-page-sidebar: var(--gh-page-sidebar-bg-light, #f9f9f9);
        --gh-page-composer: var(--gh-page-composer-bg-light, #ffffff);
    }
    :root[data-gh-mode="dark"] {
        --gh-page-text: #ececf1;
        --gh-page-muted: #b4b4bd;
        --gh-page-surface: #212121;
        --gh-page-sidebar: var(--gh-page-sidebar-bg-dark, #171717);
        --gh-page-composer: var(--gh-page-composer-bg-dark, #2f2f2f);
    }
    /* Native markdown may retain a prose-invert class after a theme change.
       Override its semantic palette, leaving code blocks and embedded cards alone. */
    :root[data-gh-theme-active="true"] :is(main, [role="main"]) {
        color: var(--gh-page-text);
    }
    :root[data-gh-theme-active="true"] :is([data-markdown-text-style="assistant-message"], [data-message-author-role="assistant"] .markdown) {
        --tw-prose-body: var(--gh-page-text);
        --tw-prose-headings: var(--gh-page-text);
        --tw-prose-bold: var(--gh-page-text);
        --tw-prose-quotes: var(--gh-page-text);
        --tw-prose-counters: var(--gh-page-muted);
        --tw-prose-bullets: var(--gh-page-muted);
        color: var(--gh-page-text) !important;
    }
    :root[data-gh-theme-active="true"] :is([data-markdown-text-style="assistant-message"], [data-message-author-role="assistant"] .markdown) :is(p, h1, h2, h3, h4, h5, h6, li, strong, em, blockquote):not(pre *) {
        color: inherit;
    }
    :root[data-gh-page-theme="true"] [data-gh-theme-host-sidebar-shell="true"] {
        background: var(--gh-page-sidebar) !important;
    }
    :root[data-gh-page-theme="true"] [data-gh-theme-host-composer-surface="true"] {
        background: var(--gh-page-composer) !important;
    }
    :root[data-gh-page-theme="true"] :is(main, [role="main"]) a {
        color: var(--gh-page-link);
    }
    :root[data-gh-page-theme="true"] :is(main, [role="main"]) ::selection {
        background: var(--gh-page-selection);
    }

    /* An isolated body paints the negative wallpaper above its own background.
       No transform/filter is applied to an ancestor of native fixed UI. */
    :root[data-gh-bg-enabled="true"] body { isolation: isolate; }
    #chatgpt-helper-theme-bg-layer {
        position: fixed;
        inset: calc(var(--gh-bg-blur, 5px) * -2);
        z-index: -1;
        pointer-events: none;
        display: none;
        background: var(--gh-bg-image, none) center / cover no-repeat;
        filter: blur(var(--gh-bg-blur, 5px));
    }
    :root[data-gh-bg-enabled="true"] #chatgpt-helper-theme-bg-layer { display: block; }
    :root[data-gh-bg-enabled="true"] :is(
        [data-gh-theme-host-clear="true"],
        [data-gh-theme-host-main="true"],
        [data-gh-theme-host-chat-list="true"],
        [data-gh-theme-host-sidebar="true"],
        [data-gh-theme-host-composer="true"],
        [data-gh-theme-host-composer-surface="true"]
    ) {
        background: transparent !important;
        box-shadow: none !important;
    }
    /* The current thread shell paints an opaque surface in ::before. Its own
       computed background is transparent, so clearing only the element misses it. */
    :root[data-gh-bg-enabled="true"] [data-gh-theme-host-clear="true"]::before,
    :root[data-gh-bg-enabled="true"] [data-gh-theme-host-clear="true"]::after {
        background: transparent !important;
        box-shadow: none !important;
    }
    :root[data-gh-bg-enabled="true"] [data-gh-theme-host-sidebar-shell="true"] {
        --sidebar-mask-bg: transparent;
        --sidebar-surface-primary: transparent;
        --sidebar-surface-secondary: transparent;
        --sidebar-surface-tertiary: transparent;
        background: transparent !important;
    }
    :root[data-gh-bg-enabled="true"] :is([data-gh-theme-host-sidebar-shell="true"], [data-gh-theme-host-composer-surface="true"]) {
        isolation: isolate;
    }
    [data-gh-theme-relative="true"] { position: relative; }
    .gh-theme-glass-layer {
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        border-radius: inherit;
        background: var(--gh-page-sidebar);
        backdrop-filter: blur(var(--gh-panel-blur, 14px));
        box-shadow: inset 0 0 0 1px var(--gh-panel-card-border);
    }
    .gh-theme-glass-layer.gh-glass-composer {
        background: var(--gh-page-composer);
        backdrop-filter: blur(var(--gh-composer-blur, 16px));
        box-shadow: inset 0 0 0 1px var(--gh-msg-border), var(--gh-composer-shadow);
    }
    :root[data-gh-bg-enabled="true"][data-gh-sidebar-enhance="true"][data-gh-mode="light"] :is(.gh-glass-sidebar, #chatgpt-helper-right) {
        box-shadow: inset 0 0 0 9999px rgba(255,255,255,var(--gh-sidebar-enhance-alpha, .2)) !important;
    }
    :root[data-gh-bg-enabled="true"][data-gh-sidebar-enhance="true"][data-gh-mode="dark"] :is(.gh-glass-sidebar, #chatgpt-helper-right) {
        box-shadow: inset 0 0 0 9999px rgba(15,15,16,var(--gh-sidebar-enhance-alpha-dark, .08)) !important;
    }
    :root[data-gh-bg-enabled="false"] .gh-theme-glass-layer { display: none; }
    :root[data-gh-bg-enabled="true"] [data-gh-theme-host-sidebar-shell="true"] :is(a, button):hover {
        background: var(--gh-sidebar-button-bg);
    }
    :root[data-gh-bg-enabled="true"] #chatgpt-helper-right {
        background: var(--gh-right-overlay) !important;
        backdrop-filter: blur(var(--gh-panel-blur));
        transition: transform .2s ease, width .2s ease;
    }
    /* A single glass plane per sidebar. Repeated child filters made small changes
       invisible, and gave the right panel a much denser surface than the left. */
    :root[data-gh-bg-enabled="true"] #chatgpt-helper-right * {
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
    }
    :root[data-gh-bg-enabled="true"][data-gh-msg-glass="true"] [data-oai-writing-block-surface] {
        --wb-surface-primary: transparent;
        --oai-wb-surface-primary: transparent;
        background: transparent !important;
    }
    :root[data-gh-bg-enabled="true"] #chatgpt-helper-content { background: transparent !important; }
    :root[data-gh-bg-enabled="true"] :is(#chatgpt-helper-tabs, .chatgpt-helper-search-bar, .chatgpt-helper-categories, .outline-fixed-toolbar) {
        background: var(--gh-panel-card-bg) !important;
    }
    :root[data-gh-bg-enabled="true"] :is(.chatgpt-helper-prompt-item, .outline-item.user-query-node, .chatgpt-helper-theme-block) {
        background: var(--gh-panel-card-bg) !important;
        border-color: var(--gh-panel-card-border);
    }
    :root[data-gh-bg-enabled="true"][data-gh-msg-glass="true"] :is([data-user-message-bubble="true"], [data-message-author-role="user"] .whitespace-pre-wrap) {
        background: var(--gh-msg-user-bg) !important;
        backdrop-filter: blur(var(--gh-msg-blur));
        border-radius: 24px;
        box-shadow: inset 0 0 0 1px var(--gh-msg-border), var(--gh-msg-shadow);
    }
    :root[data-gh-bg-enabled="true"][data-gh-msg-glass="true"] :is([data-markdown-text-style="assistant-message"], [data-message-author-role="assistant"] .markdown) {
        background: var(--gh-msg-assistant-bg) !important;
        backdrop-filter: blur(var(--gh-msg-blur));
        border-radius: 24px;
        padding: 14px 18px;
        box-shadow: inset 0 0 0 1px var(--gh-msg-border), var(--gh-msg-shadow);
    }
`,Hn={getThemeConfig(){return(!this.settings.themeConfig||typeof this.settings.themeConfig!="object")&&(this.settings.themeConfig=Mt(null,this.settings.themeMode)),this.settings.themeConfig},updateThemeButtons(){const t=this.currentEffectiveTheme==="dark",e=document.getElementById("quick-btn-theme");e&&ke(e,t?"moon":"sun",{size:18,className:"chatgpt-helper-quick-btn-icon"});const r=document.getElementById("chatgpt-helper-header-theme-btn");r&&ke(r,t?"sun":"moon",{size:15})},syncHelperThemeMode(t){const e=t==="dark"?"dark":"light";for(const n of[document.documentElement,document.body])n.getAttribute("data-gh-mode")!==e&&n.setAttribute("data-gh-mode",e);const r=this.currentEffectiveTheme!==e;this.currentEffectiveTheme=e,(r||!this.themeButtonsInitialized)&&(this.themeButtonsInitialized=!0,this.updateThemeButtons())},getSystemPreferredTheme(){try{if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)return"dark"}catch{}return"light"},stopSystemThemeListener(){if(!(!this.systemThemeMediaQuery||!this.systemThemeListener)){try{typeof this.systemThemeMediaQuery.removeEventListener=="function"?this.systemThemeMediaQuery.removeEventListener("change",this.systemThemeListener):typeof this.systemThemeMediaQuery.removeListener=="function"&&this.systemThemeMediaQuery.removeListener(this.systemThemeListener)}catch{}this.systemThemeMediaQuery=null,this.systemThemeListener=null}},startSystemThemeListener(){if(this.stopSystemThemeListener(),!window.matchMedia)return;const t=window.matchMedia("(prefers-color-scheme: dark)"),e=()=>{if(this.getThemeConfig().appearanceMode!=="system")return;const n=t.matches?"dark":"light";this.applyEffectiveTheme(n,{preferNative:!1,persist:!1,fromSystem:!0})};try{typeof t.addEventListener=="function"?t.addEventListener("change",e):typeof t.addListener=="function"&&t.addListener(e)}catch{}this.systemThemeMediaQuery=t,this.systemThemeListener=e},detectEffectiveThemeFromDom(){for(const t of[document.documentElement,document.body]){if(t.classList.contains("dark"))return"dark";if(t.classList.contains("light"))return"light";const e=t.getAttribute("data-theme");if(e==="dark"||e==="light")return e;const r=t.style.colorScheme;if(r==="dark"||r==="light")return r}return this.getSystemPreferredTheme()},directApplyPageTheme(t){const e=t==="dark"?"dark":"light",r=document.documentElement;r.classList.remove("dark-theme","light-theme",e==="dark"?"light":"dark"),r.classList.add(e),document.body.classList.remove("dark","light","dark-theme","light-theme"),document.body.style.removeProperty("color-scheme"),document.body.removeAttribute("data-theme"),document.body.removeAttribute("data-mode"),r.style.colorScheme!==e&&(r.style.colorScheme=e),r.getAttribute("data-theme")!==e&&r.setAttribute("data-theme",e),r.hasAttribute("data-appearance-theme")&&r.setAttribute("data-appearance-theme",e),r.hasAttribute("data-mode")&&r.setAttribute("data-mode",e);try{const n=this.getThemeConfig().appearanceMode==="system"?"system":e;localStorage.setItem("theme",n)}catch{}this.syncHelperThemeMode(e),this.syncNativeThemeScopes(e)},syncNativeThemeScopes(t=this.currentEffectiveTheme,e=this.adapter.getChatContainer()){const r=new Set;e?.querySelectorAll("[data-dil-message-id], [data-oai-writing-block-surface]").forEach(n=>{if(se(n))return;const a=n.closest("[data-theme]");a&&a!==document.documentElement&&a!==document.body&&r.add(a)});for(const n of r)n.getAttribute("data-gh-native-theme")!=="true"&&n.setAttribute("data-gh-native-theme","true"),n.getAttribute("data-theme")!==t&&n.setAttribute("data-theme",t)},async applyEffectiveTheme(t,e={}){const r=t==="dark"?"dark":"light";return this.directApplyPageTheme(r),this.settings.themeMode=r,e.persist&&this.saveSettings(),this.updateThemeVisualState(),this.themeModalRefs&&this.syncThemeModalState(),r},async applyAppearanceMode(t,e={}){const r={persist:!0,showToast:!1,preferNative:!0,...e},n=this.getThemeConfig(),a=["system","light","dark"].includes(t)?t:"system";if(n.appearanceMode=a,n.updatedAt=new Date().toISOString(),a==="system"){this.startSystemThemeListener();const o=this.getSystemPreferredTheme();await this.applyEffectiveTheme(o,{preferNative:!1,persist:!1,fromSystem:!0})}else this.stopSystemThemeListener(),await this.applyEffectiveTheme(a,{preferNative:r.preferNative,persist:!1});r.persist&&this.saveSettings(),r.showToast&&(a==="dark"?this.showToast(this.t("themeSwitchedDark")):a==="light"&&this.showToast(this.t("themeSwitchedLight")))},applyThemePresetVariables(t,e=!0){const r=this.getThemeConfig(),n=Ce(t),a=r.presetKey!==n.key;r.presetKey=n.key,a&&(r.updatedAt=new Date().toISOString(),e&&this.saveSettings()),this.updateThemeVisualState(),this.themeModalRefs&&this.syncThemeModalState()},clearThemeHostMarks(){for(const[t,e]of this.themeHostMarks??[])for(const r of e)t.removeAttribute(r);this.themeHostMarks=null},refreshThemeHostTargets(){const t=this.adapter.getChatContainer();this.syncNativeThemeScopes(this.currentEffectiveTheme,t);const e=new Map,r=(h,p)=>{h instanceof HTMLElement&&(e.has(h)||e.set(h,new Set),e.get(h).add(p))},n=(h,p=document.body)=>{if(!se(h))for(let c=h;c&&c!==p&&!e.get(c)?.has("data-gh-theme-host-clear");c=c.parentElement)r(c,"data-gh-theme-host-clear")};r(t,"data-gh-theme-host-main"),r(t,"data-gh-theme-host-chat-list"),n(t),t?.querySelectorAll('.thread-scroll-container, [data-thread-find-target="conversation"], [data-thread-user-message-navigation-content]').forEach(h=>{n(h,t)}),this.adapter.getChatMessages(t).forEach(h=>{n(h.parentElement,t)});const o=this.findSidebarShellByGeometry();r(o,"data-gh-theme-host-sidebar-shell"),r(o,"data-gh-theme-host-sidebar"),n(o),o?.querySelectorAll('nav, [role="navigation"]').forEach(h=>n(h,o));for(const h of o?.children||[])h.matches('.gh-theme-glass-layer, [role="dialog"], [role="menu"]')||r(h,"data-gh-theme-host-clear");this.themeHostLastFoundShell=!!o;const i=this.adapter.findTextarea(t),s=i?.closest('[data-composer-body], form, [data-testid="composer"]'),l=i?.closest('[data-composer-surface-variant], [data-composer-surface], [class*="bg-token"][class*="rounded"], [class*="bg-token"][class*="superellipse"]')||s?.querySelector('[class*="bg-token"][class*="rounded"], [class*="bg-token"][class*="superellipse"]')||s;r(s,"data-gh-theme-host-composer"),r(l,"data-gh-theme-host-composer-surface"),n(l);for(let h=l?.parentElement;h&&h!==t&&h!==document.body;h=h.parentElement)for(const p of h.children)p.matches(".pointer-events-none.absolute.inset-x-0.bg-surface")&&!p.contains(i)&&r(p,"data-gh-theme-host-clear");for(const[h,p]of this.themeHostMarks??[]){const c=e.get(h);for(const u of p)c?.has(u)||h.removeAttribute(u)}for(const[h,p]of e)for(const c of p)h.getAttribute(c)!=="true"&&h.setAttribute(c,"true");this.themeHostMarks=e,this.isBackgroundEnabled()&&(o&&this.ensureThemeGlassLayer(o,"sidebar"),l&&this.ensureThemeGlassLayer(l,"composer"),this.ensureThemeBackgroundLayer()),this.themeHostTargets={main:t,sidebar:o,composer:s,surface:l}},queueThemeHostRefresh(){this.destroyed||this.themeHostRefreshQueued||(this.themeHostRefreshQueued=!0,this.themeHostRefreshTimer=setTimeout(()=>{this.themeHostRefreshQueued=!1,this.themeHostRefreshTimer=null,this.destroyed||this.refreshThemeHostTargets()},80))},findSidebarShellByGeometry(){const t=document.querySelectorAll('#stage-slideover-sidebar, #stage-sidebar-tiny-bar, [data-testid="sidebar"], nav[aria-label], aside');for(const e of t){if(e.closest('[id^="chatgpt-helper"]'))continue;const r=e.getBoundingClientRect();if(r.width>=40&&r.width<=Math.max(520,innerWidth*.42)&&r.height>=innerHeight*.4&&r.left<100)return e}return null},startThemeHostWatchdog(){this.themeHostWatchdog||(this.themeHostWatchdog=new MutationObserver(t=>{t.some(e=>se(e.target)?!1:e.type==="attributes"?e.attributeName==="data-app-shell-active-page"||e.target.matches('[data-app-shell-active-page], [data-app-shell-page-surface], main, [role="main"]')?!0:e.target.matches('[data-gh-native-theme="true"]')&&e.target.getAttribute("data-theme")!==this.currentEffectiveTheme:[...e.addedNodes].some(r=>r.nodeType===1&&(r.matches("[data-theme], [data-dil-message-id]")||r.querySelector("[data-dil-message-id]")))?!0:e.target.closest?.('[id^="chatgpt-helper"], [data-message-author-role], [data-markdown-text-style]')?!1:[...e.addedNodes,...e.removedNodes].some(r=>r.nodeType===1&&!r.matches?.('[id^="chatgpt-helper"], .gh-theme-glass-layer')))&&this.queueThemeHostRefresh()}),this.themeHostWatchdog.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-theme","data-app-shell-active-page","style","class","hidden","aria-hidden","inert"]}))},stopThemeHostWatchdog(){this.themeHostWatchdog?.disconnect(),this.themeHostWatchdog=null,clearTimeout(this.themeHostRefreshTimer),this.themeHostRefreshTimer=null,this.themeHostRefreshQueued=!1},isBackgroundEnabled(){return document.documentElement.getAttribute("data-gh-bg-enabled")==="true"},ensureThemeGlassLayer(t,e){if(!(t instanceof HTMLElement))return null;try{getComputedStyle(t).position==="static"&&t.setAttribute("data-gh-theme-relative","true")}catch{}const r=e==="composer"?"chatgpt-helper-glass-composer":"chatgpt-helper-glass-sidebar";let n=document.getElementById(r);return n&&n.parentElement!==t&&(n.remove(),n=null),n||(n=document.createElement("div"),n.id=r,n.className=`gh-theme-glass-layer gh-glass-${e}`,n.setAttribute("aria-hidden","true"),t.appendChild(n)),n},removeThemeGlassLayers(){document.querySelectorAll(".gh-theme-glass-layer").forEach(t=>t.remove()),document.querySelectorAll("[data-gh-theme-relative]").forEach(t=>t.removeAttribute("data-gh-theme-relative"))},probeThemeCoverStack(){const t=[],e=(a,o,i,s)=>{if(!(o instanceof HTMLElement))return;const l=o.getBoundingClientRect();l.width<40||l.height<40||t.push({label:a,x:Math.round(l.left+l.width*i),y:Math.round(l.top+l.height*s)})};e("main",document.querySelector("main")||document.querySelector('[role="main"]'),.5,.3),e("sidebar",document.querySelector('[data-gh-theme-host-sidebar-shell="true"]'),.5,.5),e("composer",document.querySelector('[data-gh-theme-host-composer-surface="true"]'),.5,.5);const r=a=>typeof a.id=="string"&&(a.id.startsWith("chatgpt-helper")||a.id==="chatgpt-helper-theme-bg-layer")||typeof a.className=="string"&&a.className.includes("chatgpt-helper"),n={};for(const a of t){const o=[],i=document.querySelectorAll("*");for(const s of i){if(!(s instanceof HTMLElement)||s===document.documentElement||s===document.body||r(s))continue;const l=s.getBoundingClientRect();if(l.width===0||l.height===0||a.x<l.left||a.x>l.right||a.y<l.top||a.y>l.bottom)continue;const h=getComputedStyle(s),p=/^rgba\((?:\d+,\s*){3},\s*([\d.]+)\)/.exec(h.backgroundColor),c=p?parseFloat(p[1]):h.backgroundColor!=="transparent"&&h.backgroundColor!==""?1:0,u=h.backgroundImage!=="none",g=h.backdropFilter!=="none"&&h.backdropFilter!=="";c<=.04&&!u&&!g||o.push({tag:s.tagName.toLowerCase(),id:s.id||void 0,cls:(typeof s.className=="string"?s.className:"").slice(0,80)||void 0,bg:h.backgroundColor.slice(0,36),bi:u?h.backgroundImage.slice(0,50):void 0,bdk:g?h.backdropFilter.slice(0,30):void 0,z:h.zIndex,pos:h.position})}n[a.label]=o.slice(0,12)}return n},collectThemeDiagnostics(){const t=document.querySelector('[data-gh-theme-host-sidebar-shell="true"]'),e=i=>{if(!i)return null;const s=i.getBoundingClientRect();return{tag:i.tagName.toLowerCase(),id:i.id||void 0,cls:(typeof i.className=="string"?i.className:"").slice(0,120)||void 0,rect:{x:Math.round(s.x),y:Math.round(s.y),w:Math.round(s.width),h:Math.round(s.height)},attrs:Array.from(i.attributes).filter(l=>l.name.startsWith("data-gh")).map(l=>l.name)}},r=i=>{if(!i)return null;const s=getComputedStyle(i);return{backgroundColor:s.backgroundColor,backgroundImage:s.backgroundImage.slice(0,90),backdropFilter:s.backdropFilter.slice(0,40),boxShadow:s.boxShadow.slice(0,90),opacity:s.opacity,zIndex:s.zIndex,position:s.position}};let n=[];try{n=Array.from(document.querySelectorAll('#stage-slideover-sidebar, [data-testid="sidebar"], [data-testid*="sidebar"], nav[aria-label], aside[aria-label]')).slice(0,8).map(i=>({...e(i),computed:r(i)}))}catch(i){n=["query failed: "+i.message]}const a=document.getElementById("chatgpt-helper-theme-bg-layer"),o=document.documentElement.style;return{version:We,url:location.href.slice(0,120),viewport:{w:window.innerWidth,h:window.innerHeight},rootAttrs:{bgEnabled:document.documentElement.getAttribute("data-gh-bg-enabled"),mode:document.documentElement.getAttribute("data-gh-mode"),pageTheme:document.documentElement.getAttribute("data-gh-page-theme")},themeConfig:this.getThemeConfig(),hasBackgroundObjectUrl:!!this.themeBackgroundObjectUrl,backgroundReadError:this.themeBackgroundReadError||null,sidebarShell:e(t),sidebarShellComputed:r(t),bgLayerComputed:a?{display:getComputedStyle(a).display,hasImage:getComputedStyle(a).backgroundImage.includes("url"),filter:getComputedStyle(a).filter.slice(0,60),zIndex:getComputedStyle(a).zIndex}:"missing",rootInlineVars:{sidebarBgDark:o.getPropertyValue("--gh-page-sidebar-bg-dark").slice(0,90),sidebarBgLight:o.getPropertyValue("--gh-page-sidebar-bg-light").slice(0,90),panelBlur:o.getPropertyValue("--gh-panel-blur"),enhanceAlphaDark:o.getPropertyValue("--gh-sidebar-enhance-alpha-dark")},sidebarCandidates:n,glassLayers:Array.from(document.querySelectorAll(".gh-theme-glass-layer")).map(i=>{const s=getComputedStyle(i);return{id:i.id,host:i.parentElement?i.parentElement.tagName.toLowerCase()+(i.parentElement.id?"#"+i.parentElement.id:""):null,backdropFilter:s.backdropFilter.slice(0,40),zIndex:s.zIndex,position:s.position,pointerEvents:s.pointerEvents}}),geometricShell:e(this.findSidebarShellByGeometry()),coverProbe:(()=>{try{return this.probeThemeCoverStack()}catch(i){return"probe failed: "+i.message}})()}},ensureThemeRuntimeStyle(){if(document.getElementById("chatgpt-helper-theme-runtime-style"))return;const t=document.createElement("style");t.id="chatgpt-helper-theme-runtime-style",t.textContent=Dn,document.head.appendChild(t),this.themeRuntimeStyleReady=!0},ensureThemeBackgroundLayer(){let t=document.getElementById("chatgpt-helper-theme-bg-layer");return t||(t=document.createElement("div"),t.id="chatgpt-helper-theme-bg-layer",t.setAttribute("aria-hidden","true"),document.body.prepend(t)),t},sanitizeCssUrl(t){return t?`url("${String(t).replace(/\\/g,"\\\\").replace(/"/g,'\\"')}")`:"none"},revokeThemeBackgroundObjectUrl(){if(this.themeBackgroundObjectUrl){try{URL.revokeObjectURL(this.themeBackgroundObjectUrl)}catch{}this.themeBackgroundObjectUrl=null,this.themeBackgroundObjectAssetId=null}},async refreshThemeBackgroundState(){if(this.destroyed)return;const t=this.themeBackgroundRevision=(this.themeBackgroundRevision||0)+1,e=this.getThemeConfig(),r=e.backgroundAssetId;if(!e.backgroundImageEnabled||!r){this.revokeThemeBackgroundObjectUrl(),this.updateThemeVisualState(),this.themeModalRefs&&this.syncThemeModalState();return}if(this.themeBackgroundObjectAssetId===r&&this.themeBackgroundObjectUrl){this.updateThemeVisualState(),this.themeModalRefs&&this.syncThemeModalState();return}try{const n=await this.themeAssetRepository.getAsset(r),a=this.getThemeConfig();if(this.destroyed||t!==this.themeBackgroundRevision||a.backgroundAssetId!==r||!a.backgroundImageEnabled)return;const o=n?.blob?URL.createObjectURL(n.blob):null;this.revokeThemeBackgroundObjectUrl(),this.themeBackgroundObjectUrl=o,this.themeBackgroundObjectAssetId=o?r:null,this.themeBackgroundReadError=o?null:"missing"}catch(n){if(this.destroyed||t!==this.themeBackgroundRevision)return;this.themeBackgroundReadError="unavailable",console.error("[ChatGPT Helper] \u8BFB\u53D6\u80CC\u666F\u56FE\u7247\u5931\u8D25\uFF0C\u5DF2\u4FDD\u7559\u914D\u7F6E:",n)}this.updateThemeVisualState(),this.themeModalRefs&&this.syncThemeModalState()},scheduleThemeSettingSave(){this.themeSettingSaveTimer&&clearTimeout(this.themeSettingSaveTimer),this.themeSettingSaveTimer=setTimeout(()=>{this.themeSettingSaveTimer=null;try{this.saveSettings()}catch(t){console.error("[ChatGPT Helper] \u4FDD\u5B58\u4E3B\u9898\u8BBE\u7F6E\u5931\u8D25:",t)}},250)},syncThemeSurfaceVariables(t){const e=document.documentElement,r=this.currentEffectiveTheme==="dark",n=this.getThemeConfig(),a=Ce(n.presetKey),o=Et(a,{isDark:r,canRenderBackground:t,messageIntensity:n.messageGlassIntensity,panelIntensity:n.panelGlassIntensity});Object.entries(o).forEach(([i,s])=>{e.style.getPropertyValue(i)!==s&&e.style.setProperty(i,s)})},updateThemeVisualState(){this.ensureThemeRuntimeStyle();const t=this.getThemeConfig(),e=!!(t.backgroundImageEnabled&&this.themeBackgroundObjectUrl&&this.themeBackgroundObjectAssetId===t.backgroundAssetId),r=document.documentElement,n=!Ce(t.presetKey).isOriginal;this.syncHelperThemeMode(this.detectEffectiveThemeFromDom()),(!this.themeHostTargets||e!==this.themeHadBackground)&&this.queueThemeHostRefresh(),this.themeHadBackground=e,r.setAttribute("data-gh-theme-active","true"),r.setAttribute("data-gh-theme-preset",t.presetKey||pe.presetKey),r.setAttribute("data-gh-page-theme",n?"true":"false"),r.setAttribute("data-gh-bg-enabled",e?"true":"false"),r.setAttribute("data-gh-msg-glass",t.messageGlassEnabled?"true":"false"),r.setAttribute("data-gh-sidebar-enhance",t.sidebarTextEnhanceEnabled?"true":"false"),r.style.setProperty("--gh-bg-image",this.sanitizeCssUrl(this.themeBackgroundObjectUrl)),r.style.setProperty("--gh-bg-blur",`${Math.round(K(t.backgroundBlurPx,0,20))}px`);const a=(K(t.sidebarTextEnhanceIntensity,0,100)/100*.65).toFixed(3);r.style.setProperty("--gh-sidebar-enhance-alpha",a),r.style.setProperty("--gh-sidebar-enhance-alpha-dark",a),this.syncThemeSurfaceVariables(e);const o=this.ensureThemeBackgroundLayer();o.style.display=e?"block":"none",o.style.backgroundImage=this.sanitizeCssUrl(this.themeBackgroundObjectUrl),e||this.removeThemeGlassLayers(),this.themeModalRefs&&this.updateThemePreviewCard()},validateThemeBackgroundFile(t){if(!t||!(t instanceof File))throw new Error(this.t("themeImageLoadFailed"));if(!or.includes(t.type))throw new Error(this.t("themeInvalidType"));if(t.size>ar)throw new Error(this.t("themeFileTooLarge"))},async uploadThemeBackgroundFile(t){this.validateThemeBackgroundFile(t);const e=this.themeAssetOperation=(this.themeAssetOperation||0)+1;if((await createImageBitmap(t).catch(()=>{throw new Error(this.t("themeImageLoadFailed"))})).close(),e!==this.themeAssetOperation)return;const n=await this.themeAssetRepository.putAsset(t,t.type);if(e!==this.themeAssetOperation){await this.themeAssetRepository.deleteAsset(n.id).catch(()=>{});return}const a=this.getThemeConfig(),o=a.backgroundAssetId;a.backgroundAssetId=n.id,a.backgroundImageEnabled=!0,a.updatedAt=new Date().toISOString(),this.saveSettings(),await this.refreshThemeBackgroundState(),o&&o!==n.id&&await this.themeAssetRepository.deleteAsset(o).catch(()=>{}),e===this.themeAssetOperation&&this.showToast(this.t("themeUploadSuccess"))},async removeThemeBackgroundFile(){this.themeAssetOperation=(this.themeAssetOperation||0)+1;const t=this.getThemeConfig(),e=t.backgroundAssetId;t.backgroundImageEnabled=!1,t.backgroundAssetId=null,t.updatedAt=new Date().toISOString(),this.saveSettings(),await this.refreshThemeBackgroundState(),e&&await this.themeAssetRepository.deleteAsset(e).catch(()=>{}),this.showToast(this.t("themeBackgroundRemoved"))},async initializeThemeSystem(){if(this.destroyed)return;const t=this.getThemeConfig();this.refreshThemeHostTargets(),this.applyThemePresetVariables(t.presetKey,!1),await this.applyAppearanceMode(t.appearanceMode,{persist:!1,showToast:!1,preferNative:!1}),await this.refreshThemeBackgroundState(),!this.destroyed&&(this.queueThemeHostRefresh(),this.startThemeHostWatchdog())},syncThemeModalState(){if(!this.themeModalRefs)return;const t=this.themeModalRefs,e=this.getThemeConfig(),r=!!(e.backgroundImageEnabled&&this.themeBackgroundObjectUrl&&this.themeBackgroundObjectAssetId===e.backgroundAssetId);t.appearanceButtons.system.classList.toggle("active",e.appearanceMode==="system"),t.appearanceButtons.light.classList.toggle("active",e.appearanceMode==="light"),t.appearanceButtons.dark.classList.toggle("active",e.appearanceMode==="dark"),t.presetButtons.forEach(n=>{const a=n.dataset.presetKey===e.presetKey;n.classList.toggle("active",a)}),t.wallpaperEnable.checked=e.backgroundImageEnabled&&!!e.backgroundAssetId,t.blurRange.disabled=!r,t.messageGlass.disabled=!r,t.panelGlassIntensityRange.disabled=!r,t.sidebarEnhance.disabled=!r,t.blurRange.value=`${Math.round(K(e.backgroundBlurPx,0,20))}`,t.blurValue.textContent=`${Math.round(K(e.backgroundBlurPx,0,20))}px`,t.messageGlass.checked=!!e.messageGlassEnabled,t.messageGlassIntensityRange.disabled=!r||!e.messageGlassEnabled,t.messageGlassIntensityRange.value=`${Math.round(K(e.messageGlassIntensity,0,100))}`,t.messageGlassIntensityValue.textContent=`${Math.round(K(e.messageGlassIntensity,0,100))}%`,t.panelGlassIntensityRange.value=`${Math.round(K(e.panelGlassIntensity,0,100))}`,t.panelGlassIntensityValue.textContent=`${Math.round(K(e.panelGlassIntensity,0,100))}%`,t.sidebarEnhance.checked=!!e.sidebarTextEnhanceEnabled,t.sidebarEnhanceRange.disabled=!r||!e.sidebarTextEnhanceEnabled,t.sidebarEnhanceRange.value=`${Math.round(K(e.sidebarTextEnhanceIntensity,0,100))}`,t.sidebarEnhanceValue.textContent=`${Math.round(K(e.sidebarTextEnhanceIntensity,0,100))}%`,t.removeFileBtn.disabled=!e.backgroundAssetId,t.wallpaperBlock&&t.wallpaperBlock.classList.toggle("no-wallpaper",!r),t.uploadDrop.classList.toggle("has-image",r),t.uploadBg.style.backgroundImage=r?this.sanitizeCssUrl(this.themeBackgroundObjectUrl):"none",this.updateThemePreviewCard()},updateThemePreviewCard(){if(!this.themeModalRefs)return;const t=this.themeModalRefs,e=this.getThemeConfig(),r=!!(e.backgroundImageEnabled&&this.themeBackgroundObjectUrl&&this.themeBackgroundObjectAssetId===e.backgroundAssetId),n=this.currentEffectiveTheme==="dark",a=Ce(e.presetKey),o=!Ce(e.presetKey).isOriginal,i=Et(a,{isDark:n,canRenderBackground:r,messageIntensity:e.messageGlassIntensity,panelIntensity:e.panelGlassIntensity}),s=r||o?n?i["--gh-page-sidebar-bg-dark"]:i["--gh-page-sidebar-bg-light"]:n?"rgba(15, 23, 42, 0.920)":"rgba(255, 255, 255, 0.960)",l=r||o?n?i["--gh-page-composer-bg-dark"]:i["--gh-page-composer-bg-light"]:n?"#334155":"#ffffff",h="transparent",p=r||o?i["--gh-msg-user-bg"]:n?"rgba(51, 65, 85, 0.940)":"rgba(255,255,255,0.920)",c=r&&e.messageGlassEnabled,u=c?i["--gh-msg-assistant-bg"]:"transparent",g=i?i["--gh-panel-card-border"]:n?"rgba(255,255,255,0.10)":"rgba(255,255,255,0.32)",k=i?i["--gh-msg-border"]:g;t.preview.classList.toggle("has-bg",r),t.previewBg.style.backgroundImage=r?this.sanitizeCssUrl(this.themeBackgroundObjectUrl):"none",t.preview.style.setProperty("--gh-preview-blur",`${Math.round(K(e.backgroundBlurPx,0,20))}px`),t.previewNav.style.background=s,t.previewNav.style.border=`1px solid ${g}`,t.previewNav.style.boxShadow=e.sidebarTextEnhanceEnabled&&r?`inset 0 0 0 9999px rgba(${n?"15,15,16":"255,255,255"},${(K(e.sidebarTextEnhanceIntensity,0,100)/100*.65).toFixed(3)}), inset 0 0 0 1px ${g}`:`inset 0 0 0 1px ${g}`,t.previewNav.style.backdropFilter=r&&i?`blur(${i["--gh-panel-blur"]})`:"none",t.previewChat.style.background=h,t.previewChat.style.border="1px solid transparent",t.previewUserMsg.style.background=p,t.previewAssistantMsg.style.background=u,t.previewUserMsg.style.border=`1px solid ${k}`,t.previewAssistantMsg.style.border=c?`1px solid ${k}`:"1px solid transparent",t.previewUserMsg.style.padding=r?e.messageGlassEnabled?"10px 12px":"8px 10px":"10px 12px",t.previewAssistantMsg.style.padding=c?"14px 18px":"0",t.previewUserMsg.style.borderRadius=r?e.messageGlassEnabled?"24px":"18px":"20px",t.previewAssistantMsg.style.borderRadius=c?"28px":"0",t.previewAssistantMsg.style.backdropFilter=c?`blur(${i["--gh-msg-blur"]})`:"none",t.previewUserMsg.style.backdropFilter=(e.messageGlassEnabled||!r)&&r&&i?`blur(${i["--gh-msg-blur"]})`:"none",t.previewAssistantMsg.style.boxShadow=c?`inset 0 0 0 1px ${k}`:"none",t.previewAssistantMsg.style.color="",t.previewInput.style.background=l,t.previewInput.style.border=`1px solid ${k}`,t.previewInput.style.backdropFilter=r&&i?`blur(${i["--gh-composer-blur"]})`:"none",t.previewInput.style.boxShadow=r&&i?`inset 0 0 0 1px ${k}`:"none"},openAboutModal(t=null){if(this.aboutModal?.isConnected){this.aboutModal.classList.add("open"),this.aboutModal.querySelector(".chatgpt-helper-about-close")?.focus({preventScroll:!0});return}this.aboutModalTrigger=t?.focus?t:document.activeElement;const e=gr()||{},r=e.name||"ChatGPT Helper",n=e.version||We,a="chatgpt-helper-about-title",o="chatgpt-helper-about-description",i=d("div",{id:"chatgpt-helper-about-modal"}),s=d("div",{className:"chatgpt-helper-about-dialog"});s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),s.setAttribute("aria-labelledby",a),s.setAttribute("aria-describedby",o);const l=d("div",{className:"chatgpt-helper-about-header"});l.appendChild(d("div",{className:"chatgpt-helper-about-hero-glow","aria-hidden":"true"}));const h=d("div",{className:"chatgpt-helper-about-title-wrap"});h.appendChild(qe({size:44,className:"chatgpt-helper-about-logo",title:r}));const p=d("div",{className:"chatgpt-helper-about-title-text"}),c=d("div",{className:"chatgpt-helper-about-name-row"});c.appendChild(d("h2",{className:"chatgpt-helper-about-name",id:a},r)),c.appendChild(d("div",{className:"chatgpt-helper-about-badge"},`v${n}`)),p.appendChild(c),p.appendChild(d("p",{className:"chatgpt-helper-about-tagline",id:o},this.t("aboutTagline")||"A focused productivity layer designed for heavy ChatGPT users")),h.appendChild(p);const u=d("button",{className:"chatgpt-helper-about-close",type:"button",title:this.t("aboutClose")||"Close","aria-label":this.t("aboutClose")||"Close"});u.appendChild(j("close",{size:16})),l.appendChild(h),l.appendChild(u);const g=d("div",{className:"chatgpt-helper-about-body"}),k=d("div",{className:"chatgpt-helper-about-shell"}),b=(H,_={})=>{const G=d("section",{className:`chatgpt-helper-about-section${_.compact?" compact":""}${_.featured?" featured":""}${_.name?` ${_.name}`:""}`}),V=d("div",{className:"chatgpt-helper-about-section-head"});if(_.icon){const m=d("span",{className:"chatgpt-helper-about-section-icon"});m.appendChild(j(_.icon,{size:15,strokeWidth:"2.2"})),V.appendChild(m)}return V.appendChild(d("h3",{className:"chatgpt-helper-about-section-title"},H)),G.appendChild(V),_.text&&G.appendChild(d("p",{className:"chatgpt-helper-about-section-text"},_.text)),_.bodyNode&&G.appendChild(_.bodyNode),_.actions&&_.actions.children.length&&G.appendChild(_.actions),G},T=()=>d("div",{className:"chatgpt-helper-about-actions"}),y=(H,_={})=>{const G=d("button",{className:`chatgpt-helper-about-link-btn ${_.variant||"ghost"}${_.disabled?" disabled":""}`,type:"button",disabled:!!_.disabled,title:_.title||H});return _.icon&&G.appendChild(j(_.icon,{size:15,strokeWidth:"2.2"})),G.appendChild(d("span",{},H)),_.onClick&&!_.disabled&&G.addEventListener("click",_.onClick),G},M=d("div",{className:"chatgpt-helper-about-story"});M.appendChild(d("p",{className:"chatgpt-helper-about-section-text"},this.t("aboutMotivationContent")||"Built to keep everyday ChatGPT tools together and attention on the conversation."));const x=b(this.t("aboutMotivationTitle")||"Motivation",{bodyNode:M,icon:"info",name:"about-motivation",featured:!0}),I=d("ul",{className:"chatgpt-helper-about-feature-list"});[{icon:"edit",label:this.t("aboutFeaturePrompts")||"Prompt management and quick insertion"},{icon:"list",label:this.t("aboutFeatureOutline")||"Automatic outline generation and navigation"},{icon:"message",label:this.t("aboutFeatureConversations")||"Conversation organization and batch actions"},{icon:"export",label:this.t("aboutFeatureExport")||"Multi-format export and reading-position tools"}].forEach((H,_)=>{const G=d("li",{className:"chatgpt-helper-about-feature-item"}),V=d("span",{className:"chatgpt-helper-about-feature-icon"});V.appendChild(j(H.icon,{size:14,strokeWidth:"2.2"})),G.appendChild(V),G.appendChild(d("span",{className:"chatgpt-helper-about-feature-label"},H.label)),I.appendChild(G)});const q=b(this.t("aboutFeaturesTitle")||"Core Features",{bodyNode:I,icon:"list",name:"about-features",compact:!0}),w=b(this.t("aboutPrivacyTitle")||"Privacy & Permissions",{text:this.t("aboutPrivacy")||"All settings and data processing stay in your browser.",icon:"shield",name:"about-privacy",compact:!0}),N=d("div",{className:"chatgpt-helper-about-author-block"}),D=d("div",{className:"chatgpt-helper-about-avatar"});D.appendChild(d("img",{src:Oe()?.getURL("icons/author-avatar.png")||"icons/author-avatar.png",alt:this.t("aboutAuthorTitle"),width:64,height:64,loading:"lazy"})),N.appendChild(D),N.appendChild(d("p",{className:"chatgpt-helper-about-section-text chatgpt-helper-about-author-bio"},this.t("aboutAuthorBio")||"Author bio coming soon"));const v=T();v.appendChild(y(this.t("aboutAuthorGithub")||"Author GitHub",{variant:"ghost",icon:"user",onClick:()=>Xe(lr)}));const E=b(this.t("aboutAuthorTitle")||"About the Author",{bodyNode:N,actions:v,compact:!0,name:"about-author",icon:"user"}),C=d("div",{className:"chatgpt-helper-about-main-stack"}),A=d("div",{className:"chatgpt-helper-about-side-stack"});C.appendChild(x),C.appendChild(q),A.appendChild(w),A.appendChild(E),k.appendChild(C),k.appendChild(A),g.appendChild(k);const L=d("div",{className:"chatgpt-helper-about-footer"}),F=d("div",{className:"chatgpt-helper-about-footer-actions"});F.appendChild(y(this.t("aboutRepoButton")||"GitHub Repository",{variant:"primary",icon:"github",onClick:()=>Xe(sr)})),F.appendChild(y(this.t("aboutBugSupport")||"Submit Feedback",{variant:"ghost",icon:"message",onClick:()=>Xe(ir)})),L.appendChild(F),s.appendChild(l),s.appendChild(g),s.appendChild(L),i.appendChild(s),document.body.appendChild(i);const R=()=>this.closeAboutModal();u.addEventListener("click",R),this.aboutModalBackdropHandler=H=>{H.target===i&&R()},i.addEventListener("click",this.aboutModalBackdropHandler),this.aboutModalEscHandler=H=>{H.key==="Escape"&&(H.preventDefault(),R())},document.addEventListener("keydown",this.aboutModalEscHandler,!0),this.aboutModal=i,this.aboutModalFrame=requestAnimationFrame(()=>{this.aboutModalFrame=null,!(this.aboutModal!==i||!i.isConnected)&&(i.classList.add("open"),u.focus({preventScroll:!0}))})},closeAboutModal(){cancelAnimationFrame(this.aboutModalFrame),this.aboutModalFrame=null;const t=this.aboutModal,e=this.aboutModalTrigger;this.aboutModalBackdropHandler&&t?.removeEventListener("click",this.aboutModalBackdropHandler),this.aboutModalEscHandler&&document.removeEventListener("keydown",this.aboutModalEscHandler,!0),this.aboutModal=null,this.aboutModalTrigger=null,this.aboutModalBackdropHandler=null,this.aboutModalEscHandler=null,t?.remove(),!this.destroyed&&e?.isConnected&&e.focus({preventScroll:!0})},openThemeSettingsModal(t=null){if(this.themeModal?.isConnected){this.syncThemeModalState(),this.themeModal.classList.add("open"),this.themeModal.querySelector(".chatgpt-helper-theme-modal-close")?.focus({preventScroll:!0});return}this.themeModalTrigger=t?.focus?t:document.activeElement;const e=d("div",{id:"chatgpt-helper-theme-modal"}),r=d("div",{className:"chatgpt-helper-theme-modal-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"chatgpt-helper-theme-modal-title"}),n=d("div",{className:"chatgpt-helper-theme-modal-header"}),a=d("div",{className:"chatgpt-helper-theme-modal-title",id:"chatgpt-helper-theme-modal-title"});a.appendChild(j("settings",{size:16,className:"chatgpt-helper-theme-modal-title-icon"})),a.appendChild(d("span",{},this.t("themeDialogTitle")||"Theme")),n.appendChild(a);const o=d("button",{className:"chatgpt-helper-theme-modal-close",type:"button",title:"Close"});o.appendChild(j("close",{size:16})),n.appendChild(o);const i=d("div",{className:"chatgpt-helper-theme-modal-body"}),s=d("div",{className:"chatgpt-helper-theme-main chatgpt-helper-theme-workbench-settings"}),l=d("div",{className:"chatgpt-helper-theme-side chatgpt-helper-theme-workbench-preview"}),h=d("div",{className:"chatgpt-helper-theme-block theme-appearance-block"});h.appendChild(d("div",{className:"chatgpt-helper-theme-block-title"},this.t("themeAppearance")||"Appearance"));const p=d("div",{className:"chatgpt-helper-theme-segment"}),c={system:d("button",{type:"button"},this.t("themeAppearanceSystem")||"System"),light:d("button",{type:"button"},this.t("themeAppearanceLight")||"Light"),dark:d("button",{type:"button"},this.t("themeAppearanceDark")||"Dark")};p.appendChild(c.system),p.appendChild(c.light),p.appendChild(c.dark),h.appendChild(p);const u=d("div",{className:"chatgpt-helper-theme-block theme-colors-block"});u.appendChild(d("div",{className:"chatgpt-helper-theme-block-title"},this.t("themeColorPresets")||"Colors"));const g=d("div",{className:"chatgpt-helper-theme-preset-grid"}),k=[];St.forEach(O=>{const X=d("button",{className:"chatgpt-helper-theme-preset",type:"button",title:O.labelKey?this.t(O.labelKey):O.key,"data-preset-key":O.key});O.isOriginal?(X.classList.add("is-original"),X.textContent=this.t(O.labelKey)||"Original"):(X.style.background=O.primary,X.style.color=O.primary),g.appendChild(X),k.push(X)}),u.appendChild(g);const b=d("div",{className:"chatgpt-helper-theme-block theme-wallpaper-block"});b.appendChild(d("div",{className:"chatgpt-helper-theme-block-title"},this.t("themeWallpaper")||"Wallpaper"));const T=d("div",{className:"chatgpt-helper-theme-row"});T.appendChild(d("span",{},this.t("themeEnableWallpaper")||"Enable Wallpaper"));const y=d("input",{type:"checkbox"});T.appendChild(y),b.appendChild(T);const M=d("div",{className:"chatgpt-helper-theme-upload"}),x=d("div",{className:"chatgpt-helper-theme-upload-bg"}),I=d("div",{className:"chatgpt-helper-theme-upload-content"});I.appendChild(j("image",{size:20,className:"chatgpt-helper-theme-upload-icon"})),I.appendChild(d("div",{className:"chatgpt-helper-theme-upload-title"},this.t("themeDropImage")||"Drop image here")),I.appendChild(d("div",{className:"chatgpt-helper-theme-upload-hint"},this.t("themeFileTypes")||"PNG/JPG/WebP up to 5MB"));const q=d("div",{className:"chatgpt-helper-theme-upload-actions"}),w=d("button",{className:"chatgpt-helper-theme-launch-btn",type:"button"},this.t("themeSelectFile")||"Select File"),N=d("button",{className:"chatgpt-helper-theme-launch-btn",type:"button"},this.t("themeRemoveImage")||"Remove");q.appendChild(w),q.appendChild(N),I.appendChild(q),M.appendChild(x),M.appendChild(I),b.appendChild(M);const D=d("input",{type:"file",accept:"image/png,image/jpeg,image/webp",style:{display:"none"}});b.appendChild(D);const v=d("div",{className:"chatgpt-helper-theme-row wallpaper-dependent"});v.appendChild(d("span",{},this.t("themeBlur")||"Blur"));const E=d("div",{className:"chatgpt-helper-theme-range-control"}),C=d("input",{type:"range",min:0,max:20,step:1}),A=d("span",{className:"chatgpt-helper-theme-value"},"5px");E.appendChild(C),E.appendChild(A),v.appendChild(E),b.appendChild(v);const L=d("div",{className:"chatgpt-helper-theme-row wallpaper-dependent"});L.appendChild(d("span",{},this.t("themeMessageGlass")||"Message Glass Effect"));const F=d("input",{type:"checkbox"});L.appendChild(F),b.appendChild(L);const R=d("div",{className:"chatgpt-helper-theme-row wallpaper-dependent"});R.appendChild(d("span",{},this.t("themeMessageGlassIntensity")||"Message Glass Intensity"));const H=d("div",{className:"chatgpt-helper-theme-range-control"}),_=d("input",{type:"range",min:0,max:100,step:1}),G=d("span",{className:"chatgpt-helper-theme-value"},"60%");H.appendChild(_),H.appendChild(G),R.appendChild(H),b.appendChild(R);const V=d("div",{className:"chatgpt-helper-theme-row wallpaper-dependent"});V.appendChild(d("span",{},this.t("themePanelGlassIntensity")||"Side Panel Glass Intensity"));const m=d("div",{className:"chatgpt-helper-theme-range-control"}),Q=d("input",{type:"range",min:0,max:100,step:1}),W=d("span",{className:"chatgpt-helper-theme-value"},"45%");m.appendChild(Q),m.appendChild(W),V.appendChild(m),b.appendChild(V);const f=d("div",{className:"chatgpt-helper-theme-row wallpaper-dependent"});f.appendChild(d("span",{},this.t("themeSidebarEnhance")||"Sidebar Text Enhance"));const ne=d("input",{type:"checkbox"});f.appendChild(ne),b.appendChild(f);const we=d("div",{className:"chatgpt-helper-theme-row wallpaper-dependent"});we.appendChild(d("span",{},this.t("themeSidebarEnhanceIntensity")||"Enhance Intensity"));const ae=d("div",{className:"chatgpt-helper-theme-range-control"}),ge=d("input",{type:"range",min:0,max:100,step:1}),ue=d("span",{className:"chatgpt-helper-theme-value"},"20%");ae.appendChild(ge),ae.appendChild(ue),we.appendChild(ae),b.appendChild(we);for(const[O,X]of[[y,"themeEnableWallpaper"],[C,"themeBlur"],[F,"themeMessageGlass"],[_,"themeMessageGlassIntensity"],[Q,"themePanelGlassIntensity"],[ne,"themeSidebarEnhance"],[ge,"themeSidebarEnhanceIntensity"]])O.setAttribute("aria-label",this.t(X));s.appendChild(h),s.appendChild(u),s.appendChild(b),l.appendChild(d("div",{className:"chatgpt-helper-theme-block-title"},this.t("themeLivePreview")||"Live Preview"));const be=d("div",{className:"chatgpt-helper-theme-preview"}),Te=d("div",{className:"chatgpt-helper-theme-preview-bg"}),Re=d("div",{className:"chatgpt-helper-theme-preview-inner"}),$e=d("div",{className:"chatgpt-helper-theme-preview-nav"});for(let O=0;O<5;O++){const X=d("div",{style:{height:"20px",marginBottom:"10px",borderRadius:"999px",background:O===2?"color-mix(in srgb, var(--gh-primary), transparent 30%)":"color-mix(in srgb, var(--gh-text-secondary, #9ca3af), transparent 75%)"}});$e.appendChild(X)}const _e=d("div",{className:"chatgpt-helper-theme-preview-chat"}),yt=d("div",{className:"chatgpt-helper-theme-preview-msg user"},"Summarize recent updates."),wt=d("div",{className:"chatgpt-helper-theme-preview-msg assistant"},"Theme engine, wallpaper controls, and live preview are now enabled."),at=d("div",{className:"chatgpt-helper-theme-preview-input"});_e.appendChild(yt),_e.appendChild(wt),_e.appendChild(at),Re.appendChild($e),Re.appendChild(_e),be.appendChild(Te),be.appendChild(Re),l.appendChild(be),i.appendChild(s),i.appendChild(l),r.appendChild(n),r.appendChild(i),e.appendChild(r),document.body.appendChild(e);const Ue=O=>{this.applyAppearanceMode(O,{persist:!0,showToast:!1,preferNative:!0}).catch(X=>{console.error("[ChatGPT Helper] applyAppearanceMode \u5931\u8D25:",X),this.showToast(this.t("themeSwitchFailed"))})};c.system.addEventListener("click",()=>Ue("system")),c.light.addEventListener("click",()=>Ue("light")),c.dark.addEventListener("click",()=>Ue("dark")),k.forEach(O=>{O.addEventListener("click",()=>{const X=O.dataset.presetKey;this.applyThemePresetVariables(X,!0)})}),y.addEventListener("change",()=>{const O=this.getThemeConfig();if(!O.backgroundAssetId&&y.checked){y.checked=!1,this.showToast(this.t("themeNoBackground"));return}O.backgroundImageEnabled=!!(y.checked&&O.backgroundAssetId),O.updatedAt=new Date().toISOString(),this.saveSettings(),this.refreshThemeBackgroundState()}),C.addEventListener("input",()=>{const O=this.getThemeConfig();O.backgroundBlurPx=Math.round(K(C.value,0,20)),O.updatedAt=new Date().toISOString(),A.textContent=`${O.backgroundBlurPx}px`,this.scheduleThemeSettingSave(),this.updateThemeVisualState()}),F.addEventListener("change",()=>{const O=this.getThemeConfig();O.messageGlassEnabled=!!F.checked,O.updatedAt=new Date().toISOString(),this.saveSettings(),this.updateThemeVisualState(),this.syncThemeModalState()}),_.addEventListener("input",()=>{const O=this.getThemeConfig();O.messageGlassIntensity=Math.round(K(_.value,0,100)),O.updatedAt=new Date().toISOString(),G.textContent=`${O.messageGlassIntensity}%`,this.scheduleThemeSettingSave(),this.updateThemeVisualState()}),Q.addEventListener("input",()=>{const O=this.getThemeConfig();O.panelGlassIntensity=Math.round(K(Q.value,0,100)),O.updatedAt=new Date().toISOString(),W.textContent=`${O.panelGlassIntensity}%`,this.scheduleThemeSettingSave(),this.updateThemeVisualState()}),ne.addEventListener("change",()=>{const O=this.getThemeConfig();O.sidebarTextEnhanceEnabled=!!ne.checked,O.updatedAt=new Date().toISOString(),this.saveSettings(),this.updateThemeVisualState(),this.syncThemeModalState()}),ge.addEventListener("input",()=>{const O=this.getThemeConfig();O.sidebarTextEnhanceIntensity=Math.round(K(ge.value,0,100)),O.updatedAt=new Date().toISOString(),ue.textContent=`${O.sidebarTextEnhanceIntensity}%`,this.scheduleThemeSettingSave(),this.updateThemeVisualState()}),w.addEventListener("click",()=>D.click()),D.addEventListener("change",()=>{const O=D.files&&D.files[0];D.value="",O&&this.uploadThemeBackgroundFile(O).catch(X=>{const Pe=X&&X.message?X.message:this.t("themeImageLoadFailed");this.showToast(Pe)})}),N.addEventListener("click",()=>{this.removeThemeBackgroundFile().catch(O=>{console.error("[ChatGPT Helper] removeThemeBackgroundFile \u5931\u8D25:",O)})}),["dragenter","dragover"].forEach(O=>{M.addEventListener(O,X=>{X.preventDefault(),X.stopPropagation(),M.classList.add("dragging")})}),["dragleave","drop"].forEach(O=>{M.addEventListener(O,X=>{X.preventDefault(),X.stopPropagation(),M.classList.remove("dragging")})}),M.addEventListener("drop",O=>{const X=O.dataTransfer&&O.dataTransfer.files&&O.dataTransfer.files[0];X&&this.uploadThemeBackgroundFile(X).catch(Pe=>{const Zt=Pe&&Pe.message?Pe.message:this.t("themeImageLoadFailed");this.showToast(Zt)})});const Ge=()=>this.closeThemeSettingsModal();o.addEventListener("click",Ge),this.themeModalBackdropHandler=O=>{O.target===e&&Ge()},e.addEventListener("click",this.themeModalBackdropHandler),this.themeModalEscHandler=O=>{O.key==="Escape"&&(O.preventDefault(),Ge())},document.addEventListener("keydown",this.themeModalEscHandler,!0),this.themeModal=e,this.themeModalRefs={appearanceButtons:c,presetButtons:k,wallpaperBlock:b,wallpaperEnable:y,blurRange:C,blurValue:A,messageGlass:F,messageGlassIntensityRange:_,messageGlassIntensityValue:G,panelGlassIntensityRange:Q,panelGlassIntensityValue:W,sidebarEnhance:ne,sidebarEnhanceRange:ge,sidebarEnhanceValue:ue,uploadDrop:M,uploadBg:x,removeFileBtn:N,preview:be,previewBg:Te,previewNav:$e,previewChat:_e,previewUserMsg:yt,previewAssistantMsg:wt,previewInput:at},this.syncThemeModalState(),this.themeModalFrame=requestAnimationFrame(()=>{this.themeModalFrame=null,!(this.themeModal!==e||!e.isConnected)&&(e.classList.add("open"),o.focus({preventScroll:!0}))})},closeThemeSettingsModal(){cancelAnimationFrame(this.themeModalFrame),this.themeModalFrame=null;const t=this.themeModal,e=this.themeModalTrigger;this.themeModalBackdropHandler&&t?.removeEventListener("click",this.themeModalBackdropHandler),this.themeModalEscHandler&&document.removeEventListener("keydown",this.themeModalEscHandler,!0),this.themeModal=null,this.themeModalTrigger=null,this.themeModalRefs=null,this.themeModalEscHandler=null,this.themeModalBackdropHandler=null,t?.remove(),!this.destroyed&&e?.isConnected&&e.focus({preventScroll:!0})}},Br=`/* CSS Variables */\r
:root {\r
    --gh-font-family: ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;\r
    --gh-bg: #f9f9f9;\r
    --gh-bg-secondary: #f3f3f3;\r
    --gh-text: #0d0d0d;\r
    --gh-text-secondary: rgba(13, 13, 13, 0.64);\r
    --gh-border: rgba(0, 0, 0, 0.10);\r
    --gh-hover: #ececec;\r
    --gh-shadow: 0 0 0 0 rgba(0,0,0,0);\r
    --gh-input-bg: #ffffff;\r
    --gh-input-border: rgba(0, 0, 0, 0.10);\r
    --gh-active-bg: #ececec;\r
    --gh-danger: #ef4444;\r
    --gh-gradient: linear-gradient(135deg, #64748b 0%, #94a3b8 100%);\r
    --gh-header-bg: linear-gradient(135deg, #64748b 0%, #94a3b8 100%);\r
    --gh-primary: #64748b;\r
    --gh-primary-hover: #475569;\r
    --gh-tag-active-bg: #64748b;\r
    --gh-success: #10b981;\r
    --gh-warning: #f59e0b;\r
    --gh-folder-bg-default: #e0f2fe;\r
    --gh-folder-bg-expanded: #c7d2fe;\r
    --gh-border-active: #6366f1;\r
    --gh-checkbox-bg: #4f46e5;\r
    --gh-theme-primary: #64748b;\r
    --gh-theme-secondary: #94a3b8;\r
    --gh-theme-accent: #475569;\r
    --gh-theme-accent-dark: #475569;\r
    --gh-theme-light: #f8fafc;\r
    /* Outline Highlight Colors (Light Mode) */\r
    --gh-outline-locate-bg: rgba(16, 185, 129, 0.25);\r
    --gh-outline-locate-border: #10b981;\r
    --gh-outline-locate-shadow: rgba(16, 185, 129, 0.5);\r
    --gh-outline-sync-bg: rgba(52, 211, 153, 0.10);\r
    --gh-outline-sync-border: #34d399;\r
    /* Folder Preset Colors */\r
    --gh-folder-bg-1: #fdf2f8;\r
    --gh-folder-bg-2: #eff6ff;\r
    --gh-folder-bg-3: #ecfdf5;\r
    --gh-folder-bg-4: #faf5ff;\r
    --gh-folder-bg-5: #fefce8;\r
    --gh-folder-bg-6: #ecfeff;\r
    --gh-folder-bg-7: #fdf4ff;\r
}\r
\r
:root:not([data-gh-theme-active="true"]) body[data-gh-mode="dark"] {\r
    --gh-bg: #202123;\r
    --gh-bg-secondary: #171717;\r
    --gh-text: #ececf1;\r
    --gh-text-secondary: rgba(236, 236, 241, 0.72);\r
    --gh-border: rgba(255, 255, 255, 0.12);\r
    --gh-hover: #2a2b2d;\r
    --gh-shadow: 0 0 0 0 rgba(0, 0, 0, 0);\r
    --gh-input-bg: #2a2b2d;\r
    --gh-input-border: rgba(255, 255, 255, 0.12);\r
    --gh-active-bg: #343541;\r
    --gh-header-bg: linear-gradient(180deg, #202123 0%, #171717 100%);\r
    --gh-tag-active-bg: rgba(255, 255, 255, 0.1);\r
    --gh-primary-hover: var(--gh-theme-accent-dark, #2563eb);\r
}\r
\r
/* \u79FB\u9664 @media (prefers-color-scheme: dark) \u81EA\u52A8\u5E94\u7528\uFF0C\u53EA\u901A\u8FC7 body[data-gh-mode="dark"] \u63A7\u5236 */\r
/* \u4E09\u680F\u5E03\u5C40\u5BB9\u5668 */\r
#chatgpt-helper-layout {\r
    display: flex;\r
    width: 100%;\r
    height: 100vh;\r
    position: relative;\r
}\r
\r
/* \u5DE6\u680F\uFF1AChatGPT \u4FA7\u8FB9\u680F */\r
#chatgpt-helper-left {\r
    flex-shrink: 0;\r
    transition: width 0.3s ease;\r
}\r
\r
/* \u4E2D\u680F\uFF1A\u5BF9\u8BDD\u533A\u57DF */\r
#chatgpt-helper-center {\r
    flex: 1;\r
    display: flex;\r
    flex-direction: column;\r
    min-width: 0;\r
    transition: margin-right 0.3s ease;\r
}\r
\r
/* \u53F3\u680F\uFF1A\u6838\u5FC3\u529F\u80FD\u533A */\r
#chatgpt-helper-right {\r
    position: fixed;\r
    right: 0;\r
    top: 0;\r
    width: var(--gh-panel-width, 360px);\r
    max-width: 100vw;\r
    height: 100vh;\r
    background: var(--gh-bg, #ffffff);\r
    border-left: none;\r
    box-shadow: -4px 0 20px rgba(0, 0, 0, 0.12), -2px 0 8px rgba(0, 0, 0, 0.06);\r
    z-index: 9999;\r
    display: flex;\r
    flex-direction: column;\r
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), width 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease;\r
    overflow: hidden;\r
    isolation: isolate;\r
    font-family: var(--gh-font-family, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);\r
    border-radius: 0;\r
}\r
\r
/* \u62D6\u62FD\u6539\u53D8\u5BBD\u5EA6\u65F6\uFF1A\u7981\u7528 transition\uFF0C\u907F\u514D\u201C\u52A8\u753B\u8FFD\u8D76\u9F20\u6807\u201D\u9020\u6210\u5361\u987F */\r
#chatgpt-helper-right.gh-resizing {\r
    transition: none !important;\r
    will-change: width;\r
}\r
\r
/* \u62D6\u62FD\u65F6\u540C\u65F6\u7981\u7528\u4E3B\u533A\u57DF margin-right \u7684\u8FC7\u6E21\uFF0C\u63D0\u5347\u8DDF\u624B\u6027 */\r
body.gh-resizing main,\r
body.gh-resizing [role="main"],\r
body.gh-resizing #chatgpt-helper-center {\r
    transition: none !important;\r
}\r
\r
/* \u53F3\u680F\u5BBD\u5EA6\u62D6\u62FD\u6761\uFF08\u7A0D\u5FAE\u504F\u5185\u4FA7\uFF0C\u65B9\u4FBF\u62D6\u62FD\uFF09 */\r
#chatgpt-helper-resize-handle {\r
    position: absolute;\r
    left: 0;\r
    top: 0;\r
    width: 10px;\r
    height: 100%;\r
    cursor: col-resize;\r
    z-index: 10000;\r
    background: transparent;\r
}\r
\r
#chatgpt-helper-resize-handle::after {\r
    content: '';\r
    position: absolute;\r
    left: 0;\r
    top: 0;\r
    width: 1px;\r
    height: 100%;\r
    background: var(--gh-border, #e5e7eb);\r
}\r
\r
body[data-gh-mode="dark"] #chatgpt-helper-resize-handle::after {\r
    background: var(--gh-border, #475569);\r
}\r
\r
body[data-gh-mode="light"] #chatgpt-helper-right {\r
    background: var(--gh-bg, #ffffff) !important;\r
}\r
\r
body[data-gh-mode="light"] #chatgpt-helper-content {\r
    background: var(--gh-bg, #ffffff) !important;\r
}\r
\r
body[data-gh-mode="light"] #chatgpt-helper-tabs {\r
    background: var(--gh-bg, #ffffff) !important;\r
}\r
\r
body[data-gh-mode="light"] .chatgpt-helper-search-bar {\r
    background: var(--gh-bg-secondary, #f9fafb) !important;\r
}\r
\r
body[data-gh-mode="light"] .chatgpt-helper-categories {\r
    background: var(--gh-bg, #ffffff) !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"] body[data-gh-mode="light"] #chatgpt-helper-right,\r
:root[data-gh-bg-enabled="true"] body[data-gh-mode="dark"] #chatgpt-helper-right {\r
    background: var(--gh-right-overlay) !important;\r
    box-shadow: inset 1px 0 0 var(--gh-panel-line) !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"] body[data-gh-mode="light"] #chatgpt-helper-content,\r
:root[data-gh-bg-enabled="true"] body[data-gh-mode="dark"] #chatgpt-helper-content {\r
    background: transparent !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"] body[data-gh-mode="light"] #chatgpt-helper-tabs,\r
:root[data-gh-bg-enabled="true"] body[data-gh-mode="dark"] #chatgpt-helper-tabs,\r
:root[data-gh-bg-enabled="true"] body[data-gh-mode="light"] .chatgpt-helper-search-bar,\r
:root[data-gh-bg-enabled="true"] body[data-gh-mode="dark"] .chatgpt-helper-search-bar,\r
:root[data-gh-bg-enabled="true"] body[data-gh-mode="light"] .chatgpt-helper-categories,\r
:root[data-gh-bg-enabled="true"] body[data-gh-mode="dark"] .chatgpt-helper-categories {\r
    background: var(--gh-panel-surface) !important;\r
}\r
\r
body[data-gh-mode="dark"] #chatgpt-helper-right {\r
    background: var(--gh-bg, #1e293b);\r
    box-shadow: -4px 0 20px rgba(0, 0, 0, 0.4), -2px 0 8px rgba(0, 0, 0, 0.2);\r
}\r
\r
body[data-gh-mode="dark"] #chatgpt-helper-header {\r
    background: var(--gh-header-bg) !important;\r
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);\r
}\r
\r
body[data-gh-mode="dark"] #chatgpt-helper-tabs {\r
    background: var(--gh-bg, #1e293b);\r
    border-bottom-color: var(--gh-border, #475569);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-tab {\r
    color: var(--gh-text-secondary, #cbd5e1);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-tab:hover {\r
    background: var(--gh-hover, #334155);\r
    color: var(--gh-text, #f1f5f9);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-tab.active {\r
    color: var(--gh-text, #f1f5f9);\r
}\r
\r
body[data-gh-mode="dark"] #chatgpt-helper-content {\r
    background: var(--gh-bg, #1e293b);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-search-bar {\r
    background: var(--gh-bg-secondary, #0f172a);\r
    border-bottom-color: var(--gh-border, #475569);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-categories {\r
    background: var(--gh-bg, #1e293b);\r
    border-bottom-color: var(--gh-border, #475569);\r
}\r
\r
#chatgpt-helper-right.collapsed {\r
    transform: translateX(100%);\r
    width: 0 !important;\r
}\r
\r
/* \u6298\u53E0\u6309\u94AE\u5DF2\u79FB\u9664\uFF0C\u53EA\u4FDD\u7559\u4FA7\u8FB9\u680F\u6309\u94AE */\r
\r
/* \u9762\u677F\u5934\u90E8 - \u6E10\u53D8\u80CC\u666F */\r
#chatgpt-helper-header {\r
    /* \u5141\u8BB8\u6839\u636E\u9762\u677F\u5BBD\u5EA6\u52A8\u6001\u8C03\u6574\uFF08\u901A\u8FC7 JS \u8BBE\u7F6E CSS \u53D8\u91CF\uFF09 */\r
    padding: var(--gh-header-padding-v, 12px) var(--gh-header-padding-h, 14px);\r
    background: var(--gh-header-bg);\r
    color: white;\r
    display: flex;\r
    justify-content: space-between;\r
    align-items: center;\r
    user-select: none;\r
    flex-shrink: 0;\r
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);\r
    border-radius: 0;\r
    min-width: 0; /* \u5141\u8BB8\u5185\u90E8\u5143\u7D20\u6B63\u786E\u6536\u7F29\uFF0C\u907F\u514D\u88AB\u6324\u51FA\u88C1\u526A */\r
}\r
\r
#chatgpt-helper-title {\r
    font-size: 15px;\r
    font-weight: 600;\r
    display: flex;\r
    align-items: center;\r
    gap: 6px;\r
    white-space: nowrap;\r
    flex: 1 1 auto; /* \u8BA9\u6807\u9898\u5728\u7A84\u5BBD\u65F6\u8BA9\u4F4D\u7ED9\u53F3\u4FA7\u6309\u94AE */\r
    min-width: 0;\r
}\r
\r
#chatgpt-helper-title span:last-child {\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
}\r
\r
#chatgpt-helper-controls {\r
    display: flex;\r
    gap: var(--gh-header-controls-gap, 4px);\r
    align-items: center;\r
    flex-shrink: 0; /* \u6309\u94AE\u4F18\u5148\u4FDD\u7559\u53EF\u89C1\u6027 */\r
}\r
\r
/* \u7A84\u5BBD\u7D27\u51D1\u6A21\u5F0F\uFF1A\u9690\u85CF\u6807\u9898\u6587\u5B57 + \u7F29\u5C0F\u6309\u94AE/\u95F4\u8DDD\uFF0C\u907F\u514D\u6309\u94AE\u88AB\u6324\u51FA\u53F3\u4FA7\u4E0D\u53EF\u89C1 */\r
#chatgpt-helper-header.gh-compact {\r
    --gh-header-padding-v: 10px;\r
    --gh-header-padding-h: 10px;\r
    --gh-header-controls-gap: 2px;\r
    --gh-header-btn-size: 24px;\r
    --gh-header-btn-font-size: 13px;\r
    --gh-header-btn-radius: 6px;\r
}\r
\r
#chatgpt-helper-header.gh-compact #chatgpt-helper-title span:last-child {\r
    display: none;\r
}\r
\r
.chatgpt-helper-header-btn {\r
    background: rgba(255,255,255,0.2);\r
    border: none;\r
    color: white;\r
    width: var(--gh-header-btn-size, 28px);\r
    height: var(--gh-header-btn-size, 28px);\r
    border-radius: var(--gh-header-btn-radius, 6px);\r
    cursor: pointer;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    transition: all 0.2s ease;\r
    font-size: var(--gh-header-btn-font-size, 14px);\r
    backdrop-filter: blur(10px);\r
    -webkit-backdrop-filter: blur(10px);\r
    min-width: var(--gh-header-btn-size, 28px);\r
    padding: 0;\r
}\r
\r
.chatgpt-helper-header-btn:hover {\r
    background: rgba(255,255,255,0.3);\r
    transform: scale(1.05);\r
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);\r
}\r
\r
.chatgpt-helper-header-btn:active {\r
    transform: scale(0.95);\r
}\r
\r
/* Tab \u5BFC\u822A */\r
#chatgpt-helper-tabs {\r
    display: flex;\r
    border-bottom: 1px solid var(--gh-border, #e5e7eb);\r
    background: var(--gh-bg, #ffffff);\r
    flex-shrink: 0;\r
    padding: 0 4px;\r
    --tab-padding-h: 12px;\r
    --tab-padding-v: 10px;\r
    --tab-gap: 6px;\r
    --tab-margin: 2px;\r
}\r
\r
.chatgpt-helper-tab {\r
    flex: 1;\r
    padding: var(--tab-padding-v) var(--tab-padding-h);\r
    text-align: center;\r
    cursor: pointer;\r
    border: none;\r
    background: transparent;\r
    color: var(--gh-text-secondary, #6b7280);\r
    font-size: 13px;\r
    transition: all 0.2s ease;\r
    border-bottom: 2px solid transparent;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    gap: var(--tab-gap);\r
    border-radius: 6px 6px 0 0;\r
    margin: 0 var(--tab-margin);\r
    min-width: 0; /* \u5141\u8BB8flex\u9879\u76EE\u6536\u7F29 */\r
}\r
\r
.chatgpt-helper-tab:hover {\r
    background: var(--gh-hover, #f3f4f6);\r
    color: var(--gh-text, #1f2937);\r
}\r
\r
.chatgpt-helper-tab.active {\r
    color: var(--gh-text, #1f2937);\r
    border-bottom-color: var(--gh-primary, #10a37f);\r
    font-weight: 500;\r
    background: var(--gh-bg, #ffffff);\r
}\r
\r
.chatgpt-helper-tab-label {\r
    min-width: 0;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
/* \u6781\u7A84\u9762\u677F\uFF1ATab \u53EA\u663E\u793A\u56FE\u6807 */\r
#chatgpt-helper-tabs.icons-only .chatgpt-helper-tab-label {\r
    display: none;\r
}\r
\r
#chatgpt-helper-tabs.icons-only .chatgpt-helper-tab {\r
    gap: 0;\r
    --tab-padding-h: 0px;\r
}\r
\r
#chatgpt-helper-tabs.icons-only .chatgpt-helper-tab-icon {\r
    width: 16px;\r
    height: 16px;\r
}\r
\r
/* \u9762\u677F\u5185\u5BB9 */\r
#chatgpt-helper-content {\r
    flex: 1;\r
    overflow-y: auto;\r
    overflow-x: hidden !important;\r
    padding: 0;\r
    background: var(--gh-bg);\r
}\r
\r
.chatgpt-helper-content-panel {\r
    display: none;\r
    flex-direction: column;\r
    height: 100%;\r
}\r
\r
.chatgpt-helper-content-panel.active {\r
    display: flex;\r
}\r
\r
.chatgpt-helper-export-panel.active {\r
    flex-direction: column;\r
    overflow: hidden;\r
}\r
\r
/* \u641C\u7D22\u680F */\r
.chatgpt-helper-search-bar {\r
    padding: 12px;\r
    border-bottom: 1px solid var(--gh-border);\r
    background: var(--gh-bg-secondary);\r
}\r
\r
.chatgpt-helper-search-input {\r
    width: 100%;\r
    padding: 6px 12px;\r
    border: 1px solid var(--gh-input-border);\r
    border-radius: 8px;\r
    font-size: 14px;\r
    transition: all 0.2s;\r
    box-sizing: border-box;\r
    background: var(--gh-input-bg);\r
    color: var(--gh-text);\r
}\r
\r
.chatgpt-helper-search-input:focus {\r
    outline: none;\r
    border-color: var(--gh-primary);\r
}\r
\r
/* \u5206\u7C7B\u6807\u7B7E */\r
.chatgpt-helper-categories {\r
    padding: 8px 12px;\r
    display: flex;\r
    gap: 6px;\r
    flex-wrap: wrap;\r
    background: var(--gh-bg);\r
    border-bottom: 1px solid var(--gh-border);\r
}\r
\r
.chatgpt-helper-category-tag {\r
    padding: 4px 10px;\r
    background: var(--gh-hover);\r
    border-radius: 12px;\r
    font-size: 12px;\r
    color: #4b5563;\r
    cursor: pointer;\r
    transition: all 0.2s;\r
    border: 1px solid transparent;\r
    position: relative;\r
    z-index: 1;\r
    pointer-events: auto;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-category-tag {\r
    color: var(--gh-text-secondary, #9ca3af);\r
}\r
\r
.chatgpt-helper-category-tag:hover {\r
    background: var(--gh-border);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-category-tag:hover {\r
    background: var(--gh-hover, #1f2937);\r
    color: var(--gh-text, #e5e5e5);\r
}\r
\r
.chatgpt-helper-category-tag.active {\r
    background: var(--gh-tag-active-bg);\r
    color: white;\r
    border-color: var(--gh-tag-active-bg);\r
    z-index: 2;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-category-tag.active {\r
    background: var(--gh-tag-active-bg);\r
    color: white;\r
}\r
\r
/* \u63D0\u793A\u8BCD\u5217\u8868 */\r
.chatgpt-helper-prompt-list {\r
    flex: 1;\r
    overflow-y: auto;\r
    overflow-x: hidden !important;\r
    padding: 8px;\r
}\r
\r
/* \u63D0\u793A\u8BCD\u9879 */\r
.chatgpt-helper-prompt-item {\r
    background: var(--gh-bg);\r
    border: 1px solid var(--gh-border);\r
    border-radius: 8px;\r
    padding: 12px;\r
    margin-bottom: 8px;\r
    cursor: pointer;\r
    transition: all 0.2s;\r
    position: relative;\r
}\r
\r
.chatgpt-helper-prompt-item:hover {\r
    border-color: var(--gh-primary);\r
    box-shadow: 0 4px 12px rgba(16, 163, 127, 0.15);\r
    transform: translateY(-2px);\r
}\r
\r
.chatgpt-helper-prompt-item.selected {\r
    background: linear-gradient(135deg, #e6f7f3 0%, #f0fdf4 100%);\r
    border-color: var(--gh-primary);\r
    box-shadow: 0 0 0 2px rgba(16, 163, 127, 0.2);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-prompt-item.selected {\r
    background: linear-gradient(135deg, rgba(16, 163, 127, 0.25) 0%, rgba(25, 195, 125, 0.15) 100%);\r
    box-shadow: 0 0 0 2px rgba(16, 163, 127, 0.3);\r
}\r
\r
.chatgpt-helper-prompt-title {\r
    font-weight: 500;\r
    color: var(--gh-text, #1f2937);\r
    margin-bottom: 4px;\r
}\r
\r
.chatgpt-helper-prompt-content {\r
    font-size: 12px;\r
    color: var(--gh-text-secondary, #6b7280);\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
/* \u9636\u6BB52\uFF1A\u5927\u7EB2\u7BA1\u7406\u5668\u6837\u5F0F */\r
.outline-content {\r
    display: flex;\r
    flex-direction: column;\r
    flex: 1;\r
    min-height: 200px;\r
    user-select: none;\r
    overflow: hidden;\r
    overflow-x: hidden !important;\r
}\r
\r
.outline-fixed-toolbar {\r
    padding: 10px 12px;\r
    background: var(--gh-bg-secondary);\r
    border-bottom: 1px solid var(--gh-border);\r
    flex-shrink: 0;\r
    display: flex;\r
    flex-direction: column;\r
    gap: 8px;\r
}\r
\r
.outline-toolbar-row {\r
    display: flex;\r
    align-items: center;\r
    gap: 4px;\r
}\r
\r
.outline-toolbar-btn {\r
    width: 26px;\r
    height: 26px;\r
    border: 1px solid var(--gh-input-border);\r
    border-radius: 6px;\r
    background: var(--gh-bg);\r
    color: var(--gh-text-secondary);\r
    cursor: pointer;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    font-size: 14px;\r
    transition: all 0.2s;\r
    flex-shrink: 0;\r
}\r
\r
.outline-toolbar-btn:hover {\r
    border-color: var(--gh-primary);\r
    color: var(--gh-primary);\r
    background: var(--gh-hover);\r
}\r
\r
.outline-toolbar-btn.active {\r
    border-color: var(--gh-primary);\r
    color: white;\r
    background: var(--gh-primary);\r
}\r
\r
.outline-search-wrapper {\r
    position: relative;\r
    flex: 1;\r
    display: flex;\r
    align-items: center;\r
    gap: 4px;\r
}\r
\r
.outline-search-input {\r
    flex: 1;\r
    height: 28px;\r
    padding: 0 10px;\r
    border: 1px solid var(--gh-input-border);\r
    border-radius: 6px;\r
    font-size: 13px;\r
    color: var(--gh-text);\r
    outline: none;\r
    transition: all 0.2s;\r
    background: var(--gh-input-bg);\r
}\r
\r
.outline-search-input:focus {\r
    border-color: var(--gh-primary);\r
    box-shadow: 0 0 0 2px rgba(16, 163, 127, 0.1);\r
}\r
\r
.outline-search-clear {\r
    width: 16px;\r
    height: 16px;\r
    border: none;\r
    background: var(--gh-input-border);\r
    color: white;\r
    border-radius: 50%;\r
    cursor: pointer;\r
    font-size: 10px;\r
    line-height: 16px;\r
    text-align: center;\r
    flex-shrink: 0;\r
}\r
\r
.outline-search-clear:hover {\r
    background: var(--gh-text-secondary);\r
}\r
\r
.outline-search-clear.hidden {\r
    display: none;\r
}\r
\r
.outline-result-bar {\r
    padding: 6px 12px;\r
    background: #eff6ff;\r
    color: #1d4ed8;\r
    font-size: 12px;\r
    border-bottom: 1px solid #dbeafe;\r
    text-align: center;\r
    flex-shrink: 0;\r
    transition: all 0.3s;\r
}\r
\r
.outline-result-bar.hidden {\r
    display: none;\r
}\r
\r
body[data-gh-mode="dark"] .outline-result-bar {\r
    background: rgba(16, 163, 127, 0.2);\r
    color: #10a37f;\r
    border-bottom-color: rgba(16, 163, 127, 0.3);\r
}\r
\r
/* \u5C42\u7EA7\u6ED1\u5757 */\r
.outline-level-slider-container {\r
    display: flex;\r
    align-items: center;\r
    width: 100%;\r
}\r
\r
.outline-level-dots {\r
    position: relative;\r
    display: flex;\r
    align-items: center;\r
    width: 100%;\r
    height: 24px;\r
}\r
\r
.outline-level-line {\r
    position: absolute;\r
    left: 10px;\r
    right: 10px;\r
    top: 50%;\r
    height: 4px;\r
    background: var(--gh-border);\r
    transform: translateY(-50%);\r
    z-index: 1;\r
    border-radius: 2px;\r
}\r
\r
.outline-level-progress {\r
    position: absolute;\r
    left: 0;\r
    top: 0;\r
    height: 100%;\r
    background: var(--gh-primary);\r
    border-radius: 2px;\r
    transition: width 0.2s;\r
}\r
\r
.outline-level-dot {\r
    position: relative;\r
    width: 20px;\r
    height: 20px;\r
    border-radius: 50%;\r
    background: var(--gh-bg);\r
    border: 2px solid var(--gh-border);\r
    cursor: pointer;\r
    z-index: 2;\r
    transition: all 0.2s;\r
    flex-shrink: 0;\r
}\r
\r
.outline-level-dot:hover {\r
    border-color: var(--gh-primary);\r
    transform: scale(1.1);\r
}\r
\r
.outline-level-dot.active {\r
    background: var(--gh-primary);\r
    border-color: var(--gh-primary);\r
}\r
\r
.outline-level-dot-tooltip {\r
    position: absolute;\r
    bottom: 100%;\r
    left: 50%;\r
    transform: translateX(-50%);\r
    margin-bottom: 4px;\r
    padding: 2px 6px;\r
    background: var(--gh-bg);\r
    color: var(--gh-text);\r
    font-size: 10px;\r
    white-space: nowrap;\r
    border-radius: 4px;\r
    opacity: 0;\r
    visibility: hidden;\r
    transition: all 0.2s;\r
    pointer-events: none;\r
    border: 1px solid var(--gh-border);\r
}\r
\r
.outline-level-dot:hover .outline-level-dot-tooltip {\r
    opacity: 1;\r
    visibility: visible;\r
}\r
\r
/* \u5927\u7EB2\u5217\u8868\u533A */\r
.outline-content {\r
    display: flex;\r
    flex-direction: column;\r
    flex: 1;\r
    min-height: 200px;\r
    user-select: none;\r
    overflow: hidden;\r
}\r
\r
.outline-list-wrapper {\r
    flex: 1;\r
    overflow-y: auto;\r
    overflow-x: hidden !important;\r
    padding: 8px 12px;\r
    min-height: 0;\r
}\r
\r
.outline-list {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 2px;\r
}\r
\r
.outline-item {\r
    padding: 6px 10px;\r
    border-radius: 8px;\r
    cursor: pointer;\r
    background: transparent;\r
    border: 1px solid transparent;\r
    font-size: 13px;\r
    color: var(--gh-text);\r
    transition: background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease, transform 0.12s ease;\r
    display: flex;\r
    align-items: center;\r
    position: relative;\r
}\r
\r
.outline-item:hover {\r
    background: var(--gh-hover);\r
    border-color: rgba(148, 163, 184, 0.4);\r
}\r
\r
.outline-item:active {\r
    transform: translateY(0.5px) scale(0.995);\r
    box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.04);\r
}\r
\r
.outline-item.sync-highlight,\r
.outline-item.highlight {\r
    background: var(--gh-active-bg) !important;\r
    border-right: 3px solid var(--gh-primary) !important;\r
    border-radius: 6px 0 0 6px;\r
    box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.25);\r
}\r
\r
.outline-item.matched {\r
    background: var(--gh-active-bg);\r
    box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.18);\r
}\r
\r
.outline-item.user-query-node {\r
    background: linear-gradient(135deg, rgba(59, 130, 246, 0.08), rgba(16, 185, 129, 0.06));\r
    border-color: rgba(59, 130, 246, 0.35);\r
}\r
\r
body[data-gh-mode="dark"] .outline-item.user-query-node {\r
    background: radial-gradient(circle at 0 0, rgba(96, 165, 250, 0.32), rgba(15, 23, 42, 0.9));\r
    border-color: rgba(129, 140, 248, 0.7);\r
}\r
\r
.user-query-badge {\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    margin-right: 6px;\r
    padding: 0 6px;\r
    height: 18px;\r
    border-radius: 999px;\r
    background: rgba(16, 163, 127, 0.15);\r
    color: var(--gh-primary);\r
    font-size: 11px;\r
    font-weight: 600;\r
    gap: 2px;\r
    flex-shrink: 0;\r
}\r
\r
.user-query-badge-icon {\r
    font-size: 12px;\r
}\r
\r
.user-query-badge-number {\r
    font-variant-numeric: tabular-nums;\r
}\r
\r
/* \u7528\u6237\u63D0\u95EE\u8282\u70B9\uFF08Level 0\uFF09 */\r
.outline-item.user-query-node {\r
    border-left: 3px solid var(--gh-border-active, #6366f1);\r
    font-weight: 500;\r
    padding-left: 8px !important;\r
    margin-top: 8px;\r
    border-radius: 8px;\r
    box-shadow: 0 6px 14px rgba(15, 23, 42, 0.06);\r
}\r
\r
body[data-gh-mode="dark"] .outline-item.user-query-node {\r
    border-left-color: rgba(129, 140, 248, 0.7);\r
    box-shadow: 0 10px 24px rgba(15, 23, 42, 0.65);\r
}\r
\r
.outline-item.user-query-node:first-child {\r
    margin-top: 0;\r
}\r
\r
.outline-item.user-query-node:hover {\r
    background: rgba(66, 133, 244, 0.15);\r
}\r
\r
body[data-gh-mode="dark"] .outline-item.user-query-node:hover {\r
    background: rgba(66, 133, 244, 0.25);\r
}\r
\r
/* \u7528\u6237\u95EE\u9898\u5FBD\u7AE0\uFF1A\u56FE\u6807+\u89D2\u6807\u6570\u5B57 */\r
.outline-item.user-query-node .user-query-badge {\r
    position: relative;\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    width: 24px;\r
    height: 24px;\r
    margin-right: 4px;\r
    flex-shrink: 0;\r
}\r
\r
.outline-item.user-query-node .user-query-badge-icon {\r
    font-size: 15px;\r
    line-height: 1;\r
    color: #9ca3af;\r
}\r
\r
body[data-gh-mode="dark"] .outline-item.user-query-node .user-query-badge-icon {\r
    color: #6b7280;\r
}\r
\r
.outline-item.user-query-node .user-query-badge-number {\r
    position: absolute;\r
    bottom: -2px;\r
    right: -4px;\r
    min-width: 14px;\r
    height: 14px;\r
    padding: 0 3px;\r
    font-size: 9px;\r
    font-weight: 700;\r
    line-height: 14px;\r
    text-align: center;\r
    color: #111827;\r
    background: #ffffff;\r
    border: 1px solid rgba(209, 213, 219, 0.9);\r
    border-radius: 999px;\r
    box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.9);\r
    z-index: 10;\r
}\r
\r
body[data-gh-mode="dark"] .outline-item.user-query-node .user-query-badge-number {\r
    color: #e5e5e5;\r
    background: #020617;\r
    border-color: #374151;\r
    box-shadow: 0 0 0 1.5px #020617;\r
}\r
\r
/* \u5927\u7EB2\u9879\u5207\u6362\u6309\u94AE */\r
.outline-item-toggle {\r
    width: 24px;\r
    min-width: 24px;\r
    height: 24px;\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    color: #9ca3af;\r
    cursor: pointer;\r
    transition: color 0.18s ease, background-color 0.18s ease, transform 0.16s ease;\r
    font-size: 16px;\r
    flex-shrink: 0;\r
    margin-right: 4px;\r
    box-sizing: border-box;\r
    border-radius: 999px;\r
    position: relative;\r
    z-index: 1;\r
    user-select: none;\r
    -webkit-user-select: none;\r
}\r
\r
.outline-item-toggle:hover {\r
    color: var(--gh-border-active, #6366f1);\r
    background-color: rgba(148, 163, 184, 0.16);\r
}\r
\r
body[data-gh-mode="dark"] .outline-item-toggle:hover {\r
    background-color: rgba(148, 163, 184, 0.25);\r
}\r
\r
.outline-item-toggle.expanded {\r
    transform: rotate(90deg);\r
    color: var(--gh-border-active, #6366f1);\r
}\r
\r
.outline-item-toggle.invisible {\r
    opacity: 0;\r
    cursor: default;\r
    pointer-events: none;\r
    visibility: visible !important;\r
    display: inline-flex !important;\r
}\r
\r
/* \u5927\u7EB2\u9879\u6587\u672C */\r
.outline-item-text {\r
    flex: 1;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
    line-height: 24px;\r
}\r
\r
/* \u7528\u6237\u63D0\u95EE\u590D\u5236\u6309\u94AE */\r
.outline-item-copy-btn {\r
    position: absolute;\r
    right: 8px;\r
    top: 50%;\r
    transform: translateY(-50%);\r
    width: 20px;\r
    height: 20px;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    opacity: 0;\r
    transition: opacity 0.2s;\r
    cursor: pointer;\r
    color: var(--gh-text-secondary, #9ca3af);\r
    border-radius: 4px;\r
    background: var(--gh-bg, #ffffff);\r
    border: 1px solid var(--gh-border, #e5e7eb);\r
}\r
\r
body[data-gh-mode="dark"] .outline-item-copy-btn {\r
    background: var(--gh-bg, #1e293b);\r
    border-color: var(--gh-border, #475569);\r
    color: var(--gh-text-secondary, #cbd5e1);\r
}\r
\r
.outline-item.user-query-node:hover .outline-item-copy-btn {\r
    opacity: 1;\r
}\r
\r
.outline-item-copy-btn:hover {\r
    background: var(--gh-hover, #f3f4f6);\r
    border-color: var(--gh-primary, #10a37f);\r
    color: var(--gh-primary, #10a37f);\r
}\r
\r
body[data-gh-mode="dark"] .outline-item-copy-btn:hover {\r
    background: var(--gh-hover, #334155);\r
    border-color: var(--gh-primary, #3b82f6);\r
}\r
\r
.outline-item.collapsed {\r
    display: none;\r
}\r
\r
/* \u901A\u7528\u9690\u85CF\u7C7B\uFF08\u7528\u4E8E\u5927\u7EB2\u641C\u7D22/\u6298\u53E0\uFF09 */\r
#chatgpt-helper-right #outline-content .outline-hidden {\r
    display: none !important;\r
}\r
\r
.outline-expand-icon {\r
    display: inline-block;\r
    width: 16px;\r
    margin-right: 4px;\r
    user-select: none;\r
    font-size: 10px;\r
}\r
\r
/* H \u6807\u9898\u7EA7\u522B\u5FBD\u7AE0 */\r
.heading-level-badge {\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    min-width: 28px;\r
    height: 20px;\r
    padding: 0 6px;\r
    margin-right: 6px;\r
    background: var(--gh-primary);\r
    color: white;\r
    border-radius: 10px;\r
    font-size: 10px;\r
    font-weight: 600;\r
    flex-shrink: 0;\r
    line-height: 1;\r
}\r
\r
body[data-gh-mode="dark"] .heading-level-badge {\r
    background: rgba(16, 163, 127, 0.8);\r
}\r
\r
.outline-item:hover .heading-level-badge {\r
    background: var(--gh-primary-hover);\r
    transform: scale(1.05);\r
}\r
\r
.outline-empty {\r
    text-align: center;\r
    color: var(--gh-text-secondary);\r
    padding: 40px 20px;\r
    font-size: 14px;\r
}\r
\r
/* \u5927\u7EB2\u5C42\u7EA7\u7F29\u8FDB */\r
.outline-item.level-0 {\r
    padding-left: 2px;\r
    font-weight: 500;\r
}\r
\r
.outline-item.level-1 {\r
    padding-left: 10px;\r
    font-weight: 600;\r
    font-size: 14px;\r
}\r
\r
.outline-item.level-2 {\r
    padding-left: 28px;\r
    font-weight: 500;\r
}\r
\r
.outline-item.level-3 {\r
    padding-left: 46px;\r
}\r
\r
.outline-item.level-4 {\r
    padding-left: 64px;\r
    font-size: 12px;\r
}\r
\r
.outline-item.level-5 {\r
    padding-left: 82px;\r
    font-size: 12px;\r
    color: var(--gh-text-secondary);\r
}\r
\r
.outline-item.level-6 {\r
    padding-left: 100px;\r
    font-size: 12px;\r
    color: var(--gh-text-secondary);\r
}\r
\r
/* \u6298\u53E0\u72B6\u6001\u4E0B\u7684\u6700\u5C0F\u5BBD\u5EA6 */\r
#chatgpt-helper-right.collapsed {\r
    width: 50px;\r
}\r
\r
#chatgpt-helper-right.collapsed #chatgpt-helper-header,\r
#chatgpt-helper-right.collapsed #chatgpt-helper-tabs,\r
#chatgpt-helper-right.collapsed #chatgpt-helper-content {\r
    display: none;\r
}\r
\r
/* \u6DFB\u52A0\u6309\u94AE */\r
.chatgpt-helper-add-btn {\r
    width: 100%;\r
    padding: 10px;\r
    margin: 8px;\r
    background: var(--gh-primary);\r
    color: white;\r
    border: none;\r
    border-radius: 8px;\r
    cursor: pointer;\r
    font-size: 14px;\r
    font-weight: 500;\r
    transition: all 0.2s;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    gap: 6px;\r
}\r
\r
.chatgpt-helper-add-btn:hover {\r
    background: var(--gh-primary-hover);\r
    transform: translateY(-1px);\r
    box-shadow: 0 4px 8px rgba(16, 163, 127, 0.3);\r
}\r
\r
.chatgpt-helper-add-btn:active {\r
    transform: translateY(0);\r
}\r
\r
/* \u5237\u65B0\u6309\u94AE\u6837\u5F0F */\r
.chatgpt-helper-refresh-btn:hover {\r
    background: var(--gh-hover, #f3f4f6) !important;\r
    border-color: var(--gh-primary, #3b82f6) !important;\r
}\r
\r
/* \u63D0\u793A\u8BCD\u64CD\u4F5C\u6309\u94AE\u6837\u5F0F - \u53F3\u4FA7\u504F\u4E0A */\r
.chatgpt-helper-prompt-content-wrapper {\r
    position: relative;\r
}\r
\r
.chatgpt-helper-prompt-actions {\r
    position: absolute;\r
    top: 0;\r
    right: 0;\r
    display: flex;\r
    gap: 4px;\r
    align-items: center;\r
}\r
\r
.chatgpt-helper-prompt-actions button {\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    padding: 4px 6px;\r
    border-radius: 4px;\r
    cursor: pointer;\r
    font-size: 14px;\r
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\r
    border: none;\r
    width: 24px;\r
    height: 24px;\r
    line-height: 1;\r
}\r
\r
.chatgpt-helper-prompt-actions .category-btn {\r
    background: var(--gh-bg-secondary);\r
    color: var(--gh-text);\r
    border: 1px solid var(--gh-border);\r
}\r
\r
.chatgpt-helper-prompt-actions .category-btn:hover {\r
    background: var(--gh-hover);\r
    border-color: var(--gh-primary);\r
    color: var(--gh-primary);\r
    transform: translateY(-1px);\r
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\r
}\r
\r
.chatgpt-helper-prompt-actions .edit-btn {\r
    background: var(--gh-bg-secondary);\r
    color: var(--gh-text);\r
    border: 1px solid var(--gh-border);\r
}\r
\r
.chatgpt-helper-prompt-actions .edit-btn:hover {\r
    background: var(--gh-hover);\r
    border-color: var(--gh-primary);\r
    color: var(--gh-primary);\r
    transform: translateY(-1px);\r
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\r
}\r
\r
.chatgpt-helper-prompt-actions .delete-btn {\r
    background: transparent;\r
    color: var(--gh-text-secondary, #6b7280);\r
    border: 1px solid var(--gh-border, #e5e7eb);\r
}\r
\r
.chatgpt-helper-prompt-actions .delete-btn:hover {\r
    background: var(--gh-hover, #f3f4f6);\r
    color: var(--gh-danger, #ef4444);\r
    border-color: var(--gh-danger, #ef4444);\r
    transform: translateY(-1px);\r
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\r
}\r
\r
.chatgpt-helper-prompt-actions .delete-btn svg {\r
    width: 14px;\r
    height: 14px;\r
    display: block;\r
}\r
\r
.chatgpt-helper-prompt-actions button:active {\r
    transform: translateY(0);\r
}\r
\r
/* \u62D6\u52A8\u6392\u5E8F\u76F8\u5173\u6837\u5F0F */\r
.chatgpt-helper-prompt-item {\r
    user-select: none;\r
}\r
\r
.chatgpt-helper-prompt-item.dragging {\r
    opacity: 0.5;\r
    cursor: grabbing;\r
}\r
\r
.chatgpt-helper-prompt-item.drag-over {\r
    border-top: 3px solid var(--gh-primary);\r
    margin-top: 8px;\r
}\r
\r
.chatgpt-helper-prompt-drag-handle {\r
    position: absolute;\r
    left: 8px;\r
    top: 50%;\r
    transform: translateY(-50%);\r
    width: 20px;\r
    height: 20px;\r
    cursor: grab;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    color: var(--gh-text-secondary);\r
    opacity: 0;\r
    transition: opacity 0.2s;\r
}\r
\r
.chatgpt-helper-prompt-item:hover .chatgpt-helper-prompt-drag-handle {\r
    opacity: 1;\r
}\r
\r
.chatgpt-helper-prompt-drag-handle:active {\r
    cursor: grabbing;\r
}\r
\r
.chatgpt-helper-prompt-drag-handle::before {\r
    content: '\u22EE\u22EE';\r
    font-size: 14px;\r
    line-height: 1;\r
    letter-spacing: 0;\r
}\r
\r
/* \u79FB\u9664\u81EA\u52A8\u6697\u8272\u6A21\u5F0F\u652F\u6301\uFF0C\u53EA\u901A\u8FC7 body[data-gh-mode="dark"] \u63A7\u5236 */\r
\r
/* \u79FB\u9664\u81EA\u52A8\u6697\u8272\u6A21\u5F0F\u9002\u914D\uFF0C\u53EA\u901A\u8FC7 body[data-gh-mode="dark"] \u63A7\u5236 */\r
\r
/* \u6EDA\u52A8\u6761\u6837\u5F0F */\r
#chatgpt-helper-content::-webkit-scrollbar {\r
    width: 6px;\r
}\r
\r
#chatgpt-helper-content::-webkit-scrollbar-track {\r
    background: var(--gh-bg-secondary, #f9fafb);\r
}\r
\r
#chatgpt-helper-content::-webkit-scrollbar-thumb {\r
    background: var(--gh-border, #e5e7eb);\r
    border-radius: 3px;\r
}\r
\r
#chatgpt-helper-content::-webkit-scrollbar-thumb:hover {\r
    background: var(--gh-text-secondary, #6b7280);\r
}\r
\r
/* \u4FA7\u8FB9\u6309\u94AE\u7EC4 */\r
.chatgpt-helper-quick-buttons {\r
    position: fixed !important;\r
    right: 8px;\r
    top: 50%;\r
    transform: translateY(-50%);\r
    display: flex !important;\r
    flex-direction: column;\r
    gap: 10px;\r
    z-index: 2147483647 !important;\r
    pointer-events: auto !important;\r
    transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s;\r
    isolation: isolate;\r
    padding: 8px;\r
    background: rgba(255, 255, 255, 0.02);\r
    border-radius: 16px;\r
    backdrop-filter: blur(20px);\r
    -webkit-backdrop-filter: blur(20px);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-quick-buttons:not(.minimized) {\r
    background: rgba(30, 41, 59, 0.3);\r
}\r
\r
.chatgpt-helper-quick-buttons:not(.minimized) {\r
    box-sizing: border-box;\r
    max-height: calc(100% - 16px);\r
    overflow-y: auto;\r
    scrollbar-width: thin;\r
}\r
\r
.chatgpt-helper-quick-buttons:not(.minimized)[data-dock-edge="left"] {\r
    left: 8px;\r
    right: auto;\r
}\r
\r
.chatgpt-helper-quick-buttons:not(.minimized) > * {\r
    flex-shrink: 0;\r
}\r
\r
.chatgpt-helper-quick-buttons.hidden {\r
    display: none !important;\r
    visibility: hidden !important;\r
}\r
\r
.chatgpt-helper-quick-bubble {\r
    display: none;\r
}\r
\r
.chatgpt-helper-quick-buttons.minimized {\r
    --gh-quick-bubble-size: 44px;\r
    right: auto;\r
    left: max(0px, calc(100% - var(--gh-quick-bubble-size)));\r
    top: max(0px, calc((100% - var(--gh-quick-bubble-size)) * var(--gh-quick-bubble-position, 0.5)));\r
    transform: none;\r
    width: var(--gh-quick-bubble-size);\r
    height: var(--gh-quick-bubble-size);\r
    box-sizing: border-box;\r
    padding: 0;\r
    background: transparent;\r
    backdrop-filter: none;\r
    transition: none;\r
}\r
\r
.chatgpt-helper-quick-buttons.minimized[data-dock-edge="left"] {\r
    left: 0;\r
}\r
\r
.chatgpt-helper-quick-buttons.minimized.bubble-dragging {\r
    top: 0;\r
    left: 0;\r
}\r
\r
.chatgpt-helper-quick-buttons.minimized > :not(.chatgpt-helper-quick-bubble) {\r
    display: none !important;\r
}\r
\r
.chatgpt-helper-quick-buttons.minimized .chatgpt-helper-quick-bubble {\r
    --gh-quick-bubble-direction: -1;\r
    --gh-quick-bubble-peek: 6px;\r
    --gh-quick-bubble-reveal: 22px;\r
    --gh-quick-bubble-offset: calc(var(--gh-quick-bubble-direction) * var(--gh-quick-bubble-peek));\r
    --gh-quick-bubble-surface: #f6f8f5;\r
    position: relative;\r
    isolation: isolate;\r
    display: flex;\r
    width: 100%;\r
    height: 100%;\r
    align-items: center;\r
    justify-content: center;\r
    box-sizing: border-box;\r
    padding: 0;\r
    border: 0;\r
    background: transparent;\r
    cursor: grab;\r
    touch-action: none;\r
    user-select: none;\r
    -webkit-tap-highlight-color: transparent;\r
}\r
\r
.chatgpt-helper-quick-buttons.minimized[data-dock-edge="left"] .chatgpt-helper-quick-bubble {\r
    --gh-quick-bubble-direction: 1;\r
}\r
\r
/* The plate extends past the viewport while the cap and logo slide together. */\r
.chatgpt-helper-quick-bubble::before {\r
    content: '';\r
    position: absolute;\r
    z-index: -1;\r
    inset: 0 auto 0 0;\r
    width: calc(100% + var(--gh-quick-bubble-reveal));\r
    border-radius: 22px 0 0 22px;\r
    background-color: color-mix(in srgb, var(--gh-quick-bubble-surface), transparent 25%);\r
    box-shadow: 0 2px 8px rgb(0 0 0 / 16%);\r
    transition: transform 180ms cubic-bezier(0.25, 1, 0.5, 1), background-color 160ms ease;\r
}\r
\r
[data-dock-edge="left"] .chatgpt-helper-quick-bubble::before {\r
    inset: 0 0 0 auto;\r
    border-radius: 0 22px 22px 0;\r
}\r
\r
.chatgpt-helper-quick-bubble-logo {\r
    border-radius: 50%;\r
    opacity: 0.84;\r
    transition: transform 180ms cubic-bezier(0.25, 1, 0.5, 1), opacity 160ms ease;\r
}\r
\r
.chatgpt-helper-quick-bubble::before,\r
.chatgpt-helper-quick-bubble-logo {\r
    transform: translateX(var(--gh-quick-bubble-offset));\r
}\r
\r
.chatgpt-helper-quick-buttons.minimized:not(.bubble-dragging, .bubble-snapping) .chatgpt-helper-quick-bubble:is(:hover, :focus-visible) {\r
    --gh-quick-bubble-peek: var(--gh-quick-bubble-reveal);\r
}\r
\r
.chatgpt-helper-quick-bubble:is(:hover, :focus-visible)::before,\r
.chatgpt-helper-quick-buttons:is(.bubble-dragging, .bubble-snapping) .chatgpt-helper-quick-bubble::before {\r
    background-color: var(--gh-quick-bubble-surface);\r
}\r
\r
.chatgpt-helper-quick-bubble:is(:hover, :focus-visible) .chatgpt-helper-quick-bubble-logo,\r
.chatgpt-helper-quick-buttons:is(.bubble-dragging, .bubble-snapping) .chatgpt-helper-quick-bubble-logo {\r
    opacity: 1;\r
}\r
\r
.chatgpt-helper-quick-buttons:is(.bubble-dragging, .bubble-snapping) .chatgpt-helper-quick-bubble::before {\r
    width: 100%;\r
    border-radius: 50%;\r
}\r
\r
.chatgpt-helper-quick-buttons:is(.bubble-dragging, .bubble-snapping) .chatgpt-helper-quick-bubble::before,\r
.chatgpt-helper-quick-buttons:is(.bubble-dragging, .bubble-snapping) .chatgpt-helper-quick-bubble-logo {\r
    transform: none;\r
    transition: none;\r
}\r
\r
.chatgpt-helper-quick-buttons.bubble-dragging .chatgpt-helper-quick-bubble {\r
    cursor: grabbing;\r
}\r
\r
.chatgpt-helper-quick-bubble:focus-visible {\r
    outline: none;\r
}\r
\r
.chatgpt-helper-quick-bubble:focus-visible .chatgpt-helper-quick-bubble-logo {\r
    outline: 2px solid var(--gh-focus-ring);\r
    outline-offset: 2px;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
    .chatgpt-helper-quick-bubble::before,\r
    .chatgpt-helper-quick-bubble-logo { transition: none; }\r
}\r
\r
.chatgpt-helper-quick-btn {\r
    width: 44px !important;\r
    height: 44px !important;\r
    min-width: 44px !important;\r
    min-height: 44px !important;\r
    border-radius: 12px;\r
    border: 1px solid var(--gh-border);\r
    background: var(--gh-bg) !important;\r
    color: var(--gh-text) !important;\r
    cursor: pointer !important;\r
    display: flex !important;\r
    align-items: center;\r
    justify-content: center;\r
    font-size: 20px;\r
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\r
    box-shadow: 0 2px 8px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04);\r
    pointer-events: auto !important;\r
    user-select: none !important;\r
    -webkit-user-select: none !important;\r
    -moz-user-select: none !important;\r
    position: relative;\r
    z-index: 2147483647 !important;\r
    margin: 0 !important;\r
    padding: 0 !important;\r
    outline: none !important;\r
    -webkit-tap-highlight-color: transparent;\r
    backdrop-filter: blur(10px);\r
    -webkit-backdrop-filter: blur(10px);\r
}\r
\r
.chatgpt-helper-quick-btn:active {\r
    transform: scale(0.92);\r
    box-shadow: 0 1px 4px rgba(0,0,0,0.1);\r
}\r
\r
.chatgpt-helper-quick-btn:hover {\r
    background: var(--gh-hover) !important;\r
    transform: translateY(-2px) scale(1.05);\r
    box-shadow: 0 8px 16px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08);\r
    border-color: var(--gh-primary);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-quick-btn {\r
    background: rgba(30, 41, 59, 0.9) !important;\r
    border-color: rgba(71, 85, 105, 0.5);\r
    box-shadow: 0 2px 8px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-quick-btn:hover {\r
    background: rgba(51, 65, 85, 0.95) !important;\r
    box-shadow: 0 8px 16px rgba(0,0,0,0.4), 0 2px 4px rgba(0,0,0,0.3);\r
}\r
\r
.chatgpt-helper-quick-btn.disabled {\r
    opacity: 0.4;\r
    cursor: default;\r
}\r
\r
.chatgpt-helper-quick-btn.disabled:hover {\r
    transform: none;\r
}\r
\r
.chatgpt-helper-btn-divider {\r
    height: 1px;\r
    background: var(--gh-border);\r
    margin: 4px 0;\r
}\r
\r
.chatgpt-helper-table-copy-btn {\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    width: 28px;\r
    height: 28px;\r
    margin: 4px 0 4px auto;\r
    padding: 0;\r
    border: 1px solid var(--gh-control-border);\r
    border-radius: 6px;\r
    background: var(--gh-control-bg);\r
    color: var(--gh-text-secondary);\r
    cursor: pointer;\r
}\r
\r
.chatgpt-helper-table-copy-btn:hover,\r
.chatgpt-helper-table-copy-btn:focus-visible {\r
    background: var(--gh-control-bg-hover);\r
    color: var(--gh-text);\r
}\r
\r
.chatgpt-helper-table-copy-btn:focus-visible {\r
    outline: 2px solid var(--gh-focus-ring);\r
    outline-offset: 2px;\r
}\r
\r
/* \u951A\u70B9\u6807\u8BB0 - \u4FA7\u8FB9\u5C0F\u6807\u8BB0 */\r
.chatgpt-helper-anchor-marker {\r
    position: absolute;\r
    left: 0;\r
    width: 4px;\r
    height: 24px;\r
    background: var(--gh-header-bg, #10a37f);\r
    border-radius: 0 4px 4px 0;\r
    z-index: 999;\r
    pointer-events: none;\r
    box-shadow: 2px 0 4px rgba(0,0,0,0.1);\r
}\r
.chatgpt-helper-anchor-marker::before {\r
    content: '';\r
    position: absolute;\r
    left: 7px;\r
    top: 8px;\r
    width: 6px;\r
    height: 6px;\r
    border-radius: 999px;\r
    background: var(--gh-primary, #64748b);\r
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--gh-primary, #64748b), transparent 72%);\r
}\r
\r
/* Toast \u901A\u77E5 */\r
@keyframes fadeIn {\r
    from { opacity: 0; transform: translateX(-50%) translateY(10px); }\r
    to { opacity: 1; transform: translateX(-50%) translateY(0); }\r
}\r
\r
/* \u5E95\u90E8\u5BFC\u822A\u6309\u94AE\u7EC4 */\r
.scroll-nav-container {\r
    display: flex;\r
    flex-direction: row;\r
    gap: 8px;\r
    padding: 12px;\r
    border-top: 1px solid var(--gh-border, #e5e7eb);\r
    background: var(--gh-bg-secondary, #f9fafb);\r
    flex-shrink: 0;\r
    justify-content: space-between;\r
}\r
\r
body[data-gh-mode="dark"] .scroll-nav-container {\r
    background: var(--gh-bg-secondary, #0f172a);\r
    border-top-color: var(--gh-border, #475569);\r
}\r
\r
.scroll-nav-btn {\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    gap: 6px;\r
    padding: 8px 12px;\r
    border: 1px solid var(--gh-input-border, #d1d5db);\r
    border-radius: 8px;\r
    background: var(--gh-bg, #ffffff);\r
    color: var(--gh-text, #1f2937);\r
    font-size: 12px;\r
    font-weight: 500;\r
    cursor: pointer;\r
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\r
    flex: 1;\r
    box-sizing: border-box;\r
    min-width: 0;\r
}\r
\r
body[data-gh-mode="dark"] .scroll-nav-btn {\r
    background: var(--gh-bg, #1e293b);\r
    border-color: var(--gh-input-border, #64748b);\r
    color: var(--gh-text, #f1f5f9);\r
}\r
\r
.scroll-nav-btn:hover {\r
    background: var(--gh-hover, #f3f4f6);\r
    border-color: var(--gh-primary, #10a37f);\r
    transform: translateY(-1px);\r
    box-shadow: 0 2px 8px rgba(16, 163, 127, 0.15);\r
}\r
\r
body[data-gh-mode="dark"] .scroll-nav-btn:hover {\r
    background: var(--gh-hover, #334155);\r
    box-shadow: 0 2px 8px rgba(59, 130, 246, 0.3);\r
}\r
\r
.scroll-nav-btn:active {\r
    transform: translateY(0);\r
}\r
\r
.scroll-nav-btn span:first-child {\r
    font-size: 14px;\r
    flex-shrink: 0;\r
}\r
\r
.scroll-nav-btn span:last-child {\r
    white-space: nowrap;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
}\r
\r
.scroll-nav-btn[style*="opacity: 0.4"] {\r
    opacity: 0.4 !important;\r
    cursor: default !important;\r
}\r
\r
.scroll-nav-btn[style*="opacity: 0.4"]:hover {\r
    transform: none;\r
    box-shadow: none;\r
}\r
\r
.chatgpt-helper-conversations-root {\r
    flex: 1;\r
    overflow-y: auto;\r
    overflow-x: hidden !important;\r
    padding: 8px;\r
    min-height: 0;\r
}\r
\r
.chatgpt-helper-conversations-search {\r
    padding: 8px 12px;\r
    border-bottom: 1px solid var(--gh-border, #e5e7eb);\r
    background: var(--gh-bg, #ffffff);\r
    flex-shrink: 0;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-conversations-search {\r
    background: var(--gh-bg, #111827);\r
    border-bottom-color: var(--gh-border, #475569);\r
}\r
\r
.chatgpt-helper-conversations-search-input {\r
    width: 100%;\r
    padding: 8px 12px;\r
    border: 1px solid var(--gh-input-border, #d1d5db);\r
    border-radius: 8px;\r
    background: var(--gh-input-bg, #ffffff);\r
    color: var(--gh-text, #1f2937);\r
    font-size: 14px;\r
    box-sizing: border-box;\r
    transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;\r
}\r
\r
.chatgpt-helper-conversations-search-input:focus {\r
    outline: none;\r
    border-color: var(--gh-primary, #10a37f);\r
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--gh-primary, #10a37f), transparent 80%);\r
}\r
\r
.chatgpt-helper-batch-toolbar {\r
    padding: 8px 12px;\r
    border-bottom: 1px solid var(--gh-border, #e5e7eb);\r
    display: flex;\r
    gap: 8px;\r
    align-items: center;\r
    background: var(--gh-active-bg, #e5e7eb);\r
    font-size: 13px;\r
    flex-shrink: 0;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-batch-toolbar {\r
    border-bottom-color: var(--gh-border, #475569);\r
}\r
\r
.chatgpt-helper-batch-toolbar-btn {\r
    padding: 4px 8px;\r
    border: 1px solid var(--gh-border, #d1d5db);\r
    border-radius: 6px;\r
    background: var(--gh-bg, #ffffff);\r
    color: var(--gh-text, #1f2937);\r
    cursor: pointer;\r
    font-size: 12px;\r
    transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;\r
}\r
\r
.chatgpt-helper-batch-toolbar-btn:hover {\r
    transform: translateY(-1px);\r
    border-color: var(--gh-primary, #10a37f);\r
    box-shadow: 0 8px 18px rgba(15, 23, 42, 0.10);\r
}\r
\r
.chatgpt-helper-batch-toolbar-btn.danger {\r
    background: #ef4444;\r
    border-color: rgba(239, 68, 68, 0.65);\r
    color: #ffffff;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-batch-toolbar-btn {\r
    background: var(--gh-bg, #0f172a);\r
    border-color: var(--gh-border, #475569);\r
    color: var(--gh-text, #f8fafc);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-batch-toolbar-btn.danger {\r
    background: #dc2626;\r
    border-color: rgba(248, 113, 113, 0.55);\r
}\r
\r
/* \u4F1A\u8BDD\u6A21\u5757\u6837\u5F0F */\r
.chatgpt-helper-folder-item {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    padding: 10px 12px;\r
    margin-bottom: 4px;\r
    border-radius: 8px;\r
    background: var(--gh-bg-secondary, #f9fafb);\r
    cursor: pointer;\r
    transition: all 0.2s;\r
    border: 1px solid transparent;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-folder-item {\r
    background: var(--gh-bg-secondary, #0f172a);\r
}\r
\r
.chatgpt-helper-folder-item:hover {\r
    background: var(--gh-hover, #f3f4f6);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-folder-item:hover {\r
    background: var(--gh-hover, #334155);\r
}\r
\r
.chatgpt-helper-folder-item.default {\r
    background: var(--gh-folder-bg-default, #e0f2fe);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-folder-item.default {\r
    background: var(--gh-bg-secondary, #111827);\r
}\r
\r
.chatgpt-helper-folder-item.expanded {\r
    background: var(--gh-folder-bg-expanded, #c7d2fe) !important;\r
    border: 2px solid var(--gh-border-active, #6366f1) !important;\r
    box-shadow: 0 2px 8px rgba(99, 102, 241, 0.25);\r
    border-radius: 8px 8px 0 0;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-folder-item.expanded {\r
    background: rgba(99, 102, 241, 0.2) !important;\r
    border-color: rgba(99, 102, 241, 0.5) !important;\r
    box-shadow: 0 2px 8px rgba(99, 102, 241, 0.3);\r
}\r
\r
.chatgpt-helper-folder-info {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    flex: 1;\r
    min-width: 0;\r
}\r
\r
.chatgpt-helper-folder-icon {\r
    font-size: 18px;\r
    width: 24px;\r
    height: 24px;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    flex-shrink: 0;\r
    color: var(--gh-text-secondary, #6b7280);\r
}\r
\r
.chatgpt-helper-folder-name {\r
    font-weight: 500;\r
    color: var(--gh-text, #1f2937);\r
    font-size: 14px;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
    flex: 1;\r
}\r
\r
.chatgpt-helper-folder-count {\r
    font-size: 12px;\r
    color: var(--gh-text-secondary, #6b7280);\r
    margin-left: 4px;\r
}\r
\r
.chatgpt-helper-folder-arrow {\r
    font-size: 12px;\r
    color: var(--gh-text-secondary, #6b7280);\r
    transition: transform 0.2s;\r
    flex-shrink: 0;\r
}\r
\r
.chatgpt-helper-folder-actions {\r
    display: flex;\r
    align-items: center;\r
    gap: 6px;\r
    flex-shrink: 0;\r
}\r
\r
/* \u9ED8\u8BA4\u9690\u85CF\u5220\u9664\u6309\u94AE\uFF0Chover \u65F6\u663E\u793A\uFF08\u907F\u514D\u754C\u9762\u566A\u97F3\uFF09 */\r
.chatgpt-helper-folder-delete-btn {\r
    width: 26px;\r
    height: 26px;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    border-radius: 6px;\r
    border: 1px solid transparent;\r
    background: transparent;\r
    color: var(--gh-text-secondary, #6b7280);\r
    cursor: pointer;\r
    padding: 0;\r
    line-height: 1;\r
    font-size: 14px;\r
    opacity: 0;\r
    pointer-events: none;\r
    transition: opacity 0.15s ease, background 0.15s ease, border-color 0.15s ease, color 0.15s ease;\r
}\r
\r
.chatgpt-helper-folder-item:hover .chatgpt-helper-folder-delete-btn,\r
.chatgpt-helper-folder-delete-btn:focus-visible {\r
    opacity: 1;\r
    pointer-events: auto;\r
}\r
\r
.chatgpt-helper-folder-delete-btn:hover {\r
    background: rgba(239, 68, 68, 0.12);\r
    border-color: rgba(239, 68, 68, 0.35);\r
    color: #ef4444;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-folder-delete-btn:hover {\r
    background: rgba(239, 68, 68, 0.18);\r
    border-color: rgba(239, 68, 68, 0.45);\r
}\r
\r
.chatgpt-helper-folder-delete-btn:focus-visible {\r
    outline: 2px solid rgba(99, 102, 241, 0.55);\r
    outline-offset: 2px;\r
}\r
\r
/* \u4F1A\u8BDD\u6A21\u5F0F\uFF1A\u6536\u4EF6\u7BB1\u4E0E\u5176\u4ED6\u6587\u4EF6\u5939\u5206\u5272\u7EBF */\r
.chatgpt-helper-folder-divider {\r
    height: 1px;\r
    background: var(--gh-border, #e5e7eb);\r
    opacity: 0.75;\r
    margin: 8px 6px;\r
    border-radius: 1px;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-folder-divider {\r
    background: var(--gh-border, #475569);\r
    opacity: 0.65;\r
}\r
\r
.chatgpt-helper-folder-item.expanded .chatgpt-helper-folder-arrow {\r
    transform: rotate(90deg);\r
}\r
\r
.chatgpt-helper-conversations-list {\r
    width: calc(100% - 8px);\r
    margin-left: 4px;\r
    margin-right: 4px;\r
    padding: 8px;\r
    background: var(--gh-bg-secondary, #f9fafb);\r
    /* \u79FB\u9664\u4F1A\u8BDD\u5217\u8868\u5DE6/\u53F3/\u4E0B\u65B9\u201C\u84DD\u7EBF\u201D\uFF08\u539F\u672C\u6765\u81EA\u6FC0\u6D3B\u8272\u8FB9\u6846\uFF09 */\r
    border: 2px solid transparent;\r
    border-top: none;\r
    border-radius: 0 0 8px 8px;\r
    margin-top: -4px;\r
    margin-bottom: 4px;\r
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);\r
    /* \u8BA9\u4F1A\u8BDD\u5217\u8868\u5360\u6EE1\u53EF\u7528\u9AD8\u5EA6\uFF0C\u7531\u5916\u5C42\u5BB9\u5668\u63A7\u5236\u6EDA\u52A8 */\r
    max-height: none;\r
    height: auto;\r
    overflow-y: auto;\r
    overflow-x: hidden !important;\r
    scrollbar-width: none;\r
    -ms-overflow-style: none;\r
}\r
\r
.chatgpt-helper-conversations-list::-webkit-scrollbar {\r
    display: none;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-conversations-list {\r
    background: var(--gh-bg-secondary, #1a1a1a);\r
    border-color: transparent;\r
    box-shadow: 0 2px 14px rgba(0, 0, 0, 0.35);\r
}\r
\r
.chatgpt-helper-conversation-item {\r
    display: flex;\r
    align-items: center;\r
    padding: 8px 12px;\r
    margin-bottom: 4px;\r
    border-radius: 6px;\r
    background: var(--gh-bg, #ffffff);\r
    border: 1px solid transparent;\r
    cursor: pointer;\r
    transition: all 0.2s;\r
    gap: 8px;\r
    position: relative;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-conversation-item {\r
    background: var(--gh-bg, #1e293b);\r
}\r
\r
.chatgpt-helper-conversation-item.pinned {\r
    background: color-mix(in srgb, var(--gh-active-bg, #e5e7eb), var(--gh-bg, #ffffff) 42%);\r
    border: 1px solid color-mix(in srgb, var(--gh-border, #e5e7eb), transparent 18%);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-conversation-item.pinned {\r
    background: color-mix(in srgb, var(--gh-active-bg, rgba(59,130,246,0.3)), var(--gh-bg, #1e293b) 44%);\r
    border-color: color-mix(in srgb, var(--gh-border, #475569), transparent 20%);\r
}\r
\r
.chatgpt-helper-conversation-item:hover {\r
    background: var(--gh-hover, #f3f4f6);\r
    border-color: var(--gh-primary, #10a37f);\r
    transform: translateY(-2px);\r
    box-shadow: 0 4px 12px rgba(16, 163, 127, 0.15);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-conversation-item:hover {\r
    background: var(--gh-hover, #334155);\r
}\r
\r
.chatgpt-helper-conversations-empty {\r
    padding: 12px;\r
    color: var(--gh-text-secondary, #9ca3af);\r
    font-size: 13px;\r
    text-align: center;\r
}\r
\r
/* \u4F1A\u8BDD\u5DE5\u5177\u680F\u6837\u5F0F */\r
.chatgpt-helper-conversations-toolbar {\r
    display: flex;\r
    gap: 6px;\r
    padding: 10px 12px;\r
    border-bottom: 1px solid var(--gh-border, #e5e7eb);\r
    background: var(--gh-bg-secondary, #f9fafb);\r
    flex-shrink: 0;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-conversations-toolbar {\r
    background: var(--gh-bg-secondary, #0f172a);\r
    border-bottom-color: var(--gh-border, #475569);\r
}\r
\r
.chatgpt-helper-conversations-toolbar-btn {\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    min-width: 32px;\r
    height: 32px;\r
    padding: 5px 8px;\r
    border: 1px solid var(--gh-input-border, #d1d5db);\r
    border-radius: 6px;\r
    background: var(--gh-bg-secondary, #f9fafb);\r
    color: var(--gh-text, #374151);\r
    cursor: pointer;\r
    font-size: 13px;\r
    transition: all 0.2s ease;\r
    flex-shrink: 0;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-conversations-toolbar-btn {\r
    background: var(--gh-bg-secondary, #1a1a1a);\r
    border-color: var(--gh-input-border, #4a5568);\r
    color: var(--gh-text, #e5e5e5);\r
}\r
\r
.chatgpt-helper-conversations-toolbar-btn:hover {\r
    background: var(--gh-hover, #f3f4f6);\r
    border-color: #9ca3af;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-conversations-toolbar-btn:hover {\r
    background: var(--gh-hover, #1f2937);\r
    border-color: #6b7280;\r
}\r
\r
.chatgpt-helper-conversations-toolbar-btn.batch-mode.active {\r
    background: var(--gh-border-active, #6366f1) !important;\r
    color: white !important;\r
    border-color: var(--gh-border-active, #6366f1) !important;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-conversations-toolbar-btn.batch-mode.active {\r
    background: rgba(99, 102, 241, 0.8) !important;\r
    border-color: rgba(99, 102, 241, 0.8) !important;\r
}\r
\r
.chatgpt-helper-folder-select {\r
    flex: 1;\r
    padding: 5px 8px;\r
    border: 1px solid var(--gh-input-border, #d1d5db);\r
    border-radius: 6px;\r
    background: var(--gh-bg-secondary, #f9fafb);\r
    color: var(--gh-text, #374151);\r
    font-size: 13px;\r
    cursor: pointer;\r
    min-width: 80px;\r
    height: 32px;\r
    box-sizing: border-box;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-folder-select {\r
    background: var(--gh-bg-secondary, #1a1a1a);\r
    border-color: var(--gh-input-border, #4a5568);\r
    color: var(--gh-text, #e5e5e5);\r
}\r
\r
.chatgpt-helper-folder-select:focus {\r
    outline: none;\r
    border-color: var(--gh-border-active, #6366f1);\r
}\r
\r
.chatgpt-helper-export-container {\r
    flex: 1;\r
    overflow: auto;\r
    padding: 0;\r
    min-height: 0;\r
    position: relative;\r
    box-sizing: border-box;\r
}\r
\r
/* \u8BBE\u7F6E\u9762\u677F\u6837\u5F0F */\r
.chatgpt-helper-setting-section {\r
    position: relative;\r
    margin-bottom: 18px;\r
    background:\r
        linear-gradient(180deg, color-mix(in srgb, var(--gh-bg-secondary, #f9fafb), white 20%) 0%, var(--gh-bg-secondary, #f9fafb) 100%);\r
    border-radius: 16px;\r
    border: 1px solid color-mix(in srgb, var(--gh-border, #e5e7eb), transparent 8%);\r
    overflow: visible;\r
    box-shadow:\r
        0 14px 30px rgba(15, 23, 42, 0.08),\r
        inset 0 1px 0 rgba(255,255,255,0.45);\r
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;\r
}\r
\r
.chatgpt-helper-setting-section:has(.chatgpt-helper-custom-select.open) {\r
    z-index: 30;\r
    overflow: visible !important;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-setting-section {\r
    background:\r
        linear-gradient(180deg, color-mix(in srgb, var(--gh-bg-secondary, #101827), white 4%) 0%, var(--gh-bg-secondary, #101827) 100%);\r
    border-color: color-mix(in srgb, var(--gh-border, #2d3748), transparent 10%);\r
    box-shadow:\r
        0 18px 34px rgba(2, 6, 23, 0.34),\r
        inset 0 1px 0 rgba(255,255,255,0.04);\r
}\r
\r
.chatgpt-helper-setting-section-header {\r
    cursor: pointer;\r
    display: flex;\r
    justify-content: center;\r
    align-items: center;\r
    user-select: none;\r
    padding: 16px 18px;\r
    font-size: 14px;\r
    font-weight: 700;\r
    color: var(--gh-text, #374151);\r
    letter-spacing: 0.06em;\r
    text-align: center;\r
    transition: background 0.2s, border-color 0.2s;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-setting-section-header {\r
    color: var(--gh-text, #e5e5e5);\r
}\r
\r
.chatgpt-helper-setting-section-header:hover {\r
    background: color-mix(in srgb, var(--gh-hover, #f3f4f6), transparent 12%);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-setting-section-header:hover {\r
    background: color-mix(in srgb, var(--gh-hover, #1f2937), transparent 8%);\r
}\r
\r
.chatgpt-helper-setting-section-content {\r
    padding: 0 16px 16px 16px;\r
    display: flex;\r
    flex-direction: column;\r
    gap: 10px;\r
}\r
\r
.chatgpt-helper-setting-item {\r
    display: flex;\r
    justify-content: space-between;\r
    align-items: center;\r
    padding: 14px 16px;\r
    background:\r
        linear-gradient(180deg, color-mix(in srgb, var(--gh-bg, #ffffff), white 12%) 0%, var(--gh-bg, #ffffff) 100%);\r
    border-radius: 14px;\r
    border: 1px solid color-mix(in srgb, var(--gh-border, #e5e7eb), transparent 18%);\r
    box-shadow:\r
        0 8px 18px rgba(15, 23, 42, 0.04),\r
        inset 0 1px 0 rgba(255,255,255,0.38);\r
    transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;\r
}\r
\r
.chatgpt-helper-setting-item:has(.chatgpt-helper-custom-select.open) {\r
    align-items: flex-start;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-setting-item {\r
    background:\r
        linear-gradient(180deg, color-mix(in srgb, var(--gh-bg, #0f1419), white 3%) 0%, var(--gh-bg, #0f1419) 100%);\r
    border-color: color-mix(in srgb, var(--gh-border, #2d3748), transparent 14%);\r
    box-shadow:\r
        0 10px 22px rgba(2, 6, 23, 0.28),\r
        inset 0 1px 0 rgba(255,255,255,0.03);\r
}\r
\r
.chatgpt-helper-setting-item:hover {\r
    transform: translateY(-1px);\r
    border-color: color-mix(in srgb, var(--gh-primary, #10a37f), transparent 24%);\r
    box-shadow:\r
        0 12px 26px rgba(15, 23, 42, 0.08),\r
        inset 0 1px 0 rgba(255,255,255,0.48);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-setting-item:hover {\r
    box-shadow:\r
        0 14px 28px rgba(2, 6, 23, 0.34),\r
        inset 0 1px 0 rgba(255,255,255,0.05);\r
}\r
\r
.chatgpt-helper-setting-item-info {\r
    flex: 1;\r
    margin-right: 12px;\r
    min-width: 0;\r
    display: flex;\r
    flex-direction: column;\r
    justify-content: center;\r
}\r
\r
.chatgpt-helper-setting-item-label {\r
    font-size: 14px;\r
    font-weight: 600;\r
    color: var(--gh-text, #374151);\r
    margin-bottom: 2px;\r
    white-space: nowrap;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-setting-item-label {\r
    color: var(--gh-text, #e5e5e5);\r
}\r
\r
.chatgpt-helper-setting-item-desc {\r
    font-size: 12px;\r
    color: var(--gh-text-secondary, #9ca3af);\r
    line-height: 1.4;\r
}\r
\r
.chatgpt-helper-setting-subheading {\r
    margin: 10px 4px 2px;\r
    font-size: 11px;\r
    font-weight: 700;\r
    line-height: 1.2;\r
    letter-spacing: 0.08em;\r
    text-transform: uppercase;\r
    color: color-mix(in srgb, var(--gh-text-secondary, #6b7280), var(--gh-text, #111827) 22%);\r
}\r
\r
.chatgpt-helper-setting-subheading:first-child {\r
    margin-top: 2px;\r
}\r
\r
.chatgpt-helper-setting-custom-block {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 8px;\r
}\r
\r
.chatgpt-helper-setting-custom-block .chatgpt-helper-setting-item {\r
    margin: 0;\r
}\r
\r
.chatgpt-helper-settings-scroll {\r
    scrollbar-width: thin;\r
}\r
\r
.chatgpt-helper-settings-compact {\r
    flex: 1;\r
    min-height: 0;\r
    overflow-y: auto;\r
    padding: 10px 12px 16px;\r
    box-sizing: border-box;\r
}\r
\r
.chatgpt-helper-settings-compact-section {\r
    margin: 0 0 10px;\r
    border: 1px solid var(--gh-panel-line, #e5e7eb);\r
    border-radius: 12px;\r
    background: color-mix(in srgb, var(--gh-panel-card, #ffffff), transparent 4%);\r
    overflow: hidden;\r
    transition: border-color 0.16s ease;\r
}\r
\r
.chatgpt-helper-settings-compact-section:hover {\r
    border-color: color-mix(in srgb, var(--gh-primary, #10a37f), transparent 58%);\r
}\r
\r
.chatgpt-helper-settings-compact-section:last-of-type {\r
    margin-bottom: 8px;\r
}\r
\r
.chatgpt-helper-settings-compact-title {\r
    padding: 0;\r
    font-size: 12.5px;\r
    line-height: 1.2;\r
    font-weight: 650;\r
    color: var(--gh-text, #111827);\r
    letter-spacing: 0.01em;\r
    text-transform: none;\r
}\r
\r
.chatgpt-helper-settings-compact-title-btn {\r
    width: 100%;\r
    display: flex;\r
    align-items: center;\r
    gap: 7px;\r
    border: 0;\r
    border-radius: 0;\r
    background: transparent;\r
    padding: 10px 12px;\r
    color: inherit;\r
    cursor: pointer;\r
    font: inherit;\r
    letter-spacing: inherit;\r
    line-height: inherit;\r
    text-align: left;\r
    text-transform: inherit;\r
}\r
\r
.chatgpt-helper-settings-compact-section:not(.collapsed) .chatgpt-helper-settings-compact-title-btn {\r
    color: color-mix(in srgb, var(--gh-primary, #10a37f), var(--gh-text, #111827) 28%);\r
}\r
\r
.chatgpt-helper-settings-compact-title-btn:hover {\r
    background: color-mix(in srgb, var(--gh-hover, #f3f4f6), transparent 62%);\r
    color: var(--gh-text, #111827);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-settings-compact-title-btn:hover {\r
    background: color-mix(in srgb, var(--gh-hover, #1f2937), transparent 48%);\r
}\r
\r
.chatgpt-helper-settings-compact-title-chevron {\r
    width: 14px;\r
    min-width: 14px;\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    color: var(--gh-text-secondary, #6b7280);\r
    font-size: 12px;\r
    transform: rotate(90deg);\r
    transition: transform 150ms ease;\r
}\r
\r
.chatgpt-helper-settings-compact-section.collapsed .chatgpt-helper-settings-compact-title-chevron {\r
    transform: rotate(0deg);\r
}\r
\r
.chatgpt-helper-settings-compact-section.collapsed .chatgpt-helper-settings-compact-list {\r
    display: none;\r
}\r
\r
.chatgpt-helper-settings-compact-title-count {\r
    margin-left: auto;\r
    min-width: 20px;\r
    padding: 2px 7px;\r
    border-radius: 999px;\r
    text-align: center;\r
    font-size: 10.5px;\r
    font-weight: 650;\r
    line-height: 1.3;\r
    font-variant-numeric: tabular-nums;\r
    letter-spacing: 0;\r
    color: var(--gh-text-secondary, #6b7280);\r
    background: color-mix(in srgb, var(--gh-hover, #f3f4f6), transparent 24%);\r
}\r
\r
.chatgpt-helper-settings-compact-title-text {\r
    min-width: 0;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.chatgpt-helper-settings-compact-list {\r
    border-top: 1px solid var(--gh-panel-muted-line, #e5e7eb);\r
    padding: 0 10px 4px;\r
}\r
\r
.chatgpt-helper-settings-compact-row {\r
    min-height: 38px;\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    gap: 12px;\r
    padding: 4px 2px;\r
    border-bottom: 1px solid color-mix(in srgb, var(--gh-border, #e5e7eb), transparent 18%);\r
    box-sizing: border-box;\r
}\r
\r
.chatgpt-helper-settings-compact-row:hover {\r
    background: color-mix(in srgb, var(--gh-hover, #f3f4f6), transparent 58%);\r
}\r
\r
.chatgpt-helper-settings-compact-label {\r
    min-width: 0;\r
    flex: 1;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
    font-size: 13px;\r
    font-weight: 500;\r
    line-height: 1.35;\r
    color: var(--gh-text, #374151);\r
}\r
\r
.chatgpt-helper-settings-compact-label.has-desc {\r
    white-space: normal;\r
}\r
\r
.chatgpt-helper-settings-compact-label-text {\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.chatgpt-helper-settings-compact-desc {\r
    margin-top: 2px;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
    font-size: 11px;\r
    font-weight: 400;\r
    line-height: 1.25;\r
    color: var(--gh-text-secondary, #6b7280);\r
}\r
\r
.chatgpt-helper-settings-icon-label {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
}\r
\r
.chatgpt-helper-settings-icon-label .chatgpt-helper-inline-icon-wrap {\r
    width: 24px;\r
    min-width: 24px;\r
    height: 24px;\r
    margin-right: 0;\r
    border-radius: 6px;\r
}\r
\r
.chatgpt-helper-settings-compact-controls {\r
    min-width: 92px;\r
    display: flex;\r
    align-items: center;\r
    justify-content: flex-end;\r
    flex-shrink: 0;\r
}\r
\r
.chatgpt-helper-settings-compact-input {\r
    width: 96px;\r
    height: 28px;\r
    padding: 4px 8px;\r
    border: 1px solid var(--gh-border, #e5e7eb);\r
    border-radius: 6px;\r
    background: var(--gh-input-bg, #ffffff);\r
    color: var(--gh-text, #374151);\r
    font-size: 13px;\r
    box-sizing: border-box;\r
}\r
\r
.chatgpt-helper-settings-compact-text {\r
    width: 156px;\r
}\r
\r
.chatgpt-helper-settings-compact-select .chatgpt-helper-custom-select-trigger {\r
    min-height: 28px;\r
    padding: 4px 8px;\r
    border-radius: 6px;\r
    font-size: 13px;\r
}\r
\r
.chatgpt-helper-settings-compact-button {\r
    min-height: 28px;\r
    padding: 4px 10px;\r
    border-radius: 6px;\r
    font-size: 12px;\r
    font-weight: 600;\r
    box-shadow: none;\r
}\r
\r
.chatgpt-helper-settings-compact .chatgpt-helper-toggle {\r
    transform: scale(0.86);\r
    transform-origin: right center;\r
}\r
\r
.chatgpt-helper-settings-compact .chatgpt-helper-order-btn {\r
    width: 28px;\r
    height: 26px;\r
    min-width: 28px;\r
    padding: 0;\r
}\r
\r
.chatgpt-helper-settings-compact .chatgpt-helper-order-btn:disabled {\r
    opacity: 0.35;\r
    cursor: not-allowed;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-settings-compact-row:hover {\r
    background: color-mix(in srgb, var(--gh-hover, #1f2937), transparent 45%);\r
}\r
\r
.chatgpt-helper-setting-section-title {\r
    display: inline-block;\r
    text-align: center;\r
}\r
\r
.chatgpt-helper-theme-block-title,\r
.chatgpt-helper-setting-section-title {\r
    text-transform: none;\r
}\r
\r
.chatgpt-helper-inline-icon,\r
.chatgpt-helper-icon-logo,\r
.chatgpt-helper-quick-btn-logo {\r
    filter: drop-shadow(0 4px 12px rgba(15, 23, 42, 0.18));\r
}\r
\r
.chatgpt-helper-inline-icon-wrap {\r
    display: inline-flex;\r
    width: 28px;\r
    min-width: 28px;\r
    height: 28px;\r
    align-items: center;\r
    justify-content: center;\r
    margin-right: 8px;\r
    border-radius: 10px;\r
    background: color-mix(in srgb, var(--gh-hover, #f3f4f6), transparent 10%);\r
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.42);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-inline-icon-wrap {\r
    background: color-mix(in srgb, var(--gh-hover, #1f2937), transparent 10%);\r
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.04);\r
}\r
\r
.setting-toggle {\r
    position: relative;\r
    width: 42px;\r
    min-width: 42px;\r
    height: 24px;\r
    border-radius: 999px;\r
    cursor: pointer;\r
    border: 1px solid color-mix(in srgb, var(--gh-border, #cbd5e1), transparent 8%);\r
    background:\r
        linear-gradient(180deg, color-mix(in srgb, var(--gh-hover, #e5e7eb), white 18%) 0%, color-mix(in srgb, var(--gh-hover, #e5e7eb), transparent 12%) 100%);\r
    box-shadow:\r
        inset 0 1px 0 rgba(255,255,255,0.5),\r
        0 6px 14px rgba(15, 23, 42, 0.08);\r
    transition: background 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, transform 0.18s ease;\r
}\r
\r
.setting-toggle::after {\r
    content: '';\r
    position: absolute;\r
    top: 2px;\r
    left: 2px;\r
    width: 18px;\r
    height: 18px;\r
    border-radius: 999px;\r
    background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);\r
    box-shadow:\r
        0 4px 10px rgba(15, 23, 42, 0.14),\r
        inset 0 1px 0 rgba(255,255,255,0.85);\r
    transition: transform 0.22s ease;\r
}\r
\r
.setting-toggle.active {\r
    border-color: color-mix(in srgb, var(--gh-primary, #10a37f), transparent 24%);\r
    background:\r
        linear-gradient(135deg, color-mix(in srgb, var(--gh-primary, #10a37f), white 36%) 0%, color-mix(in srgb, var(--gh-primary, #10a37f), transparent 16%) 100%);\r
    box-shadow:\r
        inset 0 1px 0 rgba(255,255,255,0.38),\r
        0 10px 18px rgba(15, 23, 42, 0.12);\r
}\r
\r
.setting-toggle.active::after {\r
    transform: translateX(18px);\r
}\r
\r
body[data-gh-mode="dark"] .setting-toggle {\r
    border-color: color-mix(in srgb, var(--gh-border, #334155), transparent 10%);\r
    background:\r
        linear-gradient(180deg, color-mix(in srgb, #111827, white 4%) 0%, #0f172a 100%);\r
    box-shadow:\r
        inset 0 1px 0 rgba(255,255,255,0.05),\r
        0 8px 18px rgba(2, 6, 23, 0.28);\r
}\r
\r
body[data-gh-mode="dark"] .setting-toggle::after {\r
    background: linear-gradient(180deg, #f8fafc 0%, #dbeafe 100%);\r
    box-shadow:\r
        0 4px 12px rgba(2, 6, 23, 0.42),\r
        inset 0 1px 0 rgba(255,255,255,0.7);\r
}\r
\r
body[data-gh-mode="dark"] .setting-toggle.active {\r
    background:\r
        linear-gradient(135deg, color-mix(in srgb, var(--gh-primary, #6366f1), white 14%) 0%, color-mix(in srgb, var(--gh-primary, #6366f1), #0f172a 65%) 100%);\r
    box-shadow:\r
        inset 0 1px 0 rgba(255,255,255,0.06),\r
        0 10px 24px rgba(2, 6, 23, 0.34);\r
}\r
\r
.chatgpt-helper-settings-footer {\r
    padding: 10px 2px 4px;\r
}\r
\r
/* \u4E0E\u8BBE\u7F6E\u9875\u5176\u4ED6\u63A7\u4EF6\u4FDD\u6301\u4E00\u81F4\u7684\u7D27\u51D1\u6837\u5F0F */\r
.chatgpt-helper-about-btn {\r
    width: 100%;\r
    min-height: 32px;\r
    padding: 5px 10px;\r
    border-radius: 8px;\r
    border: 1px solid var(--gh-control-border, rgba(203, 213, 225, 0.9));\r
    background: var(--gh-control-bg, rgba(255, 255, 255, 0.86));\r
    color: var(--gh-text-secondary, #475569);\r
    font-size: 12.5px;\r
    font-weight: 600;\r
    letter-spacing: 0.01em;\r
    cursor: pointer;\r
    box-shadow: none;\r
    transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease;\r
}\r
\r
.chatgpt-helper-about-btn:hover {\r
    background: var(--gh-control-bg-hover, rgba(248, 250, 252, 0.96));\r
    border-color: color-mix(in srgb, var(--gh-primary, #10a37f), transparent 48%);\r
    color: var(--gh-text, #111827);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-about-btn {\r
    background: var(--gh-control-bg, rgba(32, 33, 35, 0.95));\r
    box-shadow: none;\r
}\r
\r
\r
#chatgpt-helper-about-modal {\r
    position: fixed;\r
    inset: 0;\r
    z-index: 10060;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    padding: 16px;\r
    background: rgba(9, 14, 26, 0.58);\r
    backdrop-filter: blur(8px) saturate(1.05);\r
    -webkit-backdrop-filter: blur(8px) saturate(1.05);\r
    opacity: 0;\r
    pointer-events: none;\r
    transition: opacity 0.2s var(--gh-fast-ease, ease);\r
}\r
\r
#chatgpt-helper-about-modal.open {\r
    opacity: 1;\r
    pointer-events: auto;\r
}\r
\r
.chatgpt-helper-about-dialog {\r
    width: min(840px, calc(100vw - 32px));\r
    max-height: min(780px, calc(100vh - 32px));\r
    display: flex;\r
    flex-direction: column;\r
    overflow: hidden;\r
    border-radius: 18px;\r
    border: 1px solid var(--gh-panel-line, rgba(226, 232, 240, 0.9));\r
    background: var(--gh-panel-surface, #ffffff);\r
    color: var(--gh-text, #0f172a);\r
    box-shadow:\r
        0 32px 80px rgba(2, 8, 23, 0.42),\r
        0 8px 24px rgba(2, 8, 23, 0.18),\r
        inset 0 1px 0 color-mix(in srgb, #ffffff, transparent 78%);\r
    transform: translateY(10px) scale(0.985);\r
    transition: transform 0.24s var(--gh-fast-ease, ease), box-shadow 0.24s var(--gh-fast-ease, ease);\r
}\r
\r
#chatgpt-helper-about-modal.open .chatgpt-helper-about-dialog {\r
    transform: translateY(0) scale(1);\r
}\r
\r
.chatgpt-helper-about-header {\r
    position: relative;\r
    overflow: hidden;\r
    display: flex;\r
    align-items: center;\r
    justify-content: flex-start;\r
    gap: 14px;\r
    padding: 20px 22px 18px;\r
    border-bottom: 1px solid var(--gh-panel-line, rgba(226, 232, 240, 0.9));\r
    background:\r
        radial-gradient(120% 160% at 88% -20%, color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 84%) 0%, transparent 56%),\r
        radial-gradient(90% 140% at 8% 130%, color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 90%) 0%, transparent 52%),\r
        var(--gh-panel-subtle, #f8fafc);\r
}\r
\r
.chatgpt-helper-about-hero-glow {\r
    position: absolute;\r
    top: -70px;\r
    right: 60px;\r
    width: 190px;\r
    height: 190px;\r
    border-radius: 50%;\r
    background: radial-gradient(circle, color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 82%) 0%, transparent 68%);\r
    filter: blur(6px);\r
    pointer-events: none;\r
}\r
\r
.chatgpt-helper-about-title-wrap {\r
    position: relative;\r
    display: flex;\r
    align-items: center;\r
    gap: 15px;\r
    min-width: 0;\r
    padding-right: 46px;\r
}\r
\r
.chatgpt-helper-about-logo {\r
    flex: 0 0 auto;\r
    border-radius: 50%;\r
    background: #ffffff;\r
    box-shadow:\r
        0 0 0 1px color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 82%),\r
        0 10px 26px color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 78%),\r
        0 2px 8px rgba(15, 23, 42, 0.10);\r
}\r
\r
.chatgpt-helper-logo-fallback-svg,\r
.chatgpt-helper-logo-svg {\r
    position: absolute;\r
    inset: 0;\r
    width: 100%;\r
    height: 100%;\r
    display: block;\r
}\r
\r
.chatgpt-helper-logo-svg {\r
    object-fit: contain;\r
    opacity: 0;\r
    transition: opacity 0.16s var(--gh-fast-ease, ease);\r
}\r
\r
.chatgpt-helper-logo-svg[data-loaded="true"] {\r
    opacity: 1;\r
}\r
\r
.chatgpt-helper-about-title-text {\r
    min-width: 0;\r
}\r
\r
.chatgpt-helper-about-name-row {\r
    display: flex;\r
    align-items: center;\r
    gap: 10px;\r
    flex-wrap: wrap;\r
}\r
\r
.chatgpt-helper-about-name {\r
    margin: 0;\r
    font-size: 22px;\r
    font-weight: 750;\r
    line-height: 1.18;\r
    color: var(--gh-text, #0f172a);\r
    letter-spacing: -0.01em;\r
}\r
\r
.chatgpt-helper-about-tagline {\r
    margin: 5px 0 0;\r
    font-size: 12.8px;\r
    line-height: 1.45;\r
    color: var(--gh-text-secondary, #475569);\r
    max-width: 540px;\r
}\r
\r
.chatgpt-helper-about-badge {\r
    padding: 3px 10px;\r
    border-radius: 999px;\r
    border: 1px solid color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 68%);\r
    background: color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 88%);\r
    font-size: 11.5px;\r
    font-weight: 700;\r
    line-height: 1.4;\r
    letter-spacing: 0.02em;\r
    font-variant-numeric: tabular-nums;\r
    color: color-mix(in srgb, var(--gh-primary, #3b82f6), var(--gh-text, #0f172a) 42%);\r
    box-shadow: inset 0 1px 0 color-mix(in srgb, #ffffff, transparent 72%);\r
}\r
\r
.chatgpt-helper-about-close {\r
    position: absolute;\r
    top: 16px;\r
    right: 16px;\r
    width: 32px;\r
    height: 32px;\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    border-radius: 9px;\r
    border: 1px solid transparent;\r
    background: color-mix(in srgb, var(--gh-panel-card, #ffffff), transparent 30%);\r
    color: var(--gh-text-secondary, #475569);\r
    cursor: pointer;\r
    transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.16s ease;\r
}\r
\r
.chatgpt-helper-about-close:hover {\r
    background: var(--gh-control-bg-hover, rgba(248,250,252,0.96));\r
    border-color: var(--gh-control-border, rgba(203, 213, 225, 0.9));\r
    color: var(--gh-text, #0f172a);\r
    transform: rotate(90deg);\r
}\r
\r
.chatgpt-helper-about-body {\r
    flex: 1;\r
    overflow: auto;\r
    padding: 0 20px;\r
    scrollbar-width: thin;\r
    scrollbar-color: color-mix(in srgb, var(--gh-text-secondary, #64748b), transparent 62%) transparent;\r
}\r
\r
.chatgpt-helper-about-body::-webkit-scrollbar {\r
    width: 8px;\r
}\r
\r
.chatgpt-helper-about-body::-webkit-scrollbar-thumb {\r
    border-radius: 999px;\r
    background: color-mix(in srgb, var(--gh-text-secondary, #64748b), transparent 62%);\r
}\r
\r
.chatgpt-helper-about-shell {\r
    width: 100%;\r
    max-width: none;\r
    margin: 0 auto;\r
    padding: 16px 0;\r
    display: grid;\r
    grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr);\r
    gap: 14px;\r
}\r
\r
.chatgpt-helper-about-main-stack,\r
.chatgpt-helper-about-side-stack {\r
    display: contents;\r
}\r
\r
.chatgpt-helper-about-section.about-motivation { grid-column: 1; grid-row: 1; }\r
.chatgpt-helper-about-section.about-features { grid-column: 1; grid-row: 2; }\r
.chatgpt-helper-about-section.about-privacy { grid-column: 2; grid-row: 1; }\r
.chatgpt-helper-about-section.about-author { grid-column: 2; grid-row: 2; }\r
\r
.chatgpt-helper-about-section {\r
    position: relative;\r
    padding: 14px 15px;\r
    border: 1px solid var(--gh-panel-line, rgba(226, 232, 240, 0.9));\r
    border-radius: 14px;\r
    background: color-mix(in srgb, var(--gh-panel-card, #ffffff), var(--gh-panel-subtle, #f8fafc) 30%);\r
    box-shadow:\r
        var(--gh-panel-card-shadow, none),\r
        inset 0 1px 0 color-mix(in srgb, #ffffff, transparent 70%);\r
}\r
\r
.chatgpt-helper-about-section.compact {\r
    padding-bottom: 14px;\r
}\r
\r
.chatgpt-helper-about-section.featured {\r
    overflow: hidden;\r
    border-color: color-mix(in srgb, var(--gh-primary, #3b82f6), var(--gh-panel-line, #e2e8f0) 62%);\r
    background:\r
        linear-gradient(150deg, color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 92%) 0%, transparent 46%),\r
        color-mix(in srgb, var(--gh-panel-card, #ffffff), var(--gh-panel-subtle, #f8fafc) 30%);\r
}\r
\r
.chatgpt-helper-about-section.featured::before {\r
    content: '';\r
    position: absolute;\r
    left: 0;\r
    top: 12px;\r
    bottom: 12px;\r
    width: 3px;\r
    border-radius: 999px;\r
    background: linear-gradient(180deg, var(--gh-primary, #3b82f6), color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 55%));\r
}\r
\r
.chatgpt-helper-about-section-head {\r
    display: flex;\r
    align-items: center;\r
    gap: 9px;\r
    margin-bottom: 9px;\r
}\r
\r
.chatgpt-helper-about-section-icon {\r
    width: 24px;\r
    height: 24px;\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    border-radius: 8px;\r
    color: var(--gh-primary, #3b82f6);\r
    background: color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 88%);\r
    border: 1px solid color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 76%);\r
    box-shadow: inset 0 1px 0 color-mix(in srgb, #ffffff, transparent 76%);\r
}\r
\r
.chatgpt-helper-about-section-title {\r
    margin: 0;\r
    font-size: 13.5px;\r
    font-weight: 700;\r
    line-height: 1.35;\r
    color: var(--gh-text, #0f172a);\r
    letter-spacing: 0;\r
}\r
\r
.chatgpt-helper-about-section-text {\r
    font-size: 12.5px;\r
    line-height: 1.6;\r
    color: var(--gh-text-secondary, #334155);\r
    white-space: pre-wrap;\r
    margin: 0;\r
}\r
\r
.chatgpt-helper-about-story {\r
    display: grid;\r
    gap: 8px;\r
}\r
\r
.chatgpt-helper-about-section-lead {\r
    margin: 0;\r
    color: var(--gh-text, #0f172a);\r
    font-size: 12.8px;\r
    line-height: 1.6;\r
    font-weight: 560;\r
}\r
\r
.chatgpt-helper-about-feature-list {\r
    list-style: none;\r
    display: grid;\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
    gap: 8px;\r
    padding: 0;\r
    margin: 0;\r
}\r
\r
.chatgpt-helper-about-feature-item {\r
    display: flex;\r
    align-items: center;\r
    gap: 10px;\r
    min-width: 0;\r
    color: var(--gh-text-secondary, #334155);\r
    font-size: 12.5px;\r
    line-height: 1.45;\r
    font-weight: 530;\r
    padding: 10px 11px;\r
    min-height: 46px;\r
    border-radius: 11px;\r
    border: 1px solid color-mix(in srgb, var(--gh-panel-line, #e2e8f0), transparent 22%);\r
    background: color-mix(in srgb, var(--gh-panel-card, #ffffff), transparent 42%);\r
    transition: border-color 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;\r
}\r
\r
.chatgpt-helper-about-feature-item:hover {\r
    border-color: color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 52%);\r
    transform: translateY(-1px);\r
    box-shadow: 0 8px 18px color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 88%);\r
}\r
\r
.chatgpt-helper-about-feature-icon {\r
    flex: 0 0 auto;\r
    width: 26px;\r
    height: 26px;\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    border-radius: 8px;\r
    color: var(--gh-primary, #3b82f6);\r
    background: color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 88%);\r
    border: 1px solid color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 80%);\r
}\r
\r
.chatgpt-helper-about-feature-label {\r
    min-width: 0;\r
}\r
\r
.chatgpt-helper-about-actions {\r
    display: grid;\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
    gap: 7px;\r
    margin-top: 10px;\r
}\r
\r
.chatgpt-helper-about-link-btn:first-child,\r
.chatgpt-helper-about-link-btn:only-child {\r
    grid-column: 1 / -1;\r
}\r
\r
.chatgpt-helper-about-link-btn {\r
    min-height: 32px;\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    gap: 6px;\r
    min-width: 0;\r
    padding: 0 10px;\r
    border-radius: 9px;\r
    border: 1px solid var(--gh-control-border, rgba(203, 213, 225, 0.9));\r
    cursor: pointer;\r
    font-size: 12px;\r
    font-weight: 650;\r
    letter-spacing: 0;\r
    transition:\r
        transform 0.16s var(--gh-fast-ease, ease),\r
        box-shadow 0.16s var(--gh-fast-ease, ease),\r
        border-color 0.16s var(--gh-fast-ease, ease),\r
        background 0.16s var(--gh-fast-ease, ease),\r
        color 0.16s var(--gh-fast-ease, ease);\r
    color: var(--gh-text, #0f172a);\r
    background: var(--gh-control-bg, rgba(255,255,255,0.86));\r
    box-shadow: none;\r
}\r
\r
.chatgpt-helper-about-link-btn svg {\r
    flex: 0 0 auto;\r
    color: color-mix(in srgb, var(--gh-primary, #3b82f6), var(--gh-text, #0f172a) 14%);\r
}\r
\r
.chatgpt-helper-about-link-btn span {\r
    min-width: 0;\r
    white-space: nowrap;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
}\r
\r
.chatgpt-helper-about-link-btn:hover {\r
    background: var(--gh-control-bg-hover, rgba(248,250,252,0.96));\r
    border-color: color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 48%);\r
    transform: translateY(-1px);\r
}\r
\r
.chatgpt-helper-about-link-btn.primary {\r
    color: #ffffff;\r
    background: linear-gradient(135deg, var(--gh-primary, #3b82f6), color-mix(in srgb, var(--gh-primary, #3b82f6), #1f2937 18%));\r
    border-color: color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 36%);\r
    box-shadow: 0 8px 18px color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 76%);\r
}\r
\r
.chatgpt-helper-about-link-btn.primary svg {\r
    color: currentColor;\r
}\r
\r
.chatgpt-helper-about-link-btn.primary:hover {\r
    background: linear-gradient(135deg, var(--gh-primary-hover, #2563eb), color-mix(in srgb, var(--gh-primary, #3b82f6), #1f2937 10%));\r
}\r
\r
.chatgpt-helper-about-link-btn.disabled,\r
.chatgpt-helper-about-link-btn:disabled {\r
    opacity: 0.46;\r
    cursor: not-allowed;\r
    box-shadow: none;\r
    transform: none;\r
}\r
\r
.chatgpt-helper-about-author-block {\r
    display: flex;\r
    flex-direction: row;\r
    align-items: center;\r
    text-align: left;\r
    gap: 14px;\r
}\r
\r
.chatgpt-helper-about-avatar {\r
    width: 46px;\r
    height: 46px;\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    border-radius: 50%;\r
    color: color-mix(in srgb, var(--gh-primary, #3b82f6), var(--gh-text, #0f172a) 24%);\r
    background:\r
        linear-gradient(140deg, color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 82%) 0%, transparent 60%),\r
        var(--gh-panel-card, #ffffff);\r
    border: 1px solid color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 68%);\r
    box-shadow:\r
        0 8px 20px color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 84%),\r
        inset 0 1px 0 color-mix(in srgb, #ffffff, transparent 72%);\r
}\r
\r
.chatgpt-helper-about-author-bio {\r
    margin-bottom: 0;\r
    line-height: 1.55;\r
}\r
\r
.chatgpt-helper-about-author-block .chatgpt-helper-about-actions {\r
    width: 100%;\r
}\r
\r
.chatgpt-helper-about-footer {\r
    display: flex;\r
    align-items: center;\r
    justify-content: flex-end;\r
    gap: 14px;\r
    padding: 12px 20px 14px;\r
    text-align: left;\r
    border-top: 1px solid var(--gh-panel-line, rgba(226, 232, 240, 0.9));\r
    background: var(--gh-panel-subtle, #f8fafc);\r
}\r
\r
.chatgpt-helper-about-footer-actions {\r
    display: flex;\r
    align-items: center;\r
    justify-content: flex-end;\r
    gap: 7px;\r
    flex: 0 0 auto;\r
}\r
\r
.chatgpt-helper-about-footer-actions .chatgpt-helper-about-link-btn {\r
    min-height: 30px;\r
    padding: 0 11px;\r
}\r
\r
.chatgpt-helper-about-link-btn:focus-visible,\r
.chatgpt-helper-about-close:focus-visible {\r
    outline: 2px solid var(--gh-focus-ring, color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 66%)) !important;\r
    outline-offset: 2px;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-about-header {\r
    background:\r
        radial-gradient(120% 160% at 88% -20%, color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 86%) 0%, transparent 56%),\r
        radial-gradient(90% 140% at 8% 130%, color-mix(in srgb, var(--gh-primary, #3b82f6), transparent 92%) 0%, transparent 52%),\r
        color-mix(in srgb, var(--gh-bg, #202123), #ffffff 3%);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-about-logo {\r
    background: color-mix(in srgb, var(--gh-bg, #202123), #ffffff 6%);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-about-section.featured::before {\r
    opacity: 0.8;\r
}\r
\r
@media (max-width: 640px) {\r
    #chatgpt-helper-about-modal {\r
        align-items: stretch;\r
        padding: 10px;\r
    }\r
\r
    .chatgpt-helper-about-dialog {\r
        width: 100%;\r
        max-height: calc(100vh - 20px);\r
    }\r
\r
    .chatgpt-helper-about-header {\r
        padding: 16px 16px 14px;\r
    }\r
\r
    .chatgpt-helper-about-body {\r
        padding: 0 14px;\r
    }\r
\r
    .chatgpt-helper-about-shell {\r
        padding: 12px 0;\r
        grid-template-columns: 1fr;\r
        gap: 12px;\r
    }\r
\r
    .chatgpt-helper-about-section.about-motivation,\r
    .chatgpt-helper-about-section.about-features,\r
    .chatgpt-helper-about-section.about-privacy,\r
    .chatgpt-helper-about-section.about-author {\r
        grid-column: auto;\r
        grid-row: auto;\r
    }\r
\r
    .chatgpt-helper-about-title-wrap {\r
        gap: 12px;\r
        padding-right: 42px;\r
    }\r
\r
    .chatgpt-helper-about-logo {\r
        width: 40px !important;\r
        height: 40px !important;\r
    }\r
\r
    .chatgpt-helper-about-name {\r
        font-size: 20px;\r
    }\r
\r
    .chatgpt-helper-about-feature-list {\r
        grid-template-columns: 1fr;\r
    }\r
\r
    .chatgpt-helper-about-actions {\r
        grid-template-columns: 1fr;\r
    }\r
\r
    .chatgpt-helper-about-link-btn {\r
        width: 100%;\r
    }\r
\r
    .chatgpt-helper-about-footer-actions {\r
        width: 100%;\r
        display: grid;\r
        grid-template-columns: repeat(2, minmax(0, 1fr));\r
        gap: 7px;\r
    }\r
\r
    .chatgpt-helper-about-footer-actions .chatgpt-helper-about-link-btn:first-child {\r
        grid-column: auto;\r
    }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
    #chatgpt-helper-about-modal,\r
    .chatgpt-helper-about-dialog,\r
    .chatgpt-helper-about-link-btn {\r
        transition-duration: 0.01ms !important;\r
        animation-duration: 0.01ms !important;\r
    }\r
\r
    .chatgpt-helper-about-dialog,\r
    #chatgpt-helper-about-modal.open .chatgpt-helper-about-dialog {\r
        transform: none !important;\r
    }\r
}\r
\r
.chatgpt-helper-setting-controls {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    flex-shrink: 0;\r
}\r
\r
.collapse-arrow {\r
    font-size: 12px;\r
    color: var(--gh-text-secondary, #9ca3af);\r
    transition: transform 0.2s;\r
    display: inline-block;\r
}\r
\r
.chatgpt-helper-theme-launch-btn {\r
    padding: 9px 15px;\r
    border-radius: 12px;\r
    border: 1px solid color-mix(in srgb, var(--gh-border, #cbd5e1), transparent 18%);\r
    background: color-mix(in srgb, var(--gh-bg, #ffffff), transparent 6%);\r
    color: var(--gh-text, #111827);\r
    cursor: pointer;\r
    font-size: 13px;\r
    font-weight: 600;\r
    letter-spacing: 0.01em;\r
    transition: all 0.2s ease;\r
}\r
\r
.chatgpt-helper-theme-launch-btn:hover {\r
    background: color-mix(in srgb, var(--gh-hover, #f3f4f6), transparent 8%);\r
    border-color: var(--gh-primary, #10a37f);\r
    transform: translateY(-1px);\r
}\r
\r
#chatgpt-helper-theme-modal {\r
    position: fixed;\r
    inset: 0;\r
    z-index: 10050;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    background: color-mix(in srgb, #020617, transparent 22%);\r
    backdrop-filter: blur(8px);\r
    opacity: 0;\r
    pointer-events: none;\r
    transition: opacity 0.24s ease;\r
    padding: 14px;\r
}\r
\r
#chatgpt-helper-theme-modal.open {\r
    opacity: 1;\r
    pointer-events: auto;\r
}\r
\r
.chatgpt-helper-theme-modal-dialog {\r
    width: min(1180px, 96vw);\r
    height: min(880px, 93vh);\r
    background: var(--gh-panel-surface, var(--gh-bg, #ffffff));\r
    color: var(--gh-text, #111827);\r
    border: 1px solid color-mix(in srgb, var(--gh-border, #d1d5db), transparent 10%);\r
    border-radius: 20px;\r
    box-shadow:\r
        0 26px 72px color-mix(in srgb, #020617, transparent 52%),\r
        inset 0 1px 0 rgba(255, 255, 255, 0.4);\r
    display: flex;\r
    flex-direction: column;\r
    overflow: hidden;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-theme-modal-dialog {\r
    background: var(--gh-panel-surface, var(--gh-bg, #0b111a));\r
    border-color: color-mix(in srgb, #334155, transparent 12%);\r
}\r
\r
.chatgpt-helper-theme-modal-header {\r
    height: 64px;\r
    padding: 0 22px;\r
    border-bottom: 1px solid color-mix(in srgb, var(--gh-border), transparent 12%);\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    font-size: 24px;\r
    font-weight: 700;\r
    letter-spacing: 0.01em;\r
}\r
\r
.chatgpt-helper-theme-modal-close {\r
    width: 36px;\r
    height: 36px;\r
    border-radius: 10px;\r
    border: 1px solid color-mix(in srgb, var(--gh-border, #cbd5e1), transparent 8%);\r
    background: color-mix(in srgb, var(--gh-hover, #f3f4f6), transparent 20%);\r
    color: inherit;\r
    cursor: pointer;\r
    font-size: 20px;\r
    transition: all 0.2s ease;\r
}\r
\r
.chatgpt-helper-theme-modal-close:hover {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 90%);\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 20%);\r
}\r
\r
.chatgpt-helper-theme-modal-body {\r
    flex: 1;\r
    min-height: 0;\r
    display: grid;\r
    grid-template-columns: minmax(0, 1fr) 370px;\r
    gap: 0;\r
    overflow: hidden;\r
}\r
\r
.chatgpt-helper-theme-main {\r
    overflow: auto;\r
    padding: 22px 24px 28px;\r
}\r
\r
.chatgpt-helper-theme-side {\r
    border-left: 1px solid color-mix(in srgb, var(--gh-border), transparent 12%);\r
    padding: 22px 20px;\r
    overflow: auto;\r
    background: color-mix(in srgb, var(--gh-bg-secondary, #f8fafc), transparent 4%);\r
}\r
\r
.chatgpt-helper-theme-block {\r
    margin-bottom: 26px;\r
}\r
\r
.chatgpt-helper-theme-block-title {\r
    font-size: 15px;\r
    font-weight: 700;\r
    margin-bottom: 12px;\r
}\r
\r
.chatgpt-helper-theme-segment {\r
    display: inline-flex;\r
    border: 1px solid color-mix(in srgb, var(--gh-border, #d1d5db), transparent 10%);\r
    border-radius: 12px;\r
    overflow: hidden;\r
    background: color-mix(in srgb, var(--gh-bg-secondary, #f9fafb), transparent 8%);\r
}\r
\r
.chatgpt-helper-theme-segment button {\r
    border: none;\r
    border-right: 1px solid color-mix(in srgb, var(--gh-border, #d1d5db), transparent 14%);\r
    background: transparent;\r
    color: var(--gh-text, #1f2937);\r
    padding: 9px 14px;\r
    cursor: pointer;\r
    font-size: 13px;\r
    font-weight: 700;\r
    transition: all 0.2s ease;\r
}\r
\r
.chatgpt-helper-theme-segment button:last-child {\r
    border-right: none;\r
}\r
\r
.chatgpt-helper-theme-segment button:hover {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 92%);\r
}\r
\r
.chatgpt-helper-theme-segment button.active {\r
    background: color-mix(in srgb, var(--gh-primary), #0b1220 10%);\r
    color: #fff;\r
}\r
\r
.chatgpt-helper-theme-preset-grid {\r
    display: flex;\r
    flex-wrap: wrap;\r
    gap: 10px;\r
    width: 100%;\r
    padding: 14px;\r
    border-radius: 14px;\r
    border: 1px solid color-mix(in srgb, var(--gh-border, #d1d5db), transparent 10%);\r
    background: color-mix(in srgb, var(--gh-bg-secondary, #f9fafb), transparent 4%);\r
}\r
\r
.chatgpt-helper-theme-preset {\r
    width: 46px;\r
    height: 46px;\r
    border-radius: 12px;\r
    border: 1px solid transparent;\r
    cursor: pointer;\r
    position: relative;\r
    transition: transform 0.16s ease, box-shadow 0.2s ease;\r
}\r
\r
.chatgpt-helper-theme-preset.active {\r
    border-color: #ffffff;\r
    box-shadow: 0 0 0 2px color-mix(in srgb, currentColor, white 10%), 0 8px 20px rgba(0, 0, 0, 0.2);\r
}\r
\r
.chatgpt-helper-theme-preset:hover {\r
    transform: scale(1.06);\r
}\r
\r
.chatgpt-helper-theme-preset.is-original {\r
    width: auto;\r
    min-width: 92px;\r
    padding: 0 14px;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    color: #f8fafc !important;\r
    font-size: 12px;\r
    font-weight: 700;\r
    letter-spacing: 0.02em;\r
    background: linear-gradient(135deg, #334155 0%, #64748b 100%);\r
}\r
\r
.chatgpt-helper-theme-preset.is-original:hover {\r
    transform: translateY(-1px);\r
}\r
\r
.chatgpt-helper-theme-upload {\r
    border: 2px dashed color-mix(in srgb, var(--gh-border, #cbd5e1), transparent 10%);\r
    border-radius: 14px;\r
    min-height: 220px;\r
    padding: 18px;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    text-align: center;\r
    position: relative;\r
    overflow: hidden;\r
    background: color-mix(in srgb, var(--gh-bg-secondary, #f9fafb), transparent 5%);\r
    transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;\r
}\r
\r
.chatgpt-helper-theme-upload.dragging {\r
    border-color: var(--gh-primary);\r
    background: color-mix(in srgb, var(--gh-primary), transparent 90%);\r
    transform: translateY(-1px);\r
}\r
\r
.chatgpt-helper-theme-upload-bg {\r
    position: absolute;\r
    inset: 0;\r
    background-size: cover;\r
    background-position: center;\r
    opacity: 0.88;\r
    filter: brightness(0.72);\r
}\r
\r
.chatgpt-helper-theme-upload.has-image::after {\r
    content: '';\r
    position: absolute;\r
    inset: 0;\r
    background: linear-gradient(180deg, rgba(2, 6, 23, 0.28) 0%, rgba(2, 6, 23, 0.52) 100%);\r
    z-index: 1;\r
    pointer-events: none;\r
}\r
\r
.chatgpt-helper-theme-upload-content {\r
    position: relative;\r
    z-index: 2;\r
    display: flex;\r
    flex-direction: column;\r
    gap: 8px;\r
    align-items: center;\r
}\r
\r
.chatgpt-helper-theme-upload.has-image .chatgpt-helper-theme-upload-content {\r
    color: #f8fafc;\r
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);\r
}\r
\r
.chatgpt-helper-theme-row {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    gap: 12px;\r
    margin-bottom: 12px;\r
    padding: 10px 12px;\r
    border-radius: 12px;\r
    background: color-mix(in srgb, var(--gh-bg-secondary, #f8fafc), transparent 12%);\r
    border: 1px solid color-mix(in srgb, var(--gh-border), transparent 18%);\r
}\r
\r
.chatgpt-helper-theme-row input[type="range"] {\r
    width: 220px;\r
    accent-color: var(--gh-primary);\r
}\r
\r
.chatgpt-helper-theme-row input[type="checkbox"] {\r
    appearance: none;\r
    width: 42px;\r
    height: 24px;\r
    border-radius: 999px;\r
    border: 1px solid color-mix(in srgb, var(--gh-border, #cbd5e1), transparent 8%);\r
    background: color-mix(in srgb, var(--gh-border, #cbd5e1), transparent 24%);\r
    cursor: pointer;\r
    position: relative;\r
    transition: all 0.2s ease;\r
}\r
\r
.chatgpt-helper-theme-row input[type="checkbox"]::after {\r
    content: '';\r
    position: absolute;\r
    top: 2px;\r
    left: 2px;\r
    width: 18px;\r
    height: 18px;\r
    border-radius: 999px;\r
    background: #ffffff;\r
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.24);\r
    transition: transform 0.2s ease;\r
}\r
\r
.chatgpt-helper-theme-row input[type="checkbox"]:checked {\r
    background: var(--gh-primary);\r
    border-color: var(--gh-primary);\r
}\r
\r
.chatgpt-helper-theme-row input[type="checkbox"]:checked::after {\r
    transform: translateX(18px);\r
}\r
\r
/* \u65E0\u58C1\u7EB8\u65F6\uFF0C\u73BB\u7483/\u6A21\u7CCA/\u4FA7\u680F\u589E\u5F3A\u7B49\u4F9D\u8D56\u58C1\u7EB8\u7684\u63A7\u4EF6\u7F6E\u7070\u63D0\u793A */\r
.chatgpt-helper-theme-block.no-wallpaper .chatgpt-helper-theme-row.wallpaper-dependent {\r
    opacity: 0.5;\r
}\r
\r
.chatgpt-helper-theme-preview {\r
    border: 1px solid color-mix(in srgb, var(--gh-border, #d1d5db), transparent 8%);\r
    border-radius: 18px;\r
    min-height: 350px;\r
    overflow: hidden;\r
    background:\r
        linear-gradient(180deg, color-mix(in srgb, var(--gh-bg, #ffffff), #f8fbff 26%) 0%, var(--gh-bg, #ffffff) 50%),\r
        var(--gh-bg, #ffffff);\r
    position: relative;\r
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 10px 30px rgba(2, 6, 23, 0.28);\r
}\r
\r
.chatgpt-helper-theme-preview-bg {\r
    position: absolute;\r
    inset: calc(var(--gh-preview-blur, 0px) * -2);\r
    background-size: cover;\r
    background-position: center;\r
    filter: blur(var(--gh-preview-blur, 5px));\r
    transform: none;\r
    opacity: 0;\r
    transition: opacity 0.2s ease;\r
}\r
\r
.chatgpt-helper-theme-preview.has-bg .chatgpt-helper-theme-preview-bg {\r
    opacity: 1;\r
}\r
\r
.chatgpt-helper-theme-preview-inner {\r
    position: relative;\r
    z-index: 1;\r
    height: 100%;\r
    display: grid;\r
    grid-template-columns: 84px 1fr;\r
    min-height: 350px;\r
}\r
\r
.chatgpt-helper-theme-preview-nav {\r
    padding: 12px 8px;\r
    background: color-mix(in srgb, var(--gh-bg-secondary, #f8fafc), transparent 12%);\r
    border-right: 1px solid color-mix(in srgb, var(--gh-border, #d1d5db), transparent 12%);\r
}\r
\r
.chatgpt-helper-theme-preview-chat {\r
    padding: 14px;\r
    display: flex;\r
    flex-direction: column;\r
    gap: 12px;\r
}\r
\r
.chatgpt-helper-theme-preview-msg {\r
    border-radius: 12px;\r
    padding: 10px 12px;\r
    font-size: 13px;\r
    line-height: 1.35;\r
    max-width: 90%;\r
    border: 1px solid color-mix(in srgb, var(--gh-border, #cbd5e1), transparent 28%);\r
}\r
\r
.chatgpt-helper-theme-preview-msg.user {\r
    margin-left: auto;\r
    background: color-mix(in srgb, var(--gh-bg-secondary, #f1f5f9), transparent 18%);\r
}\r
\r
.chatgpt-helper-theme-preview-msg.assistant {\r
    background: color-mix(in srgb, var(--gh-theme-light, #ecf3ff), transparent 8%);\r
}\r
\r
.chatgpt-helper-theme-preview-input {\r
    margin-top: auto;\r
    border-radius: 999px;\r
    height: 34px;\r
    background: color-mix(in srgb, var(--gh-bg-secondary, #f1f5f9), transparent 0%);\r
    border: 1px solid color-mix(in srgb, var(--gh-border, #d1d5db), transparent 12%);\r
}\r
\r
@media (max-width: 980px) {\r
    .chatgpt-helper-theme-modal-body {\r
        grid-template-columns: 1fr;\r
    }\r
    .chatgpt-helper-theme-side {\r
        border-left: none;\r
        border-top: 1px solid color-mix(in srgb, var(--gh-border), transparent 12%);\r
    }\r
}\r
\r
/* Quiet efficiency sidebar refresh */\r
:root {\r
    --gh-bg: #f9f9f9;\r
    --gh-bg-secondary: #f3f3f3;\r
    --gh-text: #0d0d0d;\r
    --gh-text-secondary: rgba(13, 13, 13, 0.64);\r
    --gh-border: rgba(0, 0, 0, 0.10);\r
    --gh-hover: #ececec;\r
    --gh-shadow: 0 0 0 0 rgba(0, 0, 0, 0);\r
    --gh-input-bg: #ffffff;\r
    --gh-input-border: rgba(0, 0, 0, 0.10);\r
    --gh-active-bg: #ececec;\r
    --gh-panel-surface: linear-gradient(180deg, #f9f9f9 0%, #f9f9f9 100%);\r
    --gh-panel-subtle: #f3f3f3;\r
    --gh-panel-card: #ffffff;\r
    --gh-panel-card-hover: #ececec;\r
    --gh-panel-line: rgba(0, 0, 0, 0.10);\r
    --gh-panel-muted-line: rgba(0, 0, 0, 0.06);\r
    --gh-panel-elevated-shadow: 0 0 0 0 rgba(0, 0, 0, 0);\r
    --gh-panel-card-shadow: 0 1px 0 rgba(0, 0, 0, 0.025);\r
    --gh-header-quiet-bg: var(--gh-panel-surface);\r
    --gh-focus-ring: color-mix(in srgb, var(--gh-primary, #4285f4), transparent 72%);\r
    --gh-control-bg: #ffffff;\r
    --gh-control-bg-hover: #ececec;\r
    --gh-control-border: rgba(0, 0, 0, 0.10);\r
    --gh-control-radius: 8px;\r
    --gh-card-radius: 8px;\r
}\r
\r
:root:not([data-gh-theme-active="true"]) body[data-gh-mode="dark"] {\r
    --gh-bg: #202123;\r
    --gh-bg-secondary: #171717;\r
    --gh-text: #ececf1;\r
    --gh-text-secondary: rgba(236, 236, 241, 0.72);\r
    --gh-border: rgba(255, 255, 255, 0.12);\r
    --gh-hover: #2a2b2d;\r
    --gh-shadow: 0 0 0 0 rgba(0, 0, 0, 0);\r
    --gh-input-bg: #2a2b2d;\r
    --gh-input-border: rgba(255, 255, 255, 0.12);\r
    --gh-active-bg: #343541;\r
    --gh-panel-surface: linear-gradient(180deg, #202123 0%, #171717 100%);\r
    --gh-panel-subtle: color-mix(in srgb, #202123, #ffffff 2%);\r
    --gh-panel-card: color-mix(in srgb, #202123, #ffffff 5%);\r
    --gh-panel-card-hover: color-mix(in srgb, #202123, #ffffff 9%);\r
    --gh-panel-line: rgba(255, 255, 255, 0.12);\r
    --gh-panel-muted-line: rgba(255, 255, 255, 0.07);\r
    --gh-panel-elevated-shadow: 0 0 0 0 rgba(0, 0, 0, 0);\r
    --gh-panel-card-shadow: 0 1px 0 rgba(255, 255, 255, 0.035);\r
    --gh-header-quiet-bg: var(--gh-panel-surface);\r
    --gh-focus-ring: color-mix(in srgb, var(--gh-primary, #60a5fa), transparent 60%);\r
    --gh-control-bg: color-mix(in srgb, #202123, #ffffff 5%);\r
    --gh-control-bg-hover: color-mix(in srgb, #202123, #ffffff 9%);\r
    --gh-control-border: rgba(255, 255, 255, 0.12);\r
}\r
\r
#chatgpt-helper-right,\r
body[data-gh-mode="light"] #chatgpt-helper-right,\r
body[data-gh-mode="dark"] #chatgpt-helper-right {\r
    background: var(--gh-panel-surface) !important;\r
    border-left: 1px solid var(--gh-panel-line) !important;\r
    box-shadow: var(--gh-shadow) !important;\r
    color: var(--gh-text) !important;\r
}\r
\r
#chatgpt-helper-resize-handle::after {\r
    width: 1px;\r
    background: var(--gh-panel-line) !important;\r
}\r
\r
#chatgpt-helper-resize-handle:hover::after {\r
    width: 2px;\r
    background: color-mix(in srgb, var(--gh-primary), transparent 18%) !important;\r
}\r
\r
#chatgpt-helper-header,\r
body[data-gh-mode="light"] #chatgpt-helper-header,\r
body[data-gh-mode="dark"] #chatgpt-helper-header {\r
    background: var(--gh-header-quiet-bg) !important;\r
    color: var(--gh-text) !important;\r
    border-bottom: 1px solid var(--gh-panel-line);\r
    box-shadow: none !important;\r
}\r
\r
#chatgpt-helper-title {\r
    gap: 8px;\r
    font-size: 14px;\r
    font-weight: 650;\r
    letter-spacing: 0;\r
}\r
\r
#chatgpt-helper-title span:last-child {\r
    color: var(--gh-text);\r
}\r
\r
#chatgpt-helper-controls {\r
    gap: var(--gh-header-controls-gap, 5px);\r
}\r
\r
.chatgpt-helper-header-btn {\r
    background: var(--gh-control-bg);\r
    border: 1px solid var(--gh-control-border);\r
    color: var(--gh-text-secondary);\r
    border-radius: var(--gh-control-radius);\r
    box-shadow: none;\r
    transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;\r
    backdrop-filter: none;\r
    -webkit-backdrop-filter: none;\r
}\r
\r
.chatgpt-helper-header-btn:hover {\r
    background: var(--gh-control-bg-hover);\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 42%);\r
    color: var(--gh-text);\r
    transform: translateY(-1px);\r
    box-shadow: var(--gh-panel-card-shadow);\r
}\r
\r
.chatgpt-helper-header-btn:active {\r
    transform: translateY(0);\r
    box-shadow: none;\r
}\r
\r
#chatgpt-helper-tabs,\r
body[data-gh-mode="light"] #chatgpt-helper-tabs,\r
body[data-gh-mode="dark"] #chatgpt-helper-tabs {\r
    gap: 4px;\r
    padding: 8px 10px 7px;\r
    background: color-mix(in srgb, var(--gh-bg), var(--gh-bg-secondary) 36%) !important;\r
    border-bottom: 1px solid var(--gh-panel-line);\r
    box-shadow: inset 0 -1px 0 color-mix(in srgb, var(--gh-panel-line), transparent 36%);\r
    --tab-padding-h: 8px;\r
    --tab-padding-v: 7px;\r
    --tab-gap: 5px;\r
    --tab-margin: 0px;\r
}\r
\r
.chatgpt-helper-tab {\r
    min-height: 34px;\r
    border: 1px solid transparent;\r
    border-bottom: 1px solid transparent;\r
    border-radius: var(--gh-control-radius);\r
    color: var(--gh-text-secondary);\r
    font-size: 12.5px;\r
    font-weight: 520;\r
    line-height: 1.2;\r
    letter-spacing: 0;\r
    transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease, transform 0.16s ease;\r
}\r
\r
.chatgpt-helper-tab:hover,\r
body[data-gh-mode="dark"] .chatgpt-helper-tab:hover {\r
    background: var(--gh-control-bg-hover);\r
    border-color: var(--gh-control-border);\r
    color: var(--gh-text);\r
}\r
\r
.chatgpt-helper-tab.active,\r
body[data-gh-mode="dark"] .chatgpt-helper-tab.active {\r
    background: var(--gh-panel-card);\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 58%);\r
    color: var(--gh-text);\r
    font-weight: 650;\r
    box-shadow:\r
        inset 0 -2px 0 color-mix(in srgb, var(--gh-primary), transparent 10%),\r
        var(--gh-panel-card-shadow);\r
}\r
\r
/* \u6781\u7A84\u9762\u677F\uFF1A\u5E95\u90E8\u5BFC\u822A\u53EA\u663E\u793A\u56FE\u6807 */\r
.scroll-nav-container.icons-only .chatgpt-helper-nav-label {\r
    display: none;\r
}\r
\r
.scroll-nav-container.icons-only .scroll-nav-btn {\r
    gap: 0;\r
    padding: 8px 0;\r
    flex: 0 0 auto;\r
    min-width: 40px;\r
}\r
\r
#chatgpt-helper-content,\r
body[data-gh-mode="light"] #chatgpt-helper-content,\r
body[data-gh-mode="dark"] #chatgpt-helper-content {\r
    background: var(--gh-panel-surface) !important;\r
}\r
\r
.chatgpt-helper-search-bar,\r
body[data-gh-mode="light"] .chatgpt-helper-search-bar,\r
body[data-gh-mode="dark"] .chatgpt-helper-search-bar,\r
.chatgpt-helper-categories,\r
body[data-gh-mode="light"] .chatgpt-helper-categories,\r
body[data-gh-mode="dark"] .chatgpt-helper-categories,\r
.outline-fixed-toolbar,\r
.chatgpt-helper-conversations-search,\r
.chatgpt-helper-conversations-toolbar,\r
.chatgpt-helper-batch-toolbar {\r
    background: var(--gh-panel-subtle) !important;\r
    border-color: var(--gh-panel-line) !important;\r
}\r
\r
.chatgpt-helper-search-bar {\r
    padding: 8px 12px;\r
}\r
\r
.chatgpt-helper-search-input,\r
.outline-search-input,\r
.chatgpt-helper-conversations-search-input {\r
    min-height: 32px;\r
    border-radius: var(--gh-control-radius);\r
    background: var(--gh-input-bg);\r
    border-color: var(--gh-input-border);\r
    color: var(--gh-text);\r
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.36);\r
    transition: border-color 0.16s ease, box-shadow 0.16s ease, background 0.16s ease;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-search-input,\r
body[data-gh-mode="dark"] .outline-search-input,\r
body[data-gh-mode="dark"] .chatgpt-helper-conversations-search-input {\r
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);\r
}\r
\r
.chatgpt-helper-search-input:focus,\r
.outline-search-input:focus,\r
.chatgpt-helper-conversations-search-input:focus {\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 20%);\r
    box-shadow: 0 0 0 3px var(--gh-focus-ring), inset 0 1px 0 rgba(255, 255, 255, 0.32);\r
}\r
\r
.chatgpt-helper-categories {\r
    gap: 6px;\r
    padding: 10px 12px 12px;\r
}\r
\r
.chatgpt-helper-category-tag {\r
    display: inline-flex;\r
    align-items: center;\r
    min-height: 28px;\r
    padding: 0 11px;\r
    border-radius: 999px;\r
    background: var(--gh-control-bg);\r
    border-color: var(--gh-control-border);\r
    color: var(--gh-text-secondary);\r
    font-weight: 550;\r
    line-height: 1;\r
    transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.16s ease;\r
}\r
\r
.chatgpt-helper-category-tag:hover,\r
body[data-gh-mode="dark"] .chatgpt-helper-category-tag:hover {\r
    background: var(--gh-control-bg-hover);\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 54%);\r
    color: var(--gh-text);\r
    transform: translateY(-1px);\r
}\r
\r
.chatgpt-helper-category-tag.active,\r
body[data-gh-mode="dark"] .chatgpt-helper-category-tag.active {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 18%);\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 22%);\r
    color: #ffffff;\r
    box-shadow: 0 5px 14px color-mix(in srgb, var(--gh-primary), transparent 78%);\r
}\r
\r
.chatgpt-helper-prompt-list,\r
.chatgpt-helper-conversations-root,\r
.outline-list-wrapper {\r
    padding: 12px 10px 16px;\r
}\r
\r
.chatgpt-helper-add-btn {\r
    width: calc(100% - 0px);\r
    min-height: 42px;\r
    margin: 0 0 10px;\r
    border-radius: var(--gh-card-radius);\r
    background: color-mix(in srgb, var(--gh-primary), #ffffff 8%);\r
    box-shadow: 0 8px 20px color-mix(in srgb, var(--gh-primary), transparent 80%);\r
    transition: background 0.16s ease, box-shadow 0.16s ease, transform 0.16s ease;\r
}\r
\r
.chatgpt-helper-add-btn:hover {\r
    background: color-mix(in srgb, var(--gh-primary-hover), #ffffff 7%);\r
    transform: translateY(-1px);\r
    box-shadow: 0 10px 22px color-mix(in srgb, var(--gh-primary), transparent 74%);\r
}\r
\r
.chatgpt-helper-prompt-item,\r
.chatgpt-helper-conversation-item,\r
.chatgpt-helper-folder-item,\r
.chatgpt-helper-setting-section,\r
.chatgpt-helper-setting-item,\r
.chatgpt-helper-about-btn,\r
.chatgpt-helper-export-grid .menu-item {\r
    background: var(--gh-panel-card) !important;\r
    border-color: var(--gh-panel-line) !important;\r
    border-radius: var(--gh-card-radius);\r
    box-shadow: var(--gh-panel-card-shadow);\r
}\r
\r
.chatgpt-helper-prompt-item {\r
    padding: 12px 12px 12px 10px;\r
    margin-bottom: 8px;\r
    transition: background 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.16s ease;\r
}\r
\r
.chatgpt-helper-prompt-item:hover,\r
.chatgpt-helper-conversation-item:hover,\r
.chatgpt-helper-folder-item:hover,\r
.chatgpt-helper-setting-item:hover,\r
.chatgpt-helper-about-btn:hover,\r
.chatgpt-helper-export-grid .menu-item:hover {\r
    background: var(--gh-panel-card-hover) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 48%) !important;\r
    box-shadow: var(--gh-panel-elevated-shadow);\r
    transform: translateY(-1px);\r
}\r
\r
.chatgpt-helper-prompt-item.selected,\r
body[data-gh-mode="dark"] .chatgpt-helper-prompt-item.selected {\r
    background: color-mix(in srgb, var(--gh-primary), var(--gh-panel-card) 86%) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 34%) !important;\r
    box-shadow:\r
        0 0 0 2px color-mix(in srgb, var(--gh-primary), transparent 78%),\r
        var(--gh-panel-card-shadow);\r
}\r
\r
.chatgpt-helper-prompt-title {\r
    margin-bottom: 5px;\r
    font-size: 13.5px;\r
    font-weight: 650;\r
    line-height: 1.35;\r
    color: var(--gh-text);\r
}\r
\r
.chatgpt-helper-prompt-content {\r
    font-size: 12px;\r
    line-height: 1.45;\r
    color: var(--gh-text-secondary);\r
}\r
\r
.chatgpt-helper-prompt-actions {\r
    gap: 5px;\r
}\r
\r
.chatgpt-helper-prompt-actions button,\r
.outline-toolbar-btn,\r
.chatgpt-helper-conversations-toolbar-btn,\r
.chatgpt-helper-batch-toolbar-btn,\r
.scroll-nav-btn {\r
    background: var(--gh-control-bg);\r
    border: 1px solid var(--gh-control-border);\r
    color: var(--gh-text-secondary);\r
    border-radius: var(--gh-control-radius);\r
    box-shadow: none;\r
    transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;\r
}\r
\r
.chatgpt-helper-prompt-actions button {\r
    width: 25px;\r
    height: 25px;\r
    padding: 0;\r
}\r
\r
.chatgpt-helper-prompt-actions button:hover,\r
.outline-toolbar-btn:hover,\r
.chatgpt-helper-conversations-toolbar-btn:hover,\r
.chatgpt-helper-batch-toolbar-btn:hover,\r
.scroll-nav-btn:hover {\r
    background: var(--gh-control-bg-hover);\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 42%);\r
    color: var(--gh-text);\r
    box-shadow: var(--gh-panel-card-shadow);\r
    transform: translateY(-1px);\r
}\r
\r
.chatgpt-helper-prompt-actions .delete-btn:hover {\r
    color: var(--gh-danger);\r
    border-color: color-mix(in srgb, var(--gh-danger), transparent 22%);\r
    background: color-mix(in srgb, var(--gh-danger), transparent 90%);\r
}\r
\r
.outline-fixed-toolbar {\r
    gap: 10px;\r
    padding: 12px;\r
}\r
\r
.outline-toolbar-row {\r
    gap: 6px;\r
}\r
\r
.outline-toolbar-btn {\r
    width: 32px;\r
    height: 32px;\r
}\r
\r
.outline-toolbar-btn.active {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 16%);\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 16%);\r
    color: #ffffff;\r
    box-shadow: 0 6px 16px color-mix(in srgb, var(--gh-primary), transparent 78%);\r
}\r
\r
.outline-list {\r
    gap: 3px;\r
}\r
\r
.outline-item {\r
    min-height: 32px;\r
    padding-top: 6px;\r
    padding-bottom: 6px;\r
    border-radius: var(--gh-card-radius);\r
    border-color: transparent;\r
    line-height: 1.35;\r
}\r
\r
.outline-item:hover {\r
    background: var(--gh-panel-card-hover);\r
    border-color: var(--gh-panel-muted-line);\r
}\r
\r
.outline-item.sync-highlight,\r
.outline-item.highlight,\r
.outline-item.matched {\r
    background: color-mix(in srgb, var(--gh-primary), var(--gh-panel-card) 86%) !important;\r
    border: 1px solid color-mix(in srgb, var(--gh-primary), transparent 35%) !important;\r
    border-right: 1px solid color-mix(in srgb, var(--gh-primary), transparent 35%) !important;\r
    border-radius: var(--gh-card-radius) !important;\r
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--gh-primary), transparent 82%);\r
}\r
\r
.outline-item.user-query-node,\r
body[data-gh-mode="dark"] .outline-item.user-query-node {\r
    background: color-mix(in srgb, var(--gh-primary), var(--gh-panel-card) 92%);\r
    border: 1px solid color-mix(in srgb, var(--gh-primary), transparent 58%);\r
    border-left: 1px solid color-mix(in srgb, var(--gh-primary), transparent 58%);\r
    box-shadow: var(--gh-panel-card-shadow);\r
}\r
\r
.outline-item.user-query-node:hover,\r
body[data-gh-mode="dark"] .outline-item.user-query-node:hover {\r
    background: color-mix(in srgb, var(--gh-primary), var(--gh-panel-card-hover) 86%);\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 42%);\r
}\r
\r
.user-query-badge,\r
.heading-level-badge {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 84%);\r
    color: color-mix(in srgb, var(--gh-primary), var(--gh-text) 18%);\r
    border: 1px solid color-mix(in srgb, var(--gh-primary), transparent 72%);\r
    border-radius: 999px;\r
}\r
\r
body[data-gh-mode="dark"] .user-query-badge,\r
body[data-gh-mode="dark"] .heading-level-badge {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 78%);\r
    color: color-mix(in srgb, var(--gh-primary), #ffffff 24%);\r
}\r
\r
.outline-item:hover .heading-level-badge {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 78%);\r
    transform: none;\r
}\r
\r
.outline-item-toggle {\r
    color: var(--gh-text-secondary);\r
}\r
\r
.outline-item-toggle:hover {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 88%);\r
    color: var(--gh-primary);\r
}\r
\r
.scroll-nav-container,\r
body[data-gh-mode="dark"] .scroll-nav-container {\r
    gap: 8px;\r
    padding: 10px 12px;\r
    background: var(--gh-panel-subtle) !important;\r
    border-top: 1px solid var(--gh-panel-line);\r
}\r
\r
.scroll-nav-btn {\r
    min-height: 38px;\r
    padding: 8px 10px;\r
    font-weight: 600;\r
}\r
\r
.chatgpt-helper-quick-buttons:not(.minimized) {\r
    gap: 8px;\r
    padding: 7px;\r
    background: color-mix(in srgb, var(--gh-bg), transparent 10%);\r
    border: 1px solid var(--gh-panel-line);\r
    border-radius: 18px;\r
    box-shadow: 0 12px 30px rgba(31, 36, 32, 0.12), 0 2px 8px rgba(31, 36, 32, 0.08);\r
    backdrop-filter: blur(18px) saturate(1.04);\r
    -webkit-backdrop-filter: blur(18px) saturate(1.04);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-quick-buttons:not(.minimized) {\r
    background: color-mix(in srgb, var(--gh-bg), transparent 8%);\r
    border-color: var(--gh-panel-line);\r
    box-shadow: 0 14px 32px rgba(0, 0, 0, 0.36), 0 2px 8px rgba(0, 0, 0, 0.26);\r
}\r
\r
.chatgpt-helper-quick-btn,\r
body[data-gh-mode="dark"] .chatgpt-helper-quick-btn {\r
    border-radius: 12px;\r
    border-color: var(--gh-control-border);\r
    background: var(--gh-control-bg) !important;\r
    color: var(--gh-text) !important;\r
    box-shadow: none;\r
    transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease, opacity 0.16s ease;\r
}\r
\r
.chatgpt-helper-quick-btn:hover,\r
body[data-gh-mode="dark"] .chatgpt-helper-quick-btn:hover {\r
    background: var(--gh-control-bg-hover) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 40%);\r
    transform: translateY(-1px);\r
    box-shadow: var(--gh-panel-elevated-shadow);\r
}\r
\r
.chatgpt-helper-quick-btn:active {\r
    transform: translateY(0) scale(0.97);\r
    box-shadow: none;\r
}\r
\r
.chatgpt-helper-quick-btn.disabled,\r
.chatgpt-helper-quick-btn[disabled] {\r
    opacity: 0.38 !important;\r
    cursor: default !important;\r
    box-shadow: none !important;\r
}\r
\r
.chatgpt-helper-quick-btn.disabled:hover,\r
.chatgpt-helper-quick-btn[disabled]:hover {\r
    transform: none;\r
    border-color: var(--gh-control-border);\r
    background: var(--gh-control-bg) !important;\r
}\r
\r
.chatgpt-helper-btn-divider {\r
    height: 1px;\r
    margin: 2px 6px;\r
    background: var(--gh-panel-muted-line);\r
}\r
\r
#chatgpt-helper-right button:focus-visible,\r
#chatgpt-helper-right input:focus-visible,\r
#chatgpt-helper-right textarea:focus-visible,\r
#chatgpt-helper-right select:focus-visible,\r
.chatgpt-helper-quick-btn:focus-visible,\r
.chatgpt-helper-prompt-dialog-btn:focus-visible {\r
    outline: 2px solid var(--gh-focus-ring) !important;\r
    outline-offset: 2px;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
    #chatgpt-helper-right,\r
    #chatgpt-helper-right *,\r
    .chatgpt-helper-quick-buttons,\r
    .chatgpt-helper-quick-buttons * {\r
        transition-duration: 0.01ms !important;\r
        animation-duration: 0.01ms !important;\r
    }\r
}\r
\r
:root[data-gh-bg-enabled="true"] #chatgpt-helper-header {\r
    background: var(--gh-panel-surface) !important;\r
    backdrop-filter: blur(var(--gh-panel-blur)) saturate(1.06);\r
    -webkit-backdrop-filter: blur(var(--gh-panel-blur)) saturate(1.06);\r
    box-shadow: none !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"] #chatgpt-helper-tabs,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-search-bar,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-categories,\r
:root[data-gh-bg-enabled="true"] .outline-fixed-toolbar,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversations-toolbar,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversations-search,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-batch-toolbar,\r
:root[data-gh-bg-enabled="true"] .scroll-nav-container {\r
    background: var(--gh-panel-card-bg) !important;\r
    backdrop-filter: blur(var(--gh-panel-blur)) saturate(1.03);\r
    -webkit-backdrop-filter: blur(var(--gh-panel-blur)) saturate(1.03);\r
    box-shadow: inset 0 0 0 1px var(--gh-panel-card-border);\r
}\r
\r
:root[data-gh-bg-enabled="true"] #chatgpt-helper-content,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-content-panel,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-settings-scroll,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-settings-footer,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversations-root,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-export-container,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-export-panel {\r
    background: transparent !important;\r
    background-image: none !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-search-input,\r
:root[data-gh-bg-enabled="true"] .outline-search-input,\r
:root[data-gh-bg-enabled="true"] .outline-toolbar-btn,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-folder-select,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversations-toolbar-btn,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversations-search-input,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-batch-toolbar-btn,\r
:root[data-gh-bg-enabled="true"] .scroll-nav-btn {\r
    background: var(--gh-input-bg) !important;\r
    border-color: var(--gh-input-border) !important;\r
    backdrop-filter: blur(calc(var(--gh-panel-blur) - 2px)) saturate(1.02);\r
    -webkit-backdrop-filter: blur(calc(var(--gh-panel-blur) - 2px)) saturate(1.02);\r
}\r
\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversations-list,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-folder-item,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversation-item,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-setting-section,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-setting-item,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-about-btn,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-export-grid .menu-item {\r
    background: var(--gh-panel-card-bg) !important;\r
    border-color: var(--gh-panel-card-border) !important;\r
    backdrop-filter: blur(var(--gh-panel-blur)) saturate(1.02);\r
    -webkit-backdrop-filter: blur(var(--gh-panel-blur)) saturate(1.02);\r
}\r
\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-folder-item.default,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversation-item.pinned,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-batch-toolbar {\r
    background: color-mix(in srgb, var(--gh-active-bg), transparent 28%) !important;\r
    border-color: color-mix(in srgb, var(--gh-panel-card-border), transparent 18%) !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-folder-item.expanded {\r
    background: color-mix(in srgb, var(--gh-active-bg), transparent 12%) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 24%) !important;\r
    box-shadow: 0 10px 24px color-mix(in srgb, var(--gh-primary), transparent 84%) !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversations-toolbar-btn:hover,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-batch-toolbar-btn:hover,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-folder-item:hover,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversation-item:hover,\r
:root[data-gh-bg-enabled="true"] .scroll-nav-btn:hover,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-setting-item:hover,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-about-btn:hover {\r
    background: color-mix(in srgb, var(--gh-hover), transparent 12%) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 18%) !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] #chatgpt-helper-right {\r
    background: var(--gh-right-overlay) !important;\r
    box-shadow: inset 1px 0 0 var(--gh-panel-line) !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] #chatgpt-helper-header {\r
    background: var(--gh-panel-surface) !important;\r
    box-shadow: none !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] #chatgpt-helper-tabs,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .chatgpt-helper-search-bar,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .chatgpt-helper-categories,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .outline-fixed-toolbar,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .chatgpt-helper-conversations-toolbar,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .chatgpt-helper-conversations-search,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .chatgpt-helper-batch-toolbar,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .scroll-nav-container {\r
    background: var(--gh-panel-surface) !important;\r
    box-shadow: none !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .chatgpt-helper-search-input,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .outline-search-input,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .outline-toolbar-btn,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .chatgpt-helper-folder-select,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .chatgpt-helper-conversations-toolbar-btn,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .chatgpt-helper-conversations-search-input,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .chatgpt-helper-batch-toolbar-btn,\r
:root[data-gh-bg-enabled="true"][data-gh-mode="dark"] .scroll-nav-btn {\r
    background: var(--gh-input-bg) !important;\r
    border-color: var(--gh-input-border) !important;\r
}\r
\r
/* Theme-driven productivity UI refresh */\r
:root {\r
    --gh-control-radius: 8px;\r
    --gh-card-radius: 8px;\r
    --gh-row-radius: 7px;\r
    --gh-panel-pad-x: 12px;\r
    --gh-panel-pad-y: 10px;\r
    --gh-fast-ease: cubic-bezier(0.2, 0, 0, 1);\r
}\r
\r
.chatgpt-helper-svg-icon {\r
    width: 1em;\r
    height: 1em;\r
    display: block;\r
    pointer-events: none;\r
}\r
\r
#chatgpt-helper-right,\r
body[data-gh-mode="light"] #chatgpt-helper-right,\r
body[data-gh-mode="dark"] #chatgpt-helper-right,\r
:root[data-gh-page-theme="true"] #chatgpt-helper-right,\r
:root[data-gh-bg-enabled="true"] #chatgpt-helper-right {\r
    background: var(--gh-panel-surface) !important;\r
    border-left: 1px solid var(--gh-panel-line) !important;\r
    box-shadow: var(--gh-shadow) !important;\r
    color: var(--gh-text) !important;\r
    font-family: var(--gh-font-family, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);\r
}\r
\r
#chatgpt-helper-right,\r
#chatgpt-helper-right button,\r
#chatgpt-helper-right input,\r
#chatgpt-helper-right textarea,\r
#chatgpt-helper-right select,\r
#chatgpt-helper-right option,\r
#chatgpt-helper-right optgroup {\r
    font-family: var(--gh-font-family, inherit) !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"] #chatgpt-helper-right {\r
    backdrop-filter: blur(calc(var(--gh-panel-blur) + 2px)) saturate(1.03);\r
    -webkit-backdrop-filter: blur(calc(var(--gh-panel-blur) + 2px)) saturate(1.03);\r
    box-shadow: inset 1px 0 0 var(--gh-panel-line) !important;\r
}\r
\r
#chatgpt-helper-header,\r
body[data-gh-mode="light"] #chatgpt-helper-header,\r
body[data-gh-mode="dark"] #chatgpt-helper-header {\r
    min-height: 48px;\r
    padding: var(--gh-header-padding-v, 9px) var(--gh-header-padding-h, 12px);\r
    background: var(--gh-panel-surface) !important;\r
    color: var(--gh-text) !important;\r
    border-bottom: 1px solid var(--gh-panel-line);\r
    box-shadow: none !important;\r
}\r
\r
#chatgpt-helper-title {\r
    gap: 8px;\r
    font-size: 14px;\r
    font-weight: 700;\r
    letter-spacing: 0;\r
}\r
\r
#chatgpt-helper-title span:last-child {\r
    color: var(--gh-text);\r
}\r
\r
#chatgpt-helper-controls {\r
    gap: var(--gh-header-controls-gap, 5px);\r
}\r
\r
.chatgpt-helper-header-btn,\r
.prompt-panel-btn,\r
.chatgpt-helper-theme-launch-btn,\r
.chatgpt-helper-prompt-actions button,\r
.outline-toolbar-btn,\r
.chatgpt-helper-conversations-toolbar-btn,\r
.chatgpt-helper-batch-toolbar-btn,\r
.chatgpt-helper-folder-delete-btn,\r
.scroll-nav-btn,\r
.chatgpt-helper-about-close,\r
.chatgpt-helper-theme-modal-close,\r
.chatgpt-helper-quick-btn {\r
    background: var(--gh-control-bg) !important;\r
    border: 1px solid var(--gh-control-border) !important;\r
    color: var(--gh-text-secondary) !important;\r
    border-radius: var(--gh-control-radius) !important;\r
    box-shadow: none !important;\r
    transition:\r
        background 0.16s var(--gh-fast-ease),\r
        border-color 0.16s var(--gh-fast-ease),\r
        color 0.16s var(--gh-fast-ease),\r
        transform 0.16s var(--gh-fast-ease),\r
        box-shadow 0.16s var(--gh-fast-ease),\r
        opacity 0.16s var(--gh-fast-ease);\r
}\r
\r
.chatgpt-helper-header-btn {\r
    width: var(--gh-header-btn-size, 28px);\r
    height: var(--gh-header-btn-size, 28px);\r
    min-width: var(--gh-header-btn-size, 28px);\r
    padding: 0;\r
    font-size: var(--gh-header-btn-font-size, 14px);\r
    backdrop-filter: none !important;\r
    -webkit-backdrop-filter: none !important;\r
}\r
\r
.prompt-panel-btn.chatgpt-helper-order-btn {\r
    width: 32px;\r
    height: 32px;\r
    min-width: 32px;\r
    padding: 0;\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
}\r
\r
.chatgpt-helper-header-btn:hover,\r
.prompt-panel-btn:hover,\r
.chatgpt-helper-theme-launch-btn:hover,\r
.chatgpt-helper-prompt-actions button:hover,\r
.outline-toolbar-btn:hover,\r
.chatgpt-helper-conversations-toolbar-btn:hover,\r
.chatgpt-helper-batch-toolbar-btn:hover,\r
.chatgpt-helper-folder-delete-btn:hover,\r
.scroll-nav-btn:hover,\r
.chatgpt-helper-about-close:hover,\r
.chatgpt-helper-theme-modal-close:hover,\r
.chatgpt-helper-quick-btn:hover {\r
    background: var(--gh-control-bg-hover) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 42%) !important;\r
    color: var(--gh-text) !important;\r
    transform: translateY(-1px);\r
    box-shadow: var(--gh-panel-card-shadow) !important;\r
}\r
\r
.chatgpt-helper-header-btn:active,\r
.prompt-panel-btn:active,\r
.chatgpt-helper-theme-launch-btn:active,\r
.chatgpt-helper-prompt-actions button:active,\r
.outline-toolbar-btn:active,\r
.chatgpt-helper-conversations-toolbar-btn:active,\r
.chatgpt-helper-batch-toolbar-btn:active,\r
.scroll-nav-btn:active,\r
.chatgpt-helper-quick-btn:active {\r
    transform: translateY(0);\r
    box-shadow: none !important;\r
}\r
\r
#chatgpt-helper-tabs,\r
body[data-gh-mode="light"] #chatgpt-helper-tabs,\r
body[data-gh-mode="dark"] #chatgpt-helper-tabs,\r
:root[data-gh-bg-enabled="true"] #chatgpt-helper-tabs,\r
:root[data-gh-page-theme="true"] #chatgpt-helper-tabs {\r
    gap: 4px;\r
    padding: 8px 10px 7px;\r
    background: var(--gh-panel-surface) !important;\r
    border-bottom: 1px solid var(--gh-panel-line);\r
    box-shadow: none !important;\r
    --tab-padding-h: 8px;\r
    --tab-padding-v: 7px;\r
    --tab-gap: 5px;\r
    --tab-margin: 0px;\r
}\r
\r
.chatgpt-helper-tab {\r
    min-height: 34px;\r
    border: 1px solid transparent !important;\r
    border-radius: var(--gh-control-radius) !important;\r
    color: var(--gh-text-secondary) !important;\r
    font-size: 12.5px;\r
    font-weight: 560;\r
    letter-spacing: 0;\r
    line-height: 1.2;\r
    gap: 5px;\r
    transition:\r
        background 0.16s var(--gh-fast-ease),\r
        border-color 0.16s var(--gh-fast-ease),\r
        color 0.16s var(--gh-fast-ease),\r
        box-shadow 0.16s var(--gh-fast-ease);\r
}\r
\r
.chatgpt-helper-tab:hover,\r
body[data-gh-mode="dark"] .chatgpt-helper-tab:hover {\r
    background: var(--gh-control-bg-hover) !important;\r
    border-color: var(--gh-control-border) !important;\r
    color: var(--gh-text) !important;\r
}\r
\r
.chatgpt-helper-tab.active,\r
body[data-gh-mode="dark"] .chatgpt-helper-tab.active {\r
    background: var(--gh-control-bg-hover) !important;\r
    border-color: var(--gh-control-border) !important;\r
    color: var(--gh-text) !important;\r
    font-weight: 650;\r
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--gh-panel-line), transparent 45%) !important;\r
}\r
\r
.chatgpt-helper-tab-icon {\r
    color: color-mix(in srgb, var(--gh-primary), var(--gh-text-secondary) 62%);\r
}\r
\r
.chatgpt-helper-tab-drag-handle {\r
    opacity: 0.32;\r
    color: color-mix(in srgb, var(--gh-text-secondary), transparent 22%);\r
}\r
\r
#chatgpt-helper-content,\r
.chatgpt-helper-content-panel,\r
body[data-gh-mode="light"] #chatgpt-helper-content,\r
body[data-gh-mode="dark"] #chatgpt-helper-content {\r
    background: var(--gh-panel-surface) !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"] #chatgpt-helper-content,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-content-panel,\r
:root[data-gh-page-theme="true"] #chatgpt-helper-content,\r
:root[data-gh-page-theme="true"] .chatgpt-helper-content-panel {\r
    background: transparent !important;\r
    background-image: none !important;\r
}\r
\r
.chatgpt-helper-search-bar,\r
.chatgpt-helper-categories,\r
.outline-fixed-toolbar,\r
.chatgpt-helper-conversations-search,\r
.chatgpt-helper-conversations-toolbar,\r
.chatgpt-helper-batch-toolbar,\r
.scroll-nav-container,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-search-bar,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-categories,\r
:root[data-gh-bg-enabled="true"] .outline-fixed-toolbar,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversations-search,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversations-toolbar,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-batch-toolbar,\r
:root[data-gh-bg-enabled="true"] .scroll-nav-container {\r
    background: var(--gh-panel-subtle) !important;\r
    border-color: var(--gh-panel-line) !important;\r
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--gh-panel-line), transparent 42%) !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-search-bar,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-categories,\r
:root[data-gh-bg-enabled="true"] .outline-fixed-toolbar,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversations-search,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversations-toolbar,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-batch-toolbar,\r
:root[data-gh-bg-enabled="true"] .scroll-nav-container {\r
    backdrop-filter: blur(var(--gh-panel-blur)) saturate(1.03);\r
    -webkit-backdrop-filter: blur(var(--gh-panel-blur)) saturate(1.03);\r
}\r
\r
.chatgpt-helper-search-input,\r
.outline-search-input,\r
.chatgpt-helper-conversations-search-input,\r
.chatgpt-helper-folder-select,\r
#chatgpt-helper-right input,\r
#chatgpt-helper-right textarea,\r
#chatgpt-helper-right select {\r
    min-height: 36px;\r
    border-radius: var(--gh-control-radius) !important;\r
    background: var(--gh-input-bg) !important;\r
    border: 1px solid var(--gh-input-border) !important;\r
    color: var(--gh-text) !important;\r
    color-scheme: light;\r
    box-shadow: inset 0 1px 0 color-mix(in srgb, #ffffff, transparent 78%) !important;\r
    transition:\r
        border-color 0.16s var(--gh-fast-ease),\r
        box-shadow 0.16s var(--gh-fast-ease),\r
        background 0.16s var(--gh-fast-ease);\r
}\r
\r
#chatgpt-helper-right select option,\r
#chatgpt-helper-right select optgroup {\r
    background: var(--gh-bg, #ffffff) !important;\r
    color: var(--gh-text, #1f2937) !important;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-search-input,\r
body[data-gh-mode="dark"] .outline-search-input,\r
body[data-gh-mode="dark"] .chatgpt-helper-conversations-search-input,\r
body[data-gh-mode="dark"] .chatgpt-helper-folder-select,\r
body[data-gh-mode="dark"] #chatgpt-helper-right input,\r
body[data-gh-mode="dark"] #chatgpt-helper-right textarea,\r
body[data-gh-mode="dark"] #chatgpt-helper-right select {\r
    color-scheme: dark;\r
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.035) !important;\r
}\r
\r
body[data-gh-mode="dark"] #chatgpt-helper-right select option,\r
body[data-gh-mode="dark"] #chatgpt-helper-right select optgroup,\r
:root[data-gh-mode="dark"] #chatgpt-helper-right select option,\r
:root[data-gh-mode="dark"] #chatgpt-helper-right select optgroup {\r
    background: var(--gh-input-bg, #0f172a) !important;\r
    color: var(--gh-text, #f8fafc) !important;\r
}\r
\r
.chatgpt-helper-custom-select {\r
    position: relative;\r
    min-width: 150px;\r
    max-width: 240px;\r
    flex: 0 0 auto;\r
    font-size: 14px;\r
    color: var(--gh-text);\r
}\r
\r
.chatgpt-helper-custom-select-trigger {\r
    width: 100%;\r
    min-height: 36px;\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    gap: 10px;\r
    padding: 6px 10px 6px 12px;\r
    border-radius: var(--gh-control-radius) !important;\r
    background: var(--gh-input-bg) !important;\r
    border: 1px solid var(--gh-input-border) !important;\r
    color: var(--gh-text) !important;\r
    box-shadow: inset 0 1px 0 color-mix(in srgb, #ffffff, transparent 78%) !important;\r
    cursor: pointer;\r
    text-align: left;\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-custom-select-trigger {\r
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.035) !important;\r
}\r
\r
.chatgpt-helper-custom-select-value {\r
    min-width: 0;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.chatgpt-helper-custom-select-icon {\r
    color: var(--gh-text-secondary);\r
    font-size: 12px;\r
    line-height: 1;\r
    transition: transform 0.16s var(--gh-fast-ease);\r
}\r
\r
.chatgpt-helper-custom-select.open .chatgpt-helper-custom-select-icon {\r
    transform: rotate(180deg);\r
}\r
\r
.chatgpt-helper-custom-select-menu {\r
    position: absolute;\r
    z-index: 10020;\r
    top: calc(100% + 6px);\r
    right: 0;\r
    width: 100%;\r
    max-height: 190px;\r
    overflow-y: auto;\r
    display: none;\r
    padding: 4px;\r
    border-radius: var(--gh-control-radius);\r
    background: var(--gh-bg) !important;\r
    border: 1px solid var(--gh-input-border);\r
    box-shadow: 0 14px 34px rgba(15, 23, 42, 0.22);\r
}\r
\r
body[data-gh-mode="dark"] .chatgpt-helper-custom-select-menu,\r
:root[data-gh-mode="dark"] .chatgpt-helper-custom-select-menu {\r
    background: var(--gh-input-bg, #0f172a) !important;\r
    box-shadow: 0 18px 42px rgba(2, 6, 23, 0.62);\r
}\r
\r
.chatgpt-helper-custom-select.open .chatgpt-helper-custom-select-menu {\r
    display: block;\r
    position: static;\r
    margin-top: 6px;\r
}\r
\r
.chatgpt-helper-custom-select-option {\r
    width: 100%;\r
    min-height: 34px;\r
    display: block;\r
    padding: 7px 10px;\r
    border: 0;\r
    border-radius: calc(var(--gh-control-radius) - 2px);\r
    background: transparent;\r
    color: var(--gh-text);\r
    cursor: pointer;\r
    font: inherit;\r
    text-align: left;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.chatgpt-helper-custom-select-option:hover,\r
.chatgpt-helper-custom-select-option:focus {\r
    outline: none;\r
    background: var(--gh-hover);\r
}\r
\r
.chatgpt-helper-custom-select-option.selected {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 72%);\r
    color: var(--gh-text);\r
    font-weight: 700;\r
}\r
\r
.chatgpt-helper-search-input:focus,\r
.outline-search-input:focus,\r
.chatgpt-helper-conversations-search-input:focus,\r
.chatgpt-helper-folder-select:focus,\r
#chatgpt-helper-right input:focus,\r
#chatgpt-helper-right textarea:focus,\r
#chatgpt-helper-right select:focus {\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 20%) !important;\r
    box-shadow: 0 0 0 3px var(--gh-focus-ring), inset 0 1px 0 color-mix(in srgb, #ffffff, transparent 80%) !important;\r
    outline: none !important;\r
}\r
\r
.chatgpt-helper-prompt-list,\r
.chatgpt-helper-conversations-root,\r
.outline-list-wrapper,\r
.chatgpt-helper-settings-scroll,\r
.chatgpt-helper-export-container {\r
    padding: 12px 10px 16px !important;\r
}\r
\r
.chatgpt-helper-add-btn {\r
    min-height: 40px;\r
    margin: 0 0 10px;\r
    border-radius: var(--gh-card-radius) !important;\r
    background: color-mix(in srgb, var(--gh-primary), var(--gh-panel-card) 18%) !important;\r
    border: 1px solid color-mix(in srgb, var(--gh-primary), transparent 42%) !important;\r
    color: #ffffff !important;\r
    box-shadow: 0 8px 20px color-mix(in srgb, var(--gh-primary), transparent 82%) !important;\r
    font-weight: 700;\r
}\r
\r
.chatgpt-helper-add-btn:hover {\r
    background: color-mix(in srgb, var(--gh-primary-hover), var(--gh-primary) 62%) !important;\r
    transform: translateY(-1px);\r
    box-shadow: 0 10px 24px color-mix(in srgb, var(--gh-primary), transparent 76%) !important;\r
}\r
\r
.chatgpt-helper-prompt-item,\r
.chatgpt-helper-conversation-item,\r
.chatgpt-helper-folder-item,\r
.chatgpt-helper-conversations-list,\r
.chatgpt-helper-setting-section,\r
.chatgpt-helper-setting-item,\r
.chatgpt-helper-about-btn,\r
.chatgpt-helper-export-grid .menu-item,\r
.outline-item.user-query-node,\r
.chatgpt-helper-empty-state,\r
.chatgpt-helper-theme-block {\r
    background: var(--gh-panel-card) !important;\r
    border: 1px solid var(--gh-panel-line) !important;\r
    border-radius: var(--gh-card-radius) !important;\r
    box-shadow: var(--gh-panel-card-shadow) !important;\r
}\r
\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-prompt-item,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversation-item,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-folder-item,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-conversations-list,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-setting-section,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-setting-item,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-about-btn,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-export-grid .menu-item,\r
:root[data-gh-bg-enabled="true"] .outline-item.user-query-node,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-empty-state,\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-theme-block {\r
    background: var(--gh-panel-card-bg) !important;\r
    border-color: var(--gh-panel-card-border) !important;\r
    backdrop-filter: blur(var(--gh-panel-blur)) saturate(1.02);\r
    -webkit-backdrop-filter: blur(var(--gh-panel-blur)) saturate(1.02);\r
}\r
\r
.chatgpt-helper-prompt-item:hover,\r
.chatgpt-helper-conversation-item:hover,\r
.chatgpt-helper-folder-item:hover,\r
.chatgpt-helper-setting-item:hover,\r
.chatgpt-helper-about-btn:hover,\r
.chatgpt-helper-export-grid .menu-item:hover,\r
.outline-item:hover {\r
    background: var(--gh-panel-card-hover) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 48%) !important;\r
    box-shadow: var(--gh-panel-elevated-shadow) !important;\r
    transform: translateY(-1px);\r
}\r
\r
.chatgpt-helper-prompt-item.selected,\r
.chatgpt-helper-folder-item.default,\r
.chatgpt-helper-folder-item.expanded,\r
.chatgpt-helper-conversation-item.pinned,\r
.outline-item.sync-highlight,\r
.outline-item.highlight,\r
.outline-item.matched,\r
.outline-toolbar-btn.active,\r
.chatgpt-helper-conversations-toolbar-btn.batch-mode.active {\r
    background: color-mix(in srgb, var(--gh-primary), var(--gh-panel-card) 82%) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 34%) !important;\r
    color: var(--gh-text) !important;\r
    box-shadow:\r
        0 0 0 2px color-mix(in srgb, var(--gh-primary), transparent 80%),\r
        var(--gh-panel-card-shadow) !important;\r
}\r
\r
.outline-toolbar-btn.active,\r
.chatgpt-helper-conversations-toolbar-btn.batch-mode.active {\r
    color: #ffffff !important;\r
    background: color-mix(in srgb, var(--gh-primary), transparent 10%) !important;\r
}\r
\r
.chatgpt-helper-prompt-title,\r
.chatgpt-helper-folder-name,\r
.chatgpt-helper-setting-item-label,\r
.chatgpt-helper-about-name,\r
.chatgpt-helper-theme-block-title {\r
    color: var(--gh-text) !important;\r
    letter-spacing: 0;\r
}\r
\r
.chatgpt-helper-prompt-content,\r
.chatgpt-helper-setting-item-desc,\r
.chatgpt-helper-folder-count,\r
.chatgpt-helper-about-tagline,\r
.chatgpt-helper-about-section-text {\r
    color: var(--gh-text-secondary) !important;\r
}\r
\r
.chatgpt-helper-conversation-pin {\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    color: color-mix(in srgb, var(--gh-primary), var(--gh-text-secondary) 20%);\r
    opacity: 0.84;\r
}\r
\r
.chatgpt-helper-conversation-tags {\r
    display: flex;\r
    flex-wrap: wrap;\r
    gap: 4px;\r
    margin-top: 6px;\r
}\r
\r
.chatgpt-helper-conversation-tag {\r
    display: inline-flex;\r
    align-items: center;\r
    max-width: 100%;\r
    min-height: 18px;\r
    padding: 2px 6px;\r
    border-radius: 999px;\r
    background: color-mix(in srgb, var(--gh-tag-color, var(--gh-primary)), transparent 78%);\r
    border: 1px solid color-mix(in srgb, var(--gh-tag-color, var(--gh-primary)), transparent 64%);\r
    color: color-mix(in srgb, var(--gh-tag-color, var(--gh-primary)), var(--gh-text) 38%);\r
    font-size: 11px;\r
    font-weight: 650;\r
    line-height: 1;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.chatgpt-helper-category-tag,\r
.user-query-badge,\r
.heading-level-badge {\r
    background: var(--gh-control-bg) !important;\r
    border: 1px solid var(--gh-control-border) !important;\r
    color: var(--gh-text-secondary) !important;\r
    border-radius: 999px !important;\r
    font-weight: 650;\r
}\r
\r
.chatgpt-helper-category-tag:hover,\r
.user-query-badge:hover,\r
.heading-level-badge:hover {\r
    background: var(--gh-control-bg-hover) !important;\r
    color: var(--gh-text) !important;\r
}\r
\r
.chatgpt-helper-category-tag.active {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 12%) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 20%) !important;\r
    color: #ffffff !important;\r
    box-shadow: 0 8px 18px color-mix(in srgb, var(--gh-primary), transparent 80%) !important;\r
}\r
\r
.outline-list {\r
    gap: 3px;\r
}\r
\r
.outline-item {\r
    min-height: 32px;\r
    border-radius: var(--gh-row-radius) !important;\r
    border: 1px solid transparent !important;\r
    color: var(--gh-text) !important;\r
}\r
\r
.outline-item-toggle,\r
.outline-item-copy-btn {\r
    color: var(--gh-text-secondary) !important;\r
}\r
\r
.outline-item-toggle:hover,\r
.outline-item-copy-btn:hover {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 88%) !important;\r
    color: var(--gh-primary) !important;\r
}\r
\r
.chatgpt-helper-setting-section {\r
    padding: 0 !important;\r
    overflow: visible;\r
    margin-bottom: 12px !important;\r
}\r
\r
.chatgpt-helper-setting-section-header {\r
    background: transparent !important;\r
    border-bottom: 1px solid var(--gh-panel-muted-line) !important;\r
}\r
\r
.chatgpt-helper-setting-item {\r
    margin: 8px 0 !important;\r
    padding: 12px !important;\r
}\r
\r
.setting-toggle {\r
    background: color-mix(in srgb, var(--gh-border), transparent 24%) !important;\r
    border: 1px solid var(--gh-control-border) !important;\r
}\r
\r
.setting-toggle.active {\r
    background: var(--gh-primary) !important;\r
    border-color: var(--gh-primary) !important;\r
}\r
\r
.chatgpt-helper-toggle {\r
    width: 44px;\r
    height: 24px;\r
    padding: 2px;\r
    border: 1px solid var(--gh-control-border);\r
    border-radius: 999px;\r
    background: color-mix(in srgb, var(--gh-border), transparent 24%);\r
    cursor: pointer;\r
    position: relative;\r
    outline: none;\r
    transition: background 0.16s var(--gh-fast-ease), border-color 0.16s var(--gh-fast-ease), box-shadow 0.16s var(--gh-fast-ease);\r
}\r
\r
.chatgpt-helper-toggle.active {\r
    background: var(--gh-primary);\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 10%);\r
    box-shadow: 0 6px 16px color-mix(in srgb, var(--gh-primary), transparent 82%);\r
}\r
\r
.chatgpt-helper-toggle-knob {\r
    width: 18px;\r
    height: 18px;\r
    border-radius: 999px;\r
    background: color-mix(in srgb, #ffffff, var(--gh-theme-light, #f8fafc) 10%);\r
    box-shadow: 0 1px 4px rgba(2, 6, 23, 0.22);\r
    pointer-events: none;\r
    transition: transform 0.16s var(--gh-fast-ease);\r
}\r
\r
.chatgpt-helper-toggle.active .chatgpt-helper-toggle-knob {\r
    transform: translateX(20px);\r
}\r
\r
#chatgpt-helper-theme-modal {\r
    background: color-mix(in srgb, #020617, transparent 20%) !important;\r
    backdrop-filter: blur(10px);\r
    -webkit-backdrop-filter: blur(10px);\r
}\r
\r
.chatgpt-helper-theme-modal-dialog,\r
body[data-gh-mode="dark"] .chatgpt-helper-theme-modal-dialog {\r
    background: var(--gh-panel-surface) !important;\r
    color: var(--gh-text) !important;\r
    border: 1px solid var(--gh-panel-line) !important;\r
    border-radius: 14px !important;\r
    box-shadow: 0 30px 90px rgba(2, 6, 23, 0.48), inset 0 1px 0 color-mix(in srgb, #ffffff, transparent 88%) !important;\r
}\r
\r
.chatgpt-helper-prompt-dialog-overlay {\r
    position: fixed;\r
    inset: 0;\r
    z-index: 10000;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    padding: 16px;\r
    background: color-mix(in srgb, #020617, transparent 22%);\r
    backdrop-filter: blur(8px);\r
    -webkit-backdrop-filter: blur(8px);\r
}\r
\r
.chatgpt-helper-prompt-dialog {\r
    width: min(500px, calc(100vw - 32px));\r
    max-height: min(680px, calc(100vh - 32px));\r
    overflow: auto;\r
    padding: 18px;\r
    background: var(--gh-panel-surface);\r
    color: var(--gh-text);\r
    border: 1px solid var(--gh-panel-line);\r
    border-radius: 14px;\r
    box-shadow: 0 28px 80px rgba(2, 6, 23, 0.42), inset 0 1px 0 color-mix(in srgb, #ffffff, transparent 86%);\r
}\r
\r
.chatgpt-helper-compact-dialog {\r
    width: min(420px, calc(100vw - 32px));\r
}\r
\r
.chatgpt-helper-prompt-dialog-title {\r
    margin: 0 0 14px;\r
    color: var(--gh-text);\r
    font-size: 16px;\r
    font-weight: 750;\r
    line-height: 1.35;\r
    letter-spacing: 0;\r
}\r
\r
.chatgpt-helper-prompt-dialog-field {\r
    width: 100%;\r
    min-height: 38px;\r
    margin: 0 0 10px;\r
    padding: 10px 11px;\r
    box-sizing: border-box;\r
    border-radius: var(--gh-control-radius);\r
    border: 1px solid var(--gh-input-border);\r
    background: var(--gh-input-bg);\r
    color: var(--gh-text);\r
    font-size: 14px;\r
    line-height: 1.4;\r
    outline: none;\r
    transition: border-color 0.16s var(--gh-fast-ease), box-shadow 0.16s var(--gh-fast-ease), background 0.16s var(--gh-fast-ease);\r
}\r
\r
.chatgpt-helper-prompt-dialog-field::placeholder {\r
    color: color-mix(in srgb, var(--gh-text-secondary), transparent 12%);\r
}\r
\r
.chatgpt-helper-prompt-dialog-field:focus {\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 20%);\r
    box-shadow: 0 0 0 3px var(--gh-focus-ring);\r
}\r
\r
.chatgpt-helper-prompt-dialog-textarea {\r
    min-height: 132px;\r
    resize: vertical;\r
    font-family: inherit;\r
}\r
\r
.chatgpt-helper-prompt-dialog-actions {\r
    display: flex;\r
    justify-content: flex-end;\r
    gap: 8px;\r
    margin-top: 4px;\r
}\r
\r
.chatgpt-helper-prompt-dialog-btn {\r
    min-height: 36px;\r
    padding: 0 14px;\r
    border-radius: var(--gh-control-radius);\r
    cursor: pointer;\r
    font-size: 14px;\r
    font-weight: 700;\r
    border: 1px solid var(--gh-control-border);\r
    transition: background 0.16s var(--gh-fast-ease), border-color 0.16s var(--gh-fast-ease), color 0.16s var(--gh-fast-ease), transform 0.16s var(--gh-fast-ease), box-shadow 0.16s var(--gh-fast-ease);\r
}\r
\r
.chatgpt-helper-prompt-dialog-btn.secondary {\r
    background: var(--gh-control-bg);\r
    color: var(--gh-text-secondary);\r
}\r
\r
.chatgpt-helper-prompt-dialog-btn.primary {\r
    background: color-mix(in srgb, var(--gh-primary), var(--gh-panel-card) 16%);\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 36%);\r
    color: #ffffff;\r
    box-shadow: 0 8px 20px color-mix(in srgb, var(--gh-primary), transparent 82%);\r
}\r
\r
.chatgpt-helper-prompt-dialog-btn:hover {\r
    transform: translateY(-1px);\r
    box-shadow: var(--gh-panel-card-shadow);\r
}\r
\r
.chatgpt-helper-prompt-dialog-btn.secondary:hover {\r
    background: var(--gh-control-bg-hover);\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 42%);\r
    color: var(--gh-text);\r
}\r
\r
.chatgpt-helper-prompt-dialog-btn.primary:hover {\r
    background: color-mix(in srgb, var(--gh-primary-hover), var(--gh-primary) 64%);\r
    box-shadow: 0 10px 24px color-mix(in srgb, var(--gh-primary), transparent 76%);\r
}\r
\r
.chatgpt-helper-context-menu {\r
    z-index: 10001;\r
    min-width: 168px;\r
    padding: 5px;\r
    background: var(--gh-panel-card);\r
    color: var(--gh-text);\r
    border: 1px solid var(--gh-panel-line);\r
    border-radius: var(--gh-control-radius);\r
    box-shadow: var(--gh-panel-elevated-shadow);\r
    backdrop-filter: blur(var(--gh-panel-blur, 10px)) saturate(1.02);\r
    -webkit-backdrop-filter: blur(var(--gh-panel-blur, 10px)) saturate(1.02);\r
}\r
\r
.chatgpt-helper-context-menu-item {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    min-height: 32px;\r
    padding: 0 10px;\r
    border-radius: 7px;\r
    color: var(--gh-text-secondary);\r
    cursor: pointer;\r
    font-size: 13px;\r
    font-weight: 600;\r
    line-height: 1;\r
    transition: background 0.16s var(--gh-fast-ease), color 0.16s var(--gh-fast-ease);\r
}\r
\r
.chatgpt-helper-context-menu-item:hover {\r
    background: var(--gh-control-bg-hover);\r
    color: var(--gh-text);\r
}\r
\r
.chatgpt-helper-context-menu-item.danger {\r
    color: color-mix(in srgb, var(--gh-danger), var(--gh-text-secondary) 30%);\r
}\r
\r
.chatgpt-helper-context-menu-item.danger:hover {\r
    background: color-mix(in srgb, var(--gh-danger), transparent 90%);\r
    color: var(--gh-danger);\r
}\r
\r
.chatgpt-helper-toast {\r
    position: fixed;\r
    left: 50%;\r
    bottom: 20px;\r
    z-index: 10120;\r
    max-width: min(420px, calc(100vw - 32px));\r
    padding: 10px 14px;\r
    transform: translateX(-50%);\r
    background: var(--gh-panel-card);\r
    color: var(--gh-text);\r
    border: 1px solid var(--gh-panel-line);\r
    border-radius: var(--gh-control-radius);\r
    box-shadow: var(--gh-panel-elevated-shadow);\r
    font-size: 13px;\r
    font-weight: 650;\r
    line-height: 1.35;\r
    text-align: center;\r
    animation: fadeIn 0.2s var(--gh-fast-ease);\r
    backdrop-filter: blur(var(--gh-panel-blur, 10px)) saturate(1.02);\r
    -webkit-backdrop-filter: blur(var(--gh-panel-blur, 10px)) saturate(1.02);\r
}\r
\r
.chatgpt-helper-loading-overlay {\r
    position: fixed;\r
    inset: 0;\r
    z-index: 99999;\r
    display: flex;\r
    flex-direction: column;\r
    align-items: center;\r
    justify-content: center;\r
    padding: 20px;\r
    background: color-mix(in srgb, #020617, transparent 18%);\r
    color: var(--gh-text);\r
    backdrop-filter: blur(10px);\r
    -webkit-backdrop-filter: blur(10px);\r
}\r
\r
.chatgpt-helper-loading-spinner {\r
    width: 34px;\r
    height: 34px;\r
    margin-bottom: 14px;\r
    border-radius: 999px;\r
    border: 3px solid color-mix(in srgb, var(--gh-primary), transparent 78%);\r
    border-top-color: color-mix(in srgb, var(--gh-primary), #ffffff 18%);\r
    animation: ghSpin 0.9s linear infinite;\r
}\r
\r
.chatgpt-helper-loading-text {\r
    margin-bottom: 6px;\r
    font-size: 15px;\r
    font-weight: 700;\r
    color: #ffffff;\r
}\r
\r
.chatgpt-helper-loading-hint {\r
    margin-bottom: 14px;\r
    color: rgba(255, 255, 255, 0.72);\r
    font-size: 12px;\r
}\r
\r
.chatgpt-helper-loading-stop-btn {\r
    min-height: 34px;\r
    padding: 0 14px;\r
    border-radius: var(--gh-control-radius);\r
    border: 1px solid color-mix(in srgb, #ffffff, transparent 72%);\r
    background: color-mix(in srgb, #ffffff, transparent 90%);\r
    color: #ffffff;\r
    cursor: pointer;\r
    font-size: 13px;\r
    font-weight: 700;\r
    transition: background 0.16s var(--gh-fast-ease), border-color 0.16s var(--gh-fast-ease), transform 0.16s var(--gh-fast-ease);\r
}\r
\r
.chatgpt-helper-loading-stop-btn:hover {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 78%);\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 32%);\r
    transform: translateY(-1px);\r
}\r
\r
@keyframes ghSpin {\r
    to { transform: rotate(360deg); }\r
}\r
\r
.chatgpt-helper-theme-modal-header,\r
.chatgpt-helper-about-header {\r
    background: var(--gh-panel-subtle) !important;\r
    border-bottom: 1px solid var(--gh-panel-line) !important;\r
    color: var(--gh-text) !important;\r
}\r
\r
.chatgpt-helper-theme-side,\r
.chatgpt-helper-theme-preset-grid,\r
.chatgpt-helper-theme-upload,\r
.chatgpt-helper-theme-row,\r
.chatgpt-helper-theme-preview {\r
    background: var(--gh-panel-card) !important;\r
    border-color: var(--gh-panel-line) !important;\r
    border-radius: var(--gh-card-radius) !important;\r
}\r
\r
.chatgpt-helper-theme-segment {\r
    background: var(--gh-control-bg) !important;\r
    border-color: var(--gh-control-border) !important;\r
    border-radius: var(--gh-control-radius) !important;\r
}\r
\r
.chatgpt-helper-theme-segment button {\r
    color: var(--gh-text-secondary) !important;\r
}\r
\r
.chatgpt-helper-theme-segment button.active {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 12%) !important;\r
    color: #ffffff !important;\r
}\r
\r
.chatgpt-helper-theme-preset {\r
    border-radius: var(--gh-control-radius) !important;\r
}\r
\r
.chatgpt-helper-theme-preset.active {\r
    box-shadow:\r
        0 0 0 2px var(--gh-panel-surface),\r
        0 0 0 4px color-mix(in srgb, var(--gh-primary), transparent 20%),\r
        var(--gh-panel-card-shadow) !important;\r
}\r
\r
#chatgpt-helper-theme-modal {\r
    padding: 18px !important;\r
    background: color-mix(in srgb, #020617, transparent 22%) !important;\r
    backdrop-filter: blur(8px) saturate(1.02) !important;\r
    -webkit-backdrop-filter: blur(8px) saturate(1.02) !important;\r
}\r
\r
.chatgpt-helper-theme-modal-dialog,\r
body[data-gh-mode="dark"] .chatgpt-helper-theme-modal-dialog {\r
    width: min(1040px, calc(100vw - 32px)) !important;\r
    height: min(760px, calc(100vh - 32px)) !important;\r
    background: var(--gh-panel-surface) !important;\r
    color: var(--gh-text) !important;\r
    border: 1px solid var(--gh-panel-line) !important;\r
    border-radius: 14px !important;\r
    box-shadow: 0 26px 72px color-mix(in srgb, #020617, transparent 52%) !important;\r
}\r
\r
.chatgpt-helper-theme-modal-header {\r
    height: 52px !important;\r
    min-height: 52px !important;\r
    padding: 0 14px 0 16px !important;\r
    background: var(--gh-panel-subtle) !important;\r
    border-bottom: 1px solid var(--gh-panel-line) !important;\r
}\r
\r
.chatgpt-helper-theme-modal-title {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 9px;\r
    min-width: 0;\r
    color: var(--gh-text);\r
    font-size: 15px;\r
    font-weight: 750;\r
    line-height: 1;\r
    letter-spacing: 0;\r
}\r
\r
.chatgpt-helper-theme-modal-title-icon {\r
    color: color-mix(in srgb, var(--gh-primary), var(--gh-text) 16%);\r
    flex: 0 0 auto;\r
}\r
\r
.chatgpt-helper-theme-modal-close {\r
    width: 32px !important;\r
    height: 32px !important;\r
    padding: 0 !important;\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    border-radius: var(--gh-control-radius) !important;\r
    border: 1px solid var(--gh-control-border) !important;\r
    background: var(--gh-control-bg) !important;\r
    color: var(--gh-text-secondary) !important;\r
    box-shadow: none !important;\r
    transition: background 0.16s var(--gh-fast-ease), border-color 0.16s var(--gh-fast-ease), color 0.16s var(--gh-fast-ease), box-shadow 0.16s var(--gh-fast-ease) !important;\r
}\r
\r
.chatgpt-helper-theme-modal-close:hover {\r
    background: var(--gh-control-bg-hover) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 44%) !important;\r
    color: var(--gh-text) !important;\r
    transform: none !important;\r
}\r
\r
.chatgpt-helper-theme-modal-close:focus-visible,\r
.chatgpt-helper-theme-launch-btn:focus-visible,\r
.chatgpt-helper-theme-segment button:focus-visible,\r
.chatgpt-helper-theme-preset:focus-visible,\r
.chatgpt-helper-theme-row input:focus-visible {\r
    outline: 2px solid var(--gh-focus-ring) !important;\r
    outline-offset: 2px;\r
}\r
\r
.chatgpt-helper-theme-modal-body {\r
    grid-template-columns: minmax(420px, 1fr) minmax(340px, 420px) !important;\r
    background: color-mix(in srgb, var(--gh-panel-subtle), transparent 24%) !important;\r
    overflow: hidden !important;\r
}\r
\r
.chatgpt-helper-theme-main {\r
    padding: 14px 18px 18px 16px !important;\r
    display: flex;\r
    flex-direction: column;\r
    gap: 12px;\r
    min-width: 0;\r
    overflow: auto !important;\r
    scrollbar-gutter: stable;\r
}\r
\r
.chatgpt-helper-theme-workbench-preview {\r
    padding: 14px !important;\r
    background: color-mix(in srgb, var(--gh-panel-subtle), transparent 10%) !important;\r
    border-left: 1px solid var(--gh-panel-line) !important;\r
    overflow: auto !important;\r
    scrollbar-gutter: stable;\r
}\r
\r
.chatgpt-helper-theme-main,\r
.chatgpt-helper-theme-workbench-preview,\r
.chatgpt-helper-theme-modal-body {\r
    scrollbar-width: thin;\r
    scrollbar-color: color-mix(in srgb, var(--gh-text-secondary), transparent 48%) transparent;\r
}\r
\r
.chatgpt-helper-theme-main::-webkit-scrollbar,\r
.chatgpt-helper-theme-workbench-preview::-webkit-scrollbar,\r
.chatgpt-helper-theme-modal-body::-webkit-scrollbar {\r
    width: 8px;\r
    height: 8px;\r
}\r
\r
.chatgpt-helper-theme-main::-webkit-scrollbar-button,\r
.chatgpt-helper-theme-workbench-preview::-webkit-scrollbar-button,\r
.chatgpt-helper-theme-modal-body::-webkit-scrollbar-button {\r
    width: 0;\r
    height: 0;\r
    display: none;\r
}\r
\r
.chatgpt-helper-theme-main::-webkit-scrollbar-track,\r
.chatgpt-helper-theme-workbench-preview::-webkit-scrollbar-track,\r
.chatgpt-helper-theme-modal-body::-webkit-scrollbar-track {\r
    background: transparent;\r
}\r
\r
.chatgpt-helper-theme-main::-webkit-scrollbar-thumb,\r
.chatgpt-helper-theme-workbench-preview::-webkit-scrollbar-thumb,\r
.chatgpt-helper-theme-modal-body::-webkit-scrollbar-thumb {\r
    border-radius: 999px;\r
    background: color-mix(in srgb, var(--gh-text-secondary), transparent 54%);\r
    border: 2px solid transparent;\r
    background-clip: padding-box;\r
}\r
\r
.chatgpt-helper-theme-workbench-settings .chatgpt-helper-theme-block,\r
.chatgpt-helper-theme-workbench-preview {\r
    margin: 0 !important;\r
    border-radius: 10px !important;\r
    box-shadow: none !important;\r
}\r
\r
.chatgpt-helper-theme-workbench-settings .chatgpt-helper-theme-block {\r
    padding: 13px !important;\r
    background: color-mix(in srgb, var(--gh-panel-card), transparent 8%) !important;\r
    border: 1px solid var(--gh-panel-line) !important;\r
}\r
\r
.chatgpt-helper-theme-block-title {\r
    margin: 0 0 10px !important;\r
    color: var(--gh-text);\r
    font-size: 12px !important;\r
    font-weight: 750 !important;\r
    line-height: 1.2;\r
    letter-spacing: 0;\r
}\r
\r
.chatgpt-helper-theme-segment {\r
    width: 100%;\r
    height: 36px;\r
    display: grid !important;\r
    grid-template-columns: repeat(3, minmax(0, 1fr));\r
    padding: 3px;\r
    gap: 3px;\r
    border-radius: 9px !important;\r
    border: 1px solid var(--gh-control-border) !important;\r
    background: var(--gh-control-bg) !important;\r
    overflow: visible !important;\r
}\r
\r
.chatgpt-helper-theme-segment button {\r
    min-width: 0;\r
    padding: 0 10px !important;\r
    border: 0 !important;\r
    border-radius: 7px !important;\r
    background: transparent !important;\r
    color: var(--gh-text-secondary) !important;\r
    font-size: 12px !important;\r
    font-weight: 700 !important;\r
    line-height: 1;\r
    white-space: nowrap;\r
    transition: background 0.16s var(--gh-fast-ease), color 0.16s var(--gh-fast-ease), box-shadow 0.16s var(--gh-fast-ease) !important;\r
}\r
\r
.chatgpt-helper-theme-segment button:hover {\r
    background: var(--gh-control-bg-hover) !important;\r
    color: var(--gh-text) !important;\r
}\r
\r
.chatgpt-helper-theme-segment button.active {\r
    background: color-mix(in srgb, var(--gh-primary), var(--gh-panel-card) 16%) !important;\r
    color: #ffffff !important;\r
    box-shadow: 0 5px 14px color-mix(in srgb, var(--gh-primary), transparent 82%) !important;\r
}\r
\r
.chatgpt-helper-theme-preset-grid {\r
    display: flex !important;\r
    flex-wrap: wrap;\r
    align-items: center;\r
    gap: 10px !important;\r
    padding: 0 !important;\r
    background: transparent !important;\r
    border: 0 !important;\r
    border-radius: 0 !important;\r
    box-shadow: none !important;\r
    overflow: visible !important;\r
    isolation: isolate;\r
}\r
\r
.chatgpt-helper-theme-preset {\r
    flex: 0 0 58px;\r
    width: 58px !important;\r
    height: 34px !important;\r
    min-width: 0;\r
    padding: 0 !important;\r
    border-radius: 8px !important;\r
    border: 1px solid color-mix(in srgb, currentColor, var(--gh-panel-card) 40%) !important;\r
    box-shadow: inset 0 0 0 1px color-mix(in srgb, #ffffff, transparent 82%) !important;\r
    transform: none !important;\r
    position: relative;\r
    transition: border-color 0.16s var(--gh-fast-ease), box-shadow 0.16s var(--gh-fast-ease), opacity 0.16s var(--gh-fast-ease) !important;\r
}\r
\r
.chatgpt-helper-theme-preset:hover {\r
    transform: none !important;\r
    opacity: 0.92;\r
}\r
\r
.chatgpt-helper-theme-preset.active {\r
    z-index: 2;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 8%) !important;\r
    box-shadow:\r
        0 0 0 2px var(--gh-panel-card),\r
        0 0 0 4px color-mix(in srgb, var(--gh-primary), transparent 36%) !important;\r
}\r
\r
.chatgpt-helper-theme-preset.is-original {\r
    flex-basis: 132px;\r
    width: 132px !important;\r
    min-width: 0 !important;\r
    max-width: 160px;\r
    padding: 0 12px !important;\r
    color: var(--gh-text) !important;\r
    background: linear-gradient(\r
        135deg,\r
        color-mix(in srgb, var(--gh-panel-card), var(--gh-primary) 10%),\r
        color-mix(in srgb, var(--gh-panel-subtle), var(--gh-text-secondary) 12%)\r
    ) !important;\r
    font-size: 11px !important;\r
    font-weight: 750 !important;\r
    letter-spacing: 0 !important;\r
    white-space: nowrap;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
}\r
\r
.chatgpt-helper-theme-upload {\r
    height: 146px !important;\r
    min-height: 0 !important;\r
    padding: 12px !important;\r
    border: 1px dashed color-mix(in srgb, var(--gh-control-border), var(--gh-primary) 14%) !important;\r
    border-radius: 10px !important;\r
    background: var(--gh-control-bg) !important;\r
    box-shadow: none !important;\r
    transform: none !important;\r
}\r
\r
.chatgpt-helper-theme-upload.dragging {\r
    background: color-mix(in srgb, var(--gh-primary), var(--gh-control-bg) 82%) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 18%) !important;\r
    transform: none !important;\r
}\r
\r
.chatgpt-helper-theme-upload-bg {\r
    filter: brightness(0.72) saturate(0.95) !important;\r
    opacity: 0.9 !important;\r
}\r
\r
.chatgpt-helper-theme-upload.has-image::after {\r
    background: linear-gradient(\r
        180deg,\r
        color-mix(in srgb, #020617, transparent 58%) 0%,\r
        color-mix(in srgb, #020617, transparent 32%) 100%\r
    ) !important;\r
}\r
\r
.chatgpt-helper-theme-upload-content {\r
    gap: 6px !important;\r
}\r
\r
.chatgpt-helper-theme-upload-icon {\r
    color: color-mix(in srgb, var(--gh-primary), var(--gh-text) 18%);\r
}\r
\r
.chatgpt-helper-theme-upload-title {\r
    color: var(--gh-text);\r
    font-size: 13px;\r
    font-weight: 750;\r
    line-height: 1.25;\r
}\r
\r
.chatgpt-helper-theme-upload-hint {\r
    color: var(--gh-text-secondary);\r
    font-size: 11px;\r
    line-height: 1.25;\r
}\r
\r
.chatgpt-helper-theme-upload-actions {\r
    display: flex;\r
    flex-wrap: wrap;\r
    justify-content: center;\r
    gap: 7px;\r
    margin-top: 4px;\r
}\r
\r
.chatgpt-helper-theme-launch-btn {\r
    min-height: 31px !important;\r
    padding: 0 10px !important;\r
    border-radius: var(--gh-control-radius) !important;\r
    border: 1px solid var(--gh-control-border) !important;\r
    background: var(--gh-control-bg) !important;\r
    color: var(--gh-text) !important;\r
    box-shadow: none !important;\r
    font-size: 12px !important;\r
    font-weight: 700 !important;\r
    letter-spacing: 0 !important;\r
    transition: background 0.16s var(--gh-fast-ease), border-color 0.16s var(--gh-fast-ease), color 0.16s var(--gh-fast-ease), box-shadow 0.16s var(--gh-fast-ease) !important;\r
}\r
\r
.chatgpt-helper-theme-launch-btn:hover {\r
    background: var(--gh-control-bg-hover) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 42%) !important;\r
    transform: none !important;\r
}\r
\r
.chatgpt-helper-theme-launch-btn:disabled {\r
    opacity: 0.42;\r
    cursor: default;\r
}\r
\r
.chatgpt-helper-theme-row {\r
    display: grid !important;\r
    grid-template-columns: minmax(150px, 1fr) minmax(192px, 242px);\r
    align-items: center !important;\r
    min-height: 42px;\r
    margin: 8px 0 0 !important;\r
    padding: 8px 10px !important;\r
    gap: 10px !important;\r
    border-radius: 9px !important;\r
    border: 1px solid var(--gh-control-border) !important;\r
    background: color-mix(in srgb, var(--gh-control-bg), transparent 8%) !important;\r
    box-shadow: none !important;\r
}\r
\r
.chatgpt-helper-theme-row > span:first-child {\r
    min-width: 0;\r
    color: var(--gh-text);\r
    font-size: 12px;\r
    font-weight: 650;\r
    line-height: 1.3;\r
}\r
\r
.chatgpt-helper-theme-range-control {\r
    display: grid;\r
    grid-template-columns: minmax(0, 1fr) 42px;\r
    align-items: center;\r
    gap: 8px;\r
    justify-self: end;\r
    width: min(100%, 242px);\r
}\r
\r
.chatgpt-helper-theme-value {\r
    min-width: 42px;\r
    color: var(--gh-text-secondary);\r
    font-size: 11px;\r
    font-weight: 700;\r
    text-align: right;\r
    font-variant-numeric: tabular-nums;\r
}\r
\r
.chatgpt-helper-theme-row input[type="range"] {\r
    width: 100% !important;\r
    height: 20px;\r
    appearance: none !important;\r
    -webkit-appearance: none !important;\r
    background: transparent;\r
    accent-color: var(--gh-primary);\r
    cursor: pointer;\r
}\r
\r
.chatgpt-helper-theme-row input[type="range"]::-webkit-slider-runnable-track {\r
    height: 4px;\r
    border-radius: 999px;\r
    background: color-mix(in srgb, var(--gh-text-secondary), transparent 62%);\r
}\r
\r
.chatgpt-helper-theme-row input[type="range"]::-webkit-slider-thumb {\r
    appearance: none;\r
    -webkit-appearance: none;\r
    width: 16px;\r
    height: 16px;\r
    margin-top: -6px;\r
    border: 2px solid var(--gh-panel-card);\r
    border-radius: 50%;\r
    background: var(--gh-primary);\r
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.24);\r
}\r
\r
.chatgpt-helper-theme-row input[type="range"]:disabled {\r
    opacity: 0.35;\r
    cursor: not-allowed;\r
}\r
\r
.chatgpt-helper-theme-row input[type="checkbox"] {\r
    justify-self: end;\r
    width: 40px !important;\r
    height: 22px !important;\r
    border: 1px solid var(--gh-control-border) !important;\r
    background: color-mix(in srgb, var(--gh-border), transparent 28%) !important;\r
    box-shadow: inset 0 0 0 1px color-mix(in srgb, #ffffff, transparent 90%) !important;\r
}\r
\r
.chatgpt-helper-theme-row input[type="checkbox"]::after {\r
    top: 2px !important;\r
    left: 2px !important;\r
    width: 16px !important;\r
    height: 16px !important;\r
    background: color-mix(in srgb, #ffffff, var(--gh-theme-light, #ffffff) 10%) !important;\r
    box-shadow: 0 1px 3px color-mix(in srgb, #020617, transparent 74%) !important;\r
}\r
\r
.chatgpt-helper-theme-row input[type="checkbox"]:checked {\r
    background: color-mix(in srgb, var(--gh-primary), var(--gh-panel-card) 8%) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 12%) !important;\r
}\r
\r
.chatgpt-helper-theme-row input[type="checkbox"]:checked::after {\r
    transform: translateX(18px) !important;\r
}\r
\r
.chatgpt-helper-theme-preview {\r
    width: 100%;\r
    min-height: 328px !important;\r
    max-height: min(430px, calc(100vh - 174px));\r
    aspect-ratio: 4 / 3;\r
    border-radius: 10px !important;\r
    border: 1px solid var(--gh-panel-line) !important;\r
    background: var(--gh-panel-card) !important;\r
    box-shadow: none !important;\r
    overflow: hidden !important;\r
    isolation: isolate;\r
}\r
\r
.chatgpt-helper-theme-preview-bg {\r
    z-index: 0;\r
    background-position: center !important;\r
    filter: blur(var(--gh-preview-blur, 0px)) !important;\r
}\r
\r
.chatgpt-helper-theme-preview.has-bg::after {\r
    content: none;\r
}\r
\r
.chatgpt-helper-theme-preview-inner {\r
    grid-template-columns: 82px minmax(0, 1fr) !important;\r
    min-height: 100% !important;\r
    height: 100%;\r
    z-index: 1;\r
}\r
\r
.chatgpt-helper-theme-preview-nav {\r
    padding: 12px 8px !important;\r
    overflow: hidden;\r
}\r
\r
.chatgpt-helper-theme-preview-chat {\r
    padding: 13px !important;\r
    gap: 10px !important;\r
    min-width: 0;\r
    overflow: hidden;\r
}\r
\r
.chatgpt-helper-theme-preview-msg {\r
    border-radius: 10px !important;\r
    padding: 9px 10px !important;\r
    color: var(--gh-text);\r
    font-size: 12px !important;\r
    line-height: 1.35 !important;\r
    box-shadow: none !important;\r
    max-width: min(84%, 290px) !important;\r
    overflow-wrap: anywhere;\r
}\r
\r
.chatgpt-helper-theme-preview-input {\r
    width: calc(100% - 10px);\r
    height: 33px !important;\r
    margin: auto 5px 8px;\r
    border-radius: 10px !important;\r
    /* Appearance is supplied by the same tokens as the actual composer. */\r
}\r
\r
@media (max-width: 920px) {\r
    .chatgpt-helper-theme-modal-dialog,\r
    body[data-gh-mode="dark"] .chatgpt-helper-theme-modal-dialog {\r
        height: min(820px, calc(100vh - 24px)) !important;\r
    }\r
\r
    .chatgpt-helper-theme-modal-body {\r
        grid-template-columns: 1fr !important;\r
        overflow: auto !important;\r
    }\r
\r
    .chatgpt-helper-theme-workbench-preview {\r
        border-left: 0 !important;\r
        border-top: 1px solid var(--gh-panel-line) !important;\r
    }\r
\r
    .chatgpt-helper-theme-workbench-preview .chatgpt-helper-theme-block-title {\r
        position: static;\r
    }\r
}\r
\r
@media (max-width: 560px) {\r
    #chatgpt-helper-theme-modal {\r
        padding: 10px !important;\r
    }\r
\r
    .chatgpt-helper-theme-modal-dialog,\r
    body[data-gh-mode="dark"] .chatgpt-helper-theme-modal-dialog {\r
        width: calc(100vw - 20px) !important;\r
        height: calc(100vh - 20px) !important;\r
    }\r
\r
    .chatgpt-helper-theme-main,\r
    .chatgpt-helper-theme-workbench-preview {\r
        padding: 10px !important;\r
    }\r
\r
    .chatgpt-helper-theme-row {\r
        align-items: flex-start;\r
        grid-template-columns: 1fr;\r
    }\r
\r
    .chatgpt-helper-theme-range-control {\r
        width: 100%;\r
        flex-basis: auto;\r
        grid-template-columns: minmax(0, 1fr) 42px;\r
    }\r
\r
    .chatgpt-helper-theme-preview-inner {\r
        grid-template-columns: 64px minmax(0, 1fr) !important;\r
    }\r
}\r
\r
.chatgpt-helper-export-panel,\r
.chatgpt-helper-export-container,\r
.chatgpt-helper-export-host {\r
    background: transparent !important;\r
    color: var(--gh-text) !important;\r
}\r
\r
.chatgpt-helper-export-host :is(button, input, select, textarea),\r
[data-gh-exporter-host="true"] :is(button, input, select, textarea) {\r
    border-radius: var(--gh-control-radius) !important;\r
}\r
\r
.chatgpt-helper-export-grid {\r
    padding: 12px 14px 18px !important;\r
    gap: 7px !important;\r
    grid-template-columns: minmax(0, 1fr) !important;\r
    align-content: start !important;\r
    grid-auto-rows: minmax(42px, auto) !important;\r
}\r
\r
.chatgpt-helper-export-grid > :is(.row-full, .row-half) {\r
    grid-column: auto !important;\r
}\r
\r
.chatgpt-helper-export-grid > :is(.row-full, .row-half):not(.menu-item) {\r
    display: contents !important;\r
    grid-column: auto !important;\r
}\r
\r
.chatgpt-helper-export-grid .menu-item {\r
    display: flex !important;\r
    min-height: 42px !important;\r
    height: auto !important;\r
    flex-direction: row !important;\r
    align-items: center !important;\r
    justify-content: flex-start !important;\r
    margin: 0 !important;\r
    padding: 6px 12px !important;\r
    gap: 10px !important;\r
    border-radius: 9px !important;\r
    border: 1px solid color-mix(in srgb, var(--gh-panel-line), transparent 20%) !important;\r
    background: color-mix(in srgb, var(--gh-panel-card), transparent 18%) !important;\r
    color: var(--gh-text) !important;\r
    box-shadow: none !important;\r
    text-align: left !important;\r
    overflow: hidden;\r
    box-sizing: border-box !important;\r
    transform: none !important;\r
}\r
\r
.chatgpt-helper-export-grid .menu-item:hover {\r
    background: color-mix(in srgb, var(--gh-panel-card-hover), transparent 12%) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 54%) !important;\r
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--gh-primary), transparent 82%) !important;\r
    transform: none !important;\r
}\r
\r
.chatgpt-helper-export-grid .menu-item-icon {\r
    width: 24px !important;\r
    height: 24px !important;\r
    display: flex !important;\r
    align-items: center !important;\r
    justify-content: center !important;\r
    flex: 0 0 24px !important;\r
    color: color-mix(in srgb, var(--gh-primary), var(--gh-text-secondary) 34%) !important;\r
}\r
\r
.chatgpt-helper-export-grid .menu-item-icon svg,\r
.chatgpt-helper-export-grid .menu-item > svg {\r
    width: 17px !important;\r
    height: 17px !important;\r
    color: currentColor !important;\r
    flex: 0 0 auto !important;\r
}\r
\r
.chatgpt-helper-export-grid .menu-item-label {\r
    min-width: 0 !important;\r
    flex: 1 1 auto !important;\r
    overflow: hidden !important;\r
    text-overflow: ellipsis !important;\r
    white-space: nowrap !important;\r
    color: var(--gh-text) !important;\r
    font-size: 12.8px !important;\r
    font-weight: 600 !important;\r
    line-height: 1.3 !important;\r
}\r
\r
/* \u5BFC\u51FA\u6A21\u5757\uFF1A\u7981\u6B62\u6A2A\u5411\u6EA2\u51FA\uFF0C\u4E0E\u9762\u677F\u5185\u5BB9\u5BF9\u9F50 */\r
.chatgpt-helper-export-grid,\r
.chatgpt-helper-export-host,\r
.chatgpt-helper-export-container {\r
    overflow-x: hidden !important;\r
    max-width: 100% !important;\r
}\r
\r
.scroll-nav-container,\r
body[data-gh-mode="dark"] .scroll-nav-container {\r
    gap: 8px;\r
    padding: 10px 12px;\r
    background: var(--gh-panel-surface) !important;\r
    border-top: 1px solid var(--gh-panel-line) !important;\r
}\r
\r
.scroll-nav-btn {\r
    min-height: 36px;\r
    padding: 8px 10px;\r
    font-weight: 700;\r
    gap: 6px;\r
}\r
\r
.scroll-nav-btn[style*="opacity: 0.4"],\r
.chatgpt-helper-quick-btn.disabled,\r
.chatgpt-helper-quick-btn[disabled],\r
.prompt-panel-btn[disabled] {\r
    opacity: 0.38 !important;\r
    cursor: default !important;\r
    box-shadow: none !important;\r
}\r
\r
.scroll-nav-btn[style*="opacity: 0.4"]:hover,\r
.chatgpt-helper-quick-btn.disabled:hover,\r
.chatgpt-helper-quick-btn[disabled]:hover,\r
.prompt-panel-btn[disabled]:hover {\r
    transform: none !important;\r
    border-color: var(--gh-control-border) !important;\r
    background: var(--gh-control-bg) !important;\r
}\r
\r
.chatgpt-helper-quick-buttons:not(.minimized),\r
body[data-gh-mode="dark"] .chatgpt-helper-quick-buttons:not(.minimized) {\r
    gap: 8px;\r
    padding: 7px;\r
    background: color-mix(in srgb, var(--gh-panel-surface), transparent 8%) !important;\r
    border: 1px solid var(--gh-panel-line) !important;\r
    border-radius: 16px !important;\r
    box-shadow: var(--gh-panel-elevated-shadow) !important;\r
    backdrop-filter: blur(18px) saturate(1.04);\r
    -webkit-backdrop-filter: blur(18px) saturate(1.04);\r
}\r
\r
.chatgpt-helper-btn-divider {\r
    height: 1px;\r
    margin: 2px 6px;\r
    background: var(--gh-panel-muted-line) !important;\r
}\r
\r
.chatgpt-helper-prompt-actions .delete-btn:hover,\r
.chatgpt-helper-folder-delete-btn:hover,\r
.chatgpt-helper-batch-toolbar-btn.danger:hover {\r
    color: var(--gh-danger) !important;\r
    border-color: color-mix(in srgb, var(--gh-danger), transparent 28%) !important;\r
    background: color-mix(in srgb, var(--gh-danger), transparent 90%) !important;\r
}\r
\r
.chatgpt-helper-prompt-toolbar {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    padding: 10px 12px 9px;\r
    background: var(--gh-panel-subtle) !important;\r
    border-bottom: 1px solid var(--gh-panel-line) !important;\r
    box-shadow: inset 0 -1px 0 color-mix(in srgb, var(--gh-panel-line), transparent 58%);\r
    flex: 0 0 auto;\r
}\r
\r
:root[data-gh-bg-enabled="true"] .chatgpt-helper-prompt-toolbar {\r
    backdrop-filter: blur(var(--gh-panel-blur)) saturate(1.03);\r
    -webkit-backdrop-filter: blur(var(--gh-panel-blur)) saturate(1.03);\r
}\r
\r
/* \u6781\u7A84\u9762\u677F\uFF1A\u9690\u85CF\u201C\u6DFB\u52A0\u65B0\u63D0\u793A\u8BCD\u201D\u6309\u94AE\uFF0C\u53EA\u4FDD\u7559\u641C\u7D22\u6846\uFF1B\u5361\u7247\u7F16\u8F91/\u5220\u9664\u6309\u94AE\u4E00\u5E76\u9690\u85CF\uFF0C\r
   \u5E76\u56DE\u6536\u4E3A\u6309\u94AE\u9884\u7559\u7684\u53F3\u4FA7\u7A7A\u95F4\uFF0C\u8BA9\u6807\u9898/\u6B63\u6587\u5360\u6EE1\u6574\u884C */\r
.chatgpt-helper-content-panel.compact .chatgpt-helper-add-btn,\r
.chatgpt-helper-content-panel.compact .chatgpt-helper-prompt-actions {\r
    display: none;\r
}\r
\r
.chatgpt-helper-content-panel.compact .chatgpt-helper-prompt-content-wrapper {\r
    padding-right: 0 !important;\r
}\r
\r
.chatgpt-helper-prompt-search-bar {\r
    position: relative;\r
    flex: 1 1 auto;\r
    min-width: 0;\r
    padding: 0 !important;\r
    border: 0 !important;\r
    background: transparent !important;\r
    box-shadow: none !important;\r
}\r
\r
.chatgpt-helper-prompt-search-icon {\r
    position: absolute;\r
    left: 12px;\r
    top: 50%;\r
    transform: translateY(-50%);\r
    color: var(--gh-text-secondary);\r
    pointer-events: none;\r
    opacity: 0.72;\r
    z-index: 1;\r
}\r
\r
.chatgpt-helper-prompt-search-bar .chatgpt-helper-search-input {\r
    padding-left: 34px !important;\r
    padding-right: 10px !important;\r
    min-height: 32px !important;\r
    font-size: 13px !important;\r
}\r
\r
.chatgpt-helper-add-btn-compact {\r
    width: auto !important;\r
    min-width: 38px;\r
    max-width: 124px;\r
    min-height: 36px !important;\r
    margin: 0 !important;\r
    padding: 0 11px !important;\r
    flex: 0 0 auto;\r
    border-radius: var(--gh-control-radius) !important;\r
    gap: 6px;\r
    overflow: hidden;\r
    font-size: 12.5px !important;\r
    font-weight: 720 !important;\r
}\r
\r
.chatgpt-helper-add-btn-compact span {\r
    min-width: 0;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.chatgpt-helper-prompt-categories {\r
    padding: 7px 12px 8px !important;\r
    gap: 5px !important;\r
    align-items: center;\r
    flex-wrap: nowrap !important;\r
    overflow-x: auto;\r
    overflow-y: hidden;\r
    scrollbar-width: none;\r
}\r
\r
.chatgpt-helper-prompt-categories::-webkit-scrollbar {\r
    display: none;\r
}\r
\r
.chatgpt-helper-category-tag {\r
    font: inherit;\r
    appearance: none;\r
    -webkit-appearance: none;\r
    text-align: center;\r
    white-space: nowrap;\r
    flex: 0 0 auto;\r
}\r
\r
.chatgpt-helper-prompt-categories .chatgpt-helper-category-tag {\r
    min-height: 23px !important;\r
    padding: 0 8px !important;\r
    border-radius: 999px !important;\r
    font-size: 11.5px !important;\r
    font-weight: 650 !important;\r
    line-height: 1 !important;\r
    letter-spacing: 0 !important;\r
    box-shadow: none !important;\r
}\r
\r
.chatgpt-helper-prompt-categories .chatgpt-helper-category-tag.active,\r
body[data-gh-mode="dark"] .chatgpt-helper-prompt-categories .chatgpt-helper-category-tag.active {\r
    box-shadow: 0 3px 10px color-mix(in srgb, var(--gh-primary), transparent 84%) !important;\r
}\r
\r
.chatgpt-helper-prompt-list {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 7px;\r
    padding: 9px 10px 16px !important;\r
}\r
\r
.chatgpt-helper-prompt-item {\r
    min-height: 68px;\r
    margin-bottom: 0 !important;\r
    padding: 10px 10px 10px 34px !important;\r
    overflow: hidden;\r
    isolation: isolate;\r
}\r
\r
.chatgpt-helper-prompt-item::before {\r
    content: '';\r
    position: absolute;\r
    left: 0;\r
    top: 10px;\r
    bottom: 10px;\r
    width: 3px;\r
    border-radius: 0 999px 999px 0;\r
    background: transparent;\r
    transition: background 0.16s var(--gh-fast-ease), opacity 0.16s var(--gh-fast-ease);\r
    opacity: 0;\r
}\r
\r
.chatgpt-helper-prompt-item:hover::before {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 46%);\r
    opacity: 1;\r
}\r
\r
.chatgpt-helper-prompt-item.selected::before {\r
    background: var(--gh-primary);\r
    opacity: 1;\r
}\r
\r
.chatgpt-helper-prompt-content-wrapper {\r
    min-width: 0;\r
    margin-left: 0 !important;\r
    padding-right: 56px !important;\r
    position: relative;\r
}\r
\r
.chatgpt-helper-prompt-item-header {\r
    display: flex;\r
    align-items: center;\r
    gap: 7px;\r
    min-width: 0;\r
    margin-bottom: 4px;\r
}\r
\r
.chatgpt-helper-prompt-title {\r
    flex: 1 1 auto;\r
    min-width: 0;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
    font-size: 13px !important;\r
    font-weight: 710 !important;\r
    line-height: 1.3;\r
}\r
\r
.chatgpt-helper-prompt-category-pill {\r
    max-width: 104px;\r
    min-height: 20px;\r
    padding: 0 6px;\r
    border-radius: 999px;\r
    border: 1px solid color-mix(in srgb, var(--gh-primary), transparent 70%);\r
    background: color-mix(in srgb, var(--gh-primary), transparent 90%);\r
    color: color-mix(in srgb, var(--gh-primary), var(--gh-text) 28%);\r
    font: inherit;\r
    font-size: 10.5px;\r
    font-weight: 700;\r
    line-height: 1;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
    cursor: pointer;\r
    flex: 0 1 auto;\r
}\r
\r
.chatgpt-helper-prompt-category-pill:hover {\r
    background: color-mix(in srgb, var(--gh-primary), transparent 82%);\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 48%);\r
}\r
\r
.chatgpt-helper-prompt-content {\r
    display: -webkit-box;\r
    -webkit-line-clamp: 2;\r
    -webkit-box-orient: vertical;\r
    overflow: hidden;\r
    white-space: normal !important;\r
    text-overflow: clip !important;\r
    font-size: 12px !important;\r
    line-height: 1.42 !important;\r
}\r
\r
.chatgpt-helper-prompt-actions {\r
    top: -1px !important;\r
    right: 0 !important;\r
    gap: 5px !important;\r
    opacity: 0.72;\r
    transition: opacity 0.16s var(--gh-fast-ease), transform 0.16s var(--gh-fast-ease);\r
}\r
\r
.chatgpt-helper-prompt-item:hover .chatgpt-helper-prompt-actions,\r
.chatgpt-helper-prompt-item:focus-within .chatgpt-helper-prompt-actions {\r
    opacity: 1;\r
    transform: translateY(-1px);\r
}\r
\r
.chatgpt-helper-prompt-actions button {\r
    width: 26px !important;\r
    height: 26px !important;\r
    border-radius: 7px !important;\r
    background: color-mix(in srgb, var(--gh-panel-card), transparent 10%) !important;\r
    border: 1px solid var(--gh-panel-line) !important;\r
    color: var(--gh-text-secondary) !important;\r
    box-shadow: none !important;\r
}\r
\r
.chatgpt-helper-prompt-actions .edit-btn:hover {\r
    color: var(--gh-primary) !important;\r
    border-color: color-mix(in srgb, var(--gh-primary), transparent 38%) !important;\r
    background: color-mix(in srgb, var(--gh-primary), transparent 90%) !important;\r
}\r
\r
.chatgpt-helper-prompt-drag-handle {\r
    left: 8px !important;\r
    width: 18px !important;\r
    opacity: 0.28;\r
}\r
\r
.chatgpt-helper-prompt-item:hover .chatgpt-helper-prompt-drag-handle,\r
.chatgpt-helper-prompt-item:focus-within .chatgpt-helper-prompt-drag-handle {\r
    opacity: 0.86;\r
}\r
\r
.chatgpt-helper-prompt-empty {\r
    margin: 6px 0;\r
    padding: 28px 18px !important;\r
    min-height: 210px;\r
    display: flex;\r
    flex-direction: column;\r
    align-items: center;\r
    justify-content: center;\r
    gap: 9px;\r
    text-align: center;\r
}\r
\r
.chatgpt-helper-prompt-empty-icon {\r
    color: color-mix(in srgb, var(--gh-primary), var(--gh-text-secondary) 34%);\r
    opacity: 0.86;\r
}\r
\r
.chatgpt-helper-prompt-empty-title {\r
    color: var(--gh-text);\r
    font-size: 14px;\r
    font-weight: 750;\r
    line-height: 1.3;\r
}\r
\r
.chatgpt-helper-prompt-empty-desc {\r
    max-width: 220px;\r
    color: var(--gh-text-secondary);\r
    font-size: 12.5px;\r
    line-height: 1.45;\r
}\r
\r
.chatgpt-helper-empty-add-btn {\r
    width: auto !important;\r
    min-height: 34px !important;\r
    margin: 6px 0 0 !important;\r
    padding: 0 12px !important;\r
    border-radius: var(--gh-control-radius) !important;\r
}\r
\r
#chatgpt-helper-right button:focus-visible,\r
#chatgpt-helper-right input:focus-visible,\r
#chatgpt-helper-right textarea:focus-visible,\r
#chatgpt-helper-right select:focus-visible,\r
.chatgpt-helper-quick-btn:focus-visible {\r
    outline: 2px solid var(--gh-focus-ring) !important;\r
    outline-offset: 2px;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
    #chatgpt-helper-right,\r
    #chatgpt-helper-right *,\r
    .chatgpt-helper-quick-buttons,\r
    .chatgpt-helper-quick-buttons * {\r
        transition-duration: 0.01ms !important;\r
        animation-duration: 0.01ms !important;\r
    }\r
}\r
\r
/* ==================== \u63D0\u793A\u8BCD\u6392\u5E8F\u9009\u62E9\u5668\uFF08\u7D27\u51D1\u7248\uFF09 ==================== */\r
.chatgpt-helper-prompt-sort-select {\r
    min-width: 0;\r
    flex: 0 0 auto;\r
    font-size: 12px;\r
}\r
\r
.chatgpt-helper-prompt-sort-select .chatgpt-helper-custom-select-trigger {\r
    min-height: 30px;\r
    padding: 4px 8px;\r
    gap: 6px;\r
    font-size: 12px;\r
    border-radius: 7px;\r
}\r
\r
.chatgpt-helper-prompt-sort-select .chatgpt-helper-custom-select-value {\r
    white-space: nowrap;\r
}\r
\r
.chatgpt-helper-prompt-sort-select .chatgpt-helper-custom-select-menu {\r
    position: absolute;\r
    min-width: 128px;\r
    width: auto;\r
    z-index: 10030;\r
}\r
\r
.chatgpt-helper-prompt-sort-select.open .chatgpt-helper-custom-select-menu {\r
    display: block;\r
    position: absolute;\r
    margin-top: 0;\r
}\r
\r
/* \u6781\u7A84\u9762\u677F\u9690\u85CF\u6392\u5E8F\u9009\u62E9\u5668 */\r
.chatgpt-helper-content-panel.compact .chatgpt-helper-prompt-sort-select {\r
    display: none;\r
}\r
\r
/* ==================== \u63D0\u793A\u8BCD\u53D8\u91CF\u586B\u5199\u5BF9\u8BDD\u6846 ==================== */\r
.chatgpt-helper-prompt-variables-prompt-name {\r
    font-size: 12px;\r
    color: var(--gh-text-secondary, #6b7280);\r
    margin: -6px 0 4px;\r
}\r
\r
.chatgpt-helper-prompt-variables-desc {\r
    font-size: 12.5px;\r
    color: var(--gh-text-secondary, #6b7280);\r
    margin-bottom: 12px;\r
}\r
\r
.chatgpt-helper-prompt-variables-row {\r
    display: flex;\r
    align-items: center;\r
    gap: 10px;\r
    margin-bottom: 10px;\r
}\r
\r
.chatgpt-helper-prompt-variables-label {\r
    flex: 0 0 auto;\r
    min-width: 96px;\r
    max-width: 42%;\r
    font-size: 12.5px;\r
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
    color: var(--gh-text, #111827);\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.chatgpt-helper-prompt-variables-row input {\r
    flex: 1 1 auto;\r
    min-width: 0;\r
}\r
\r
/* ==================== \u8F93\u5165\u6846 / \u5FEB\u901F\u5524\u8D77\u83DC\u5355\uFF08\u9875\u9762\u7EA7\u6D6E\u52A8\uFF09 ==================== */\r
.gh-quick-menu {\r
    position: fixed;\r
    z-index: 2147483000;\r
    opacity: 1 !important;\r
    backdrop-filter: none !important;\r
    -webkit-backdrop-filter: none !important;\r
    min-width: 280px;\r
    max-width: 380px;\r
    display: none;\r
    flex-direction: column;\r
    padding: 5px;\r
    border-radius: 12px;\r
    /* \u6E10\u53D8\u5F62\u5F0F\u7684\u7EAF\u8272\u80CC\u666F\uFF1A\u4E0D\u4F1A\u88AB\u58C1\u7EB8\u900F\u660E\u5316\u89C4\u5219\uFF08\u4EC5\u6E05 background-color\uFF09\u6D17\u6389 */\r
    background: linear-gradient(#ffffff, #ffffff) !important;\r
    border: 1px solid rgba(15, 23, 42, 0.12);\r
    box-shadow: 0 18px 42px rgba(15, 23, 42, 0.20);\r
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;\r
}\r
\r
body[data-gh-mode="dark"] .gh-quick-menu,\r
:root[data-gh-mode="dark"] .gh-quick-menu,\r
body.dark .gh-quick-menu {\r
    background: linear-gradient(#26272a, #26272a) !important;\r
    border-color: rgba(255, 255, 255, 0.14);\r
    box-shadow: 0 20px 48px rgba(0, 0, 0, 0.55);\r
}\r
\r
.gh-quick-menu.open {\r
    display: flex;\r
}\r
\r
.gh-quick-menu-list {\r
    max-height: 276px;\r
    overflow-y: auto;\r
}\r
\r
.gh-quick-menu-item {\r
    display: flex;\r
    align-items: center;\r
    gap: 9px;\r
    padding: 7px 9px;\r
    border-radius: 8px;\r
    cursor: pointer;\r
}\r
\r
.gh-quick-menu-item.active {\r
    background: rgba(59, 130, 246, 0.12);\r
}\r
\r
body[data-gh-mode="dark"] .gh-quick-menu-item.active,\r
:root[data-gh-mode="dark"] .gh-quick-menu-item.active,\r
body.dark .gh-quick-menu-item.active {\r
    background: rgba(255, 255, 255, 0.10);\r
}\r
\r
.gh-quick-menu-item-icon {\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    width: 22px;\r
    height: 22px;\r
    border-radius: 6px;\r
    background: rgba(15, 23, 42, 0.06);\r
    color: #334155;\r
    flex: 0 0 auto;\r
}\r
\r
body[data-gh-mode="dark"] .gh-quick-menu-item-icon,\r
:root[data-gh-mode="dark"] .gh-quick-menu-item-icon,\r
body.dark .gh-quick-menu-item-icon {\r
    background: rgba(255, 255, 255, 0.07);\r
    color: #cbd5e1;\r
}\r
\r
.gh-quick-menu-item-main {\r
    flex: 1 1 auto;\r
    min-width: 0;\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    gap: 8px;\r
}\r
\r
.gh-quick-menu-item-title {\r
    font-size: 13px;\r
    font-weight: 500;\r
    color: #0f172a;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
body[data-gh-mode="dark"] .gh-quick-menu-item-title,\r
:root[data-gh-mode="dark"] .gh-quick-menu-item-title,\r
body.dark .gh-quick-menu-item-title {\r
    color: #ececf1;\r
}\r
\r
.gh-quick-menu-item-meta {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 6px;\r
    flex: 0 0 auto;\r
}\r
\r
.gh-quick-menu-item-category {\r
    font-size: 11px;\r
    padding: 1px 7px;\r
    border-radius: 999px;\r
    background: rgba(59, 130, 246, 0.10);\r
    color: #2563eb;\r
}\r
\r
body[data-gh-mode="dark"] .gh-quick-menu-item-category,\r
:root[data-gh-mode="dark"] .gh-quick-menu-item-category,\r
body.dark .gh-quick-menu-item-category {\r
    background: rgba(255, 255, 255, 0.08);\r
    color: #93c5fd;\r
}\r
\r
.gh-quick-menu-item-vars {\r
    font-size: 11px;\r
    color: #9ca3af;\r
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
}\r
\r
.gh-quick-menu-empty {\r
    padding: 14px 10px;\r
    font-size: 12.5px;\r
    color: #6b7280;\r
    text-align: center;\r
}\r
\r
body[data-gh-mode="dark"] .gh-quick-menu-empty,\r
:root[data-gh-mode="dark"] .gh-quick-menu-empty,\r
body.dark .gh-quick-menu-empty {\r
    color: #9ca3af;\r
}\r
\r
.gh-quick-menu-hint {\r
    padding: 6px 8px 3px;\r
    border-top: 1px solid rgba(15, 23, 42, 0.08);\r
    font-size: 11px;\r
    color: #9ca3af;\r
    white-space: nowrap;\r
}\r
\r
body[data-gh-mode="dark"] .gh-quick-menu-hint,\r
:root[data-gh-mode="dark"] .gh-quick-menu-hint,\r
body.dark .gh-quick-menu-hint {\r
    border-top-color: rgba(255, 255, 255, 0.08);\r
}\r
\r
/* ==================== \u591A\u9009\u6D88\u606F\u5BFC\u51FA\uFF08\u9875\u9762\u7EA7\u6D6E\u52A8\uFF09 ==================== */\r
.gh-msg-select-turn {\r
    position: relative;\r
}\r
\r
.gh-msg-select-check {\r
    position: absolute;\r
    top: 10px;\r
    right: 10px;\r
    z-index: 30;\r
    width: 22px;\r
    height: 22px;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    padding: 0;\r
    border-radius: 999px;\r
    border: 1.5px solid rgba(15, 23, 42, 0.22);\r
    background: rgba(255, 255, 255, 0.86);\r
    color: transparent;\r
    cursor: pointer;\r
    opacity: 0;\r
    transition: opacity 0.12s ease, background 0.12s ease, border-color 0.12s ease;\r
}\r
\r
.gh-msg-select-turn:hover .gh-msg-select-check,\r
.gh-msg-select-check.checked,\r
.gh-msg-select-check:focus-visible {\r
    opacity: 1;\r
}\r
\r
body[data-gh-mode="dark"] .gh-msg-select-check,\r
:root[data-gh-mode="dark"] .gh-msg-select-check,\r
body.dark .gh-msg-select-check {\r
    border-color: rgba(255, 255, 255, 0.30);\r
    background: rgba(32, 33, 35, 0.88);\r
}\r
\r
.gh-msg-select-check.checked {\r
    border-color: #10b981;\r
    background: #10b981;\r
    color: #ffffff;\r
}\r
\r
.gh-msg-select-turn.gh-msg-selected > .gh-msg-select-check {\r
    opacity: 1;\r
}\r
\r
.gh-msg-select-toolbar {\r
    position: fixed;\r
    left: 50%;\r
    transform: translateX(-50%) translateY(12px);\r
    bottom: 132px;\r
    z-index: 2147483000;\r
    opacity: 1 !important;\r
    backdrop-filter: none !important;\r
    -webkit-backdrop-filter: none !important;\r
    display: none;\r
    align-items: center;\r
    gap: 8px;\r
    padding: 8px 10px;\r
    border-radius: 14px;\r
    background: linear-gradient(rgba(255, 255, 255, 0.97), rgba(255, 255, 255, 0.97)) !important;\r
    border: 1px solid rgba(15, 23, 42, 0.10);\r
    box-shadow: 0 16px 44px rgba(15, 23, 42, 0.24);\r
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;\r
    opacity: 0;\r
    transition: opacity 0.16s ease, transform 0.16s ease;\r
}\r
\r
body[data-gh-mode="dark"] .gh-msg-select-toolbar,\r
:root[data-gh-mode="dark"] .gh-msg-select-toolbar,\r
body.dark .gh-msg-select-toolbar {\r
    background: linear-gradient(rgba(32, 33, 35, 0.97), rgba(32, 33, 35, 0.97)) !important;\r
    border-color: rgba(255, 255, 255, 0.12);\r
    box-shadow: 0 18px 48px rgba(0, 0, 0, 0.55);\r
}\r
\r
.gh-msg-select-toolbar.open {\r
    display: flex;\r
    opacity: 1;\r
    transform: translateX(-50%) translateY(0);\r
}\r
\r
.gh-msg-select-toolbar-count {\r
    font-size: 12.5px;\r
    font-weight: 600;\r
    color: #0f172a;\r
    padding: 0 4px 0 6px;\r
    white-space: nowrap;\r
}\r
\r
body[data-gh-mode="dark"] .gh-msg-select-toolbar-count,\r
:root[data-gh-mode="dark"] .gh-msg-select-toolbar-count,\r
body.dark .gh-msg-select-toolbar-count {\r
    color: #ececf1;\r
}\r
\r
.gh-msg-select-toolbar-btn {\r
    font-size: 12px;\r
    padding: 5px 10px;\r
    border-radius: 8px;\r
    border: 1px solid rgba(59, 130, 246, 0.35);\r
    background: rgba(59, 130, 246, 0.10);\r
    color: #2563eb;\r
    cursor: pointer;\r
    white-space: nowrap;\r
    transition: background 0.12s ease;\r
}\r
\r
.gh-msg-select-toolbar-btn:hover {\r
    background: rgba(59, 130, 246, 0.20);\r
}\r
\r
.gh-msg-select-toolbar-btn.secondary {\r
    border-color: rgba(15, 23, 42, 0.16);\r
    background: rgba(15, 23, 42, 0.05);\r
    color: #475569;\r
}\r
\r
.gh-msg-select-toolbar-btn.secondary:hover {\r
    background: rgba(15, 23, 42, 0.10);\r
}\r
\r
body[data-gh-mode="dark"] .gh-msg-select-toolbar-btn,\r
:root[data-gh-mode="dark"] .gh-msg-select-toolbar-btn {\r
    border-color: rgba(147, 197, 253, 0.35);\r
    background: rgba(59, 130, 246, 0.16);\r
    color: #93c5fd;\r
}\r
\r
body[data-gh-mode="dark"] .gh-msg-select-toolbar-btn:hover,\r
:root[data-gh-mode="dark"] .gh-msg-select-toolbar-btn:hover {\r
    background: rgba(59, 130, 246, 0.28);\r
}\r
\r
body[data-gh-mode="dark"] .gh-msg-select-toolbar-btn.secondary,\r
:root[data-gh-mode="dark"] .gh-msg-select-toolbar-btn.secondary {\r
    border-color: rgba(255, 255, 255, 0.16);\r
    background: rgba(255, 255, 255, 0.06);\r
    color: #cbd5e1;\r
}\r
\r
body[data-gh-mode="dark"] .gh-msg-select-toolbar-btn.secondary:hover,\r
:root[data-gh-mode="dark"] .gh-msg-select-toolbar-btn.secondary:hover {\r
    background: rgba(255, 255, 255, 0.12);\r
}\r
\r
.gh-msg-select-toolbar-close {\r
    width: 24px;\r
    height: 24px;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    border-radius: 999px;\r
    border: 0;\r
    background: transparent;\r
    color: #6b7280;\r
    cursor: pointer;\r
}\r
\r
.gh-msg-select-toolbar-close:hover {\r
    background: rgba(15, 23, 42, 0.08);\r
    color: #0f172a;\r
}\r
\r
body[data-gh-mode="dark"] .gh-msg-select-toolbar-close,\r
:root[data-gh-mode="dark"] .gh-msg-select-toolbar-close {\r
    color: #9ca3af;\r
}\r
\r
body[data-gh-mode="dark"] .gh-msg-select-toolbar-close:hover,\r
:root[data-gh-mode="dark"] .gh-msg-select-toolbar-close:hover {\r
    background: rgba(255, 255, 255, 0.10);\r
    color: #ececf1;\r
}\r
\r
/* ==================== \u5BFC\u51FA\u5F15\u64CE\u6309\u9700\u52A0\u8F7D\u72B6\u6001 ==================== */\r
.chatgpt-helper-export-engine-loading {\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    gap: 8px;\r
    min-height: 120px;\r
    font-size: 13px;\r
    color: var(--gh-text-secondary, #6b7280);\r
}\r
\r
.chatgpt-helper-export-engine-loading::before {\r
    content: '';\r
    width: 14px;\r
    height: 14px;\r
    border-radius: 999px;\r
    border: 2px solid var(--gh-panel-muted-line, rgba(0, 0, 0, 0.12));\r
    border-top-color: var(--gh-primary, #3b82f6);\r
    animation: gh-export-engine-spin 0.8s linear infinite;\r
}\r
\r
@keyframes gh-export-engine-spin {\r
    to { transform: rotate(360deg); }\r
}\r
\r
.chatgpt-helper-export-engine-error {\r
    padding: 14px 12px;\r
    font-size: 13px;\r
    color: var(--gh-text-secondary, #6b7280);\r
}\r
\r
/* \u54CD\u5E94\u5F0F\u8C03\u6574\u4E2D\u680F - \u901A\u8FC7 JS \u52A8\u6001\u66F4\u65B0 */\r
\r
.chatgpt-helper-about-avatar { width:64px; height:64px; overflow:hidden; }\r
.chatgpt-helper-about-avatar img { display:block; width:100%; height:100%; object-fit:cover; }\r
`,$n={createStyles(){const t=document.documentElement,e=getComputedStyle(document.body).fontFamily.trim();e&&!/[;{}]/.test(e)&&t.style.setProperty("--gh-font-family",e),t.style.setProperty("--gh-panel-width",this.settings.panelWidth+"px");let r=document.getElementById("chatgpt-helper-styles");r||(r=document.createElement("style"),r.id="chatgpt-helper-styles",document.head.appendChild(r)),r.textContent!==Br&&(r.textContent=Br)}},Un={createLayout(){this.panel=document.getElementById("chatgpt-helper-right"),this.panel||(this.panel=d("div",{id:"chatgpt-helper-right",className:this.isCollapsed?"collapsed":""}),document.body.appendChild(this.panel)),this.initResizeHandle(),this.adjustChatGPTLayout()},adjustChatGPTLayout(){const t=()=>{const e=this.isCollapsed||window.innerWidth<768?0:this.settings.panelWidth;try{document.documentElement.style.setProperty("--gh-panel-margin-right",`${e}px`)}catch{}let r=document.getElementById("chatgpt-helper-layout-style");r||(r=document.createElement("style"),r.id="chatgpt-helper-layout-style",r.textContent=`
                    /* \u53EA\u8C03\u6574\u4E3B\u5BB9\u5668\u7684\u53F3\u8FB9\u8DDD\uFF0C\u4E3A\u53F3\u4FA7\u9762\u677F\u7559\u51FA\u7A7A\u95F4\uFF08\u7531 CSS \u53D8\u91CF\u9A71\u52A8\uFF09 */
                    main,
                    [role="main"] {
                        margin-right: var(--gh-panel-margin-right, 0px) !important;
                        transition: margin-right 0.3s ease !important;
                    }

                    /* \u786E\u4FDD\u9875\u9762\u4E0D\u6A2A\u5411\u6EDA\u52A8 */
                    body {
                        overflow-x: hidden !important;
                    }
                `,document.head.appendChild(r))};t(),this.updateLayout=t},initResizeHandle(){if(!this.panel)return;this.resizeHandleCleanup?.();const t=this.panel;let e=t.querySelector("#chatgpt-helper-resize-handle");e||(e=document.createElement("div"),e.id="chatgpt-helper-resize-handle",t.appendChild(e));const r=Ke-56,n=x=>Math.max(Ke,Math.min(dt,x));let a=!1,o=0,i=0,s=0,l=0,h=null,p="",c=0;const u=()=>i+o-l,g=x=>{this.settings.panelWidth=x,t.style.width=`${x}px`},k=(x=!0,I=!1)=>{a&&(a=!1,h!==null&&cancelAnimationFrame(h),h=null,document.removeEventListener("mousemove",b),document.removeEventListener("mouseup",T),window.removeEventListener("blur",y),document.body.style.userSelect=p,document.body.classList.remove("gh-resizing"),t.classList.remove("gh-resizing"),x&&(g(I?s:n(u())),I&&!this.isCollapsed?this.toggleCollapse():(this.updateLayout?.(),this.saveSettings())))},b=x=>{if(a){if(x.buttons===0){k();return}if(l=x.clientX,u()<r){k(!0,!0);return}h===null&&(h=requestAnimationFrame(()=>{if(h=null,!a)return;g(n(u()));const I=performance.now();I-c>=50&&(c=I,this.updateLayout?.())}))}},T=x=>{x.button!==0||!a||(l=x.clientX,k(!0,u()<r))},y=()=>k(),M=x=>{x.button!==0||this.isCollapsed||this.destroyed||a||(x.preventDefault(),o=l=x.clientX,i=t.getBoundingClientRect().width||this.settings.panelWidth,s=n(this.settings.panelWidth||i),p=document.body.style.userSelect,a=!0,document.body.style.userSelect="none",document.body.classList.add("gh-resizing"),t.classList.add("gh-resizing"),c=-1/0,document.addEventListener("mousemove",b),document.addEventListener("mouseup",T),window.addEventListener("blur",y))};e.addEventListener("mousedown",M),this.resizeHandleCleanup=()=>{k(!1),e.removeEventListener("mousedown",M)},!this.resizeHandleScopeBound&&this.scope&&(this.resizeHandleScopeBound=!0,this.scope.cleanups.push(()=>this.resizeHandleCleanup?.()))},initTabResponsiveSpacing(t){if(!t)return;this.tabSpacingObserver&&(this.tabSpacingObserver.disconnect(),this.tabSpacingObserver=null),this.panelSpacingObserver&&(this.panelSpacingObserver.disconnect(),this.panelSpacingObserver=null);const e=()=>{const a=t.getBoundingClientRect().width;if(t.classList.toggle("icons-only",a<300),a<300){const o=Math.max(.3,(a-200)/100);t.style.setProperty("--tab-padding-h",`${Math.max(4,8*o)}px`),t.style.setProperty("--tab-padding-v",`${Math.max(5,7*o)}px`),t.style.setProperty("--tab-gap",`${Math.max(2,5*o)}px`),t.style.setProperty("--tab-margin","0px")}else if(a<400){const o=.75+(a-300)/400;t.style.setProperty("--tab-padding-h",`${4*o}px`),t.style.setProperty("--tab-padding-v",`${7*o}px`),t.style.setProperty("--tab-gap",`${5*o}px`),t.style.setProperty("--tab-margin","0px")}else t.style.setProperty("--tab-padding-h","8px"),t.style.setProperty("--tab-padding-v","7px"),t.style.setProperty("--tab-gap","5px"),t.style.setProperty("--tab-margin","0px")};e();let r=null;const n=()=>{r||(r=requestAnimationFrame(()=>{r=null,e()}))};this.tabSpacingObserver=new ResizeObserver(()=>{n()}),this.tabSpacingObserver.observe(t),this.panel&&(this.panelSpacingObserver=new ResizeObserver(()=>{n()}),this.panelSpacingObserver.observe(this.panel))},initHeaderResponsiveSpacing(t){if(!t)return;this.headerSpacingObserver&&(this.headerSpacingObserver.disconnect(),this.headerSpacingObserver=null);const e=()=>{try{const a=t.getBoundingClientRect().width,o=a<318;t.classList.toggle("gh-compact",o),a<270?(t.style.setProperty("--gh-header-btn-size","22px"),t.style.setProperty("--gh-header-controls-gap","2px"),t.style.setProperty("--gh-header-padding-h","8px"),t.style.setProperty("--gh-header-padding-v","9px"),t.style.setProperty("--gh-header-btn-font-size","12px")):a<348?(t.style.setProperty("--gh-header-btn-size","24px"),t.style.setProperty("--gh-header-controls-gap","2px"),t.style.setProperty("--gh-header-padding-h","10px"),t.style.setProperty("--gh-header-padding-v","10px"),t.style.setProperty("--gh-header-btn-font-size","13px")):a<404?(t.style.setProperty("--gh-header-btn-size","26px"),t.style.setProperty("--gh-header-controls-gap","3px"),t.style.setProperty("--gh-header-padding-h","12px"),t.style.setProperty("--gh-header-padding-v","11px"),t.style.setProperty("--gh-header-btn-font-size","13px")):(t.style.removeProperty("--gh-header-btn-size"),t.style.removeProperty("--gh-header-controls-gap"),t.style.removeProperty("--gh-header-padding-h"),t.style.removeProperty("--gh-header-padding-v"),t.style.removeProperty("--gh-header-btn-font-size"))}catch{}};e();let r=null;const n=()=>{r||(r=requestAnimationFrame(()=>{r=null,e()}))};this.headerSpacingObserver=new ResizeObserver(()=>n()),this.headerSpacingObserver.observe(t)},initScrollNavResponsive(t){if(!t)return;this.scrollNavObserver&&(this.scrollNavObserver.disconnect(),this.scrollNavObserver=null);const e=()=>{const a=t.getBoundingClientRect().width;t.classList.toggle("icons-only",a<250)};e();let r=null;const n=()=>{r||(r=requestAnimationFrame(()=>{r=null,e()}))};this.scrollNavObserver=new ResizeObserver(()=>n()),this.scrollNavObserver.observe(t)},initPromptsResponsive(t){if(!t)return;this.promptsResponsiveObserver&&(this.promptsResponsiveObserver.disconnect(),this.promptsResponsiveObserver=null);const e=()=>{const a=t.getBoundingClientRect().width;t.classList.toggle("compact",a<300)};e();let r=null;const n=()=>{r||(r=requestAnimationFrame(()=>{r=null,e()}))};this.promptsResponsiveObserver=new ResizeObserver(()=>n()),this.promptsResponsiveObserver.observe(t)},updateCollapseButtonState(){const t=document.getElementById("chatgpt-helper-collapse-btn");if(!t)return;const e=this.isCollapsed?this.t("expand"):this.t("collapse");ke(t,this.isCollapsed?"panelExpand":"panelCollapse",{size:16}),t.title=e,t.setAttribute("aria-label",e)},getTabOrder(){const t=["prompts","outline","conversations","export"],e=Array.isArray(this.settings.tabOrder)&&this.settings.tabOrder.length>0?this.settings.tabOrder.filter(r=>t.includes(r)):[];return e.length>0?e:[...t]},getTabLabel(t){return t==="prompts"?this.t("tabPrompts"):t==="outline"?this.t("tabOutline"):t==="conversations"?this.t("tabConversations"):t==="export"?this.t("tabExport"):t==="settings"?this.t("tabSettings"):t},renderTabBar(t){if(!t)return;ce(t);const e=this.getTabOrder();!e.includes(this.currentTab)&&this.currentTab!=="settings"&&(this.currentTab=e[0]||"prompts"),e.forEach(r=>{const n=Ct[r];if(!n)return;const a=d("button",{className:`chatgpt-helper-tab ${this.currentTab===r?"active":""}`,"data-tab":r,id:`${r}-tab`,type:"button",role:"tab","aria-selected":String(this.currentTab===r),"aria-controls":`${r}-content`,"aria-label":this.getTabLabel(r),tabindex:this.currentTab===r?0:-1,title:this.getTabLabel(r)});a.appendChild(j(n.iconName||"list",{size:15,className:"chatgpt-helper-tab-icon"})),a.appendChild(d("span",{className:"chatgpt-helper-tab-label"},this.getTabLabel(r))),a.addEventListener("click",()=>this.switchTab(r)),t.appendChild(a)}),t.onkeydown=r=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(r.key))return;const n=Array.from(t.querySelectorAll('[role="tab"]')),a=n.indexOf(r.target);if(a<0)return;r.preventDefault();const o=r.key==="Home"?0:r.key==="End"?n.length-1:(a+(r.key==="ArrowRight"?1:-1)+n.length)%n.length;this.switchTab(n[o].dataset.tab),n[o].focus()}},rebuildTabBar(){if(!this.panel)return;const t=this.panel.querySelector("#chatgpt-helper-tabs");t&&(this.renderTabBar(t),this.initTabResponsiveSpacing(t))},createUI(){if(!this.panel)return;try{if(this.currentTab==="settings"){const b=this.panel.querySelector("#settings-content .chatgpt-helper-settings-compact");this.settingsScrollTop=b?b.scrollTop:null}else this.settingsScrollTop=null}catch{}ce(this.panel);const t=d("div",{id:"chatgpt-helper-header"}),e=d("div",{id:"chatgpt-helper-title"});e.appendChild(qe({size:18,className:"chatgpt-helper-icon-logo chatgpt-helper-header-logo",title:this.t("panelTitle")||"ChatGPT Helper"})),e.appendChild(d("span",{},this.t("panelTitle")));const r=d("div",{id:"chatgpt-helper-controls"}),n=d("button",{className:"chatgpt-helper-header-btn",title:this.t("themeToggle"),id:"chatgpt-helper-header-theme-btn",type:"button","aria-label":this.t("themeToggle")}),a=document.body.dataset.ghMode==="dark"||/\bdark\b/i.test(document.body.className);ke(n,a?"sun":"moon",{size:15}),n.addEventListener("click",b=>(b.preventDefault(),b.stopPropagation(),b.stopImmediatePropagation(),this.toggleTheme(b),!1));const o=d("button",{className:"chatgpt-helper-header-btn",title:this.t("newChatInTab"),id:"chatgpt-helper-header-newchat-btn",type:"button","aria-label":this.t("newChatInTab")});o.appendChild(j("plus",{size:15})),o.addEventListener("click",()=>{Xe("https://chatgpt.com")});const i=d("button",{className:"chatgpt-helper-header-btn",title:this.t("refresh"),type:"button","aria-label":this.t("refresh")});i.appendChild(j("refresh",{size:15})),i.addEventListener("click",()=>{this.currentTab==="prompts"?this.refreshPromptList():this.currentTab==="outline"&&this.refreshOutline(!0)});const s=d("button",{className:"chatgpt-helper-header-btn",title:this.isCollapsed?this.t("expand"):this.t("collapse"),id:"chatgpt-helper-collapse-btn",type:"button","aria-label":this.isCollapsed?this.t("expand"):this.t("collapse")});s.appendChild(j(this.isCollapsed?"panelExpand":"panelCollapse",{size:16})),s.addEventListener("click",()=>this.toggleCollapse());const l=d("button",{className:"chatgpt-helper-header-btn",title:this.t("settingsTitle"),id:"chatgpt-helper-settings-btn",type:"button","aria-label":this.t("settingsTitle")});l.appendChild(j("settings",{size:15})),l.addEventListener("click",()=>{this.currentTab==="settings"?this.switchTab(this.previousTab||"prompts"):(this.previousTab=this.currentTab,this.switchTab("settings"))}),r.appendChild(n),r.appendChild(o),r.appendChild(i),r.appendChild(l),r.appendChild(s),t.appendChild(e),t.appendChild(r),this.panel.appendChild(t),this.updateCollapseButtonState(),this.initHeaderResponsiveSpacing(t);const h=d("div",{id:"chatgpt-helper-tabs"});h.setAttribute("role","tablist"),this.renderTabBar(h),this.panel.appendChild(h),this.initTabResponsiveSpacing(h);const p=d("div",{id:"chatgpt-helper-content"});["prompts","outline","conversations","export","settings"].forEach(b=>{const T=d("div",{className:`chatgpt-helper-content-panel ${this.currentTab===b?"active":""}`,id:`${b}-content`,"data-tab":b,role:"tabpanel","aria-labelledby":b==="settings"?"chatgpt-helper-settings-btn":`${b}-tab`});p.appendChild(T)}),this.panel.appendChild(p),this.initResizeHandle();const c=d("div",{className:"scroll-nav-container",id:"scroll-nav-container"}),u=d("button",{className:"scroll-nav-btn",id:"scroll-top-btn",title:this.t("outlineScrollTop"),type:"button","aria-label":this.t("outlineScrollTop")});u.appendChild(j("arrowUp",{size:15})),u.appendChild(d("span",{className:"chatgpt-helper-nav-label"},this.t("buttonScrollTop"))),u.addEventListener("click",()=>this.scrollToTop());const g=d("button",{className:"scroll-nav-btn",id:"scroll-anchor-btn",title:this.t("noAnchor"),type:"button","aria-label":this.t("returnPreviousPosition"),style:"opacity: 0.4; cursor: default;"});g.appendChild(j("anchor",{size:15})),g.appendChild(d("span",{className:"chatgpt-helper-nav-label"},this.t("buttonBack"))),g.addEventListener("click",()=>this.handleAnchorClick());const k=d("button",{className:"scroll-nav-btn",id:"scroll-bottom-btn",title:this.t("outlineScrollBottom"),type:"button","aria-label":this.t("outlineScrollBottom")});k.appendChild(j("arrowDown",{size:15})),k.appendChild(d("span",{className:"chatgpt-helper-nav-label"},this.t("buttonScrollBottom"))),k.addEventListener("click",()=>this.scrollToBottom()),c.appendChild(u),c.appendChild(g),c.appendChild(k),this.panel.appendChild(c),this.initScrollNavResponsive(c),this.switchTab(this.currentTab)},switchTab(t){const e={prompts:"renderPrompts",outline:"renderOutline",conversations:"renderConversations",export:"renderExport",settings:"renderSettings"};if(!e[t])return;this.currentTab==="export"&&this.disposeExporter?.(),t!=="export"&&(this._openImageOnMount=!1),this.currentTab=t,this.panel.querySelectorAll(".chatgpt-helper-tab").forEach(n=>{const a=n.dataset.tab===t;n.classList.toggle("active",a),n.setAttribute("aria-selected",String(a)),n.tabIndex=a?0:-1}),this.panel.querySelectorAll(".chatgpt-helper-content-panel").forEach(n=>{n.classList.toggle("active",n.id===t+"-content")});const r=this.panel.querySelector("#"+t+"-content");r&&(ce(r),this[e[t]](r)),this.outlineManager?.setActive(t==="outline")}},Gn={selectPromptCategory(t){this.selectedCategory=t,this.updateCategoryBar(),setTimeout(()=>{this.refreshPromptList()},0)},renderPrompts(t){const e=d("div",{className:"chatgpt-helper-prompt-toolbar"}),r=d("div",{className:"chatgpt-helper-search-bar chatgpt-helper-prompt-search-bar"});r.appendChild(j("search",{size:15,className:"chatgpt-helper-prompt-search-icon"}));const n=d("input",{className:"chatgpt-helper-search-input",type:"text","aria-label":this.t("searchPlaceholder"),placeholder:this.t("searchPlaceholder"),value:this.searchQuery||""});n.addEventListener("input",M=>{this.searchQuery=M.target.value.trim(),this.refreshPromptList()}),r.appendChild(n),e.appendChild(r);const a=[{value:"manual",label:this.t("promptSortManual")},{value:"recent",label:this.t("promptSortRecent")},{value:"frequent",label:this.t("promptSortFrequent")}],o=this.settings.promptSortMode||"manual",i=d("div",{className:"chatgpt-helper-custom-select chatgpt-helper-prompt-sort-select",title:this.t("promptSortLabel"),"data-value":o}),s=d("button",{className:"chatgpt-helper-custom-select-trigger",type:"button","aria-haspopup":"listbox","aria-expanded":"false","aria-label":this.t("promptSortLabel"),title:this.t("promptSortLabel")}),l=d("span",{className:"chatgpt-helper-custom-select-value"},(a.find(M=>M.value===o)||a[0]).label),h=d("span",{className:"chatgpt-helper-custom-select-icon","aria-hidden":"true"},"\u25BE");s.appendChild(l),s.appendChild(h);const p=d("div",{className:"chatgpt-helper-custom-select-menu",role:"listbox"}),c=()=>{i.classList.remove("open"),s.setAttribute("aria-expanded","false")};a.forEach(M=>{const x=M.value===o,I=d("button",{className:"chatgpt-helper-custom-select-option"+(x?" selected":""),type:"button",role:"option","aria-selected":String(x),"data-value":M.value},M.label);I.addEventListener("click",q=>{q.preventDefault(),q.stopPropagation(),this.settings.promptSortMode=M.value,this.saveSettings(),i.dataset.value=M.value,l.textContent=M.label,p.querySelectorAll(".chatgpt-helper-custom-select-option").forEach(w=>{const N=w.dataset.value===M.value;w.classList.toggle("selected",N),w.setAttribute("aria-selected",String(N))}),c(),this.refreshPromptList()}),p.appendChild(I)}),s.addEventListener("click",M=>{M.preventDefault(),M.stopPropagation();const x=!i.classList.contains("open");i.classList.toggle("open",x),s.setAttribute("aria-expanded",String(x))}),i.addEventListener("focusout",M=>{i.contains(M.relatedTarget)||c()}),i.appendChild(s),i.appendChild(p),e.appendChild(i);const u=d("button",{className:"chatgpt-helper-add-btn chatgpt-helper-add-btn-compact",type:"button",title:this.t("addPrompt"),"aria-label":this.t("addPrompt")});u.appendChild(j("plus",{size:16})),u.appendChild(d("span",{},this.t("addPrompt"))),u.addEventListener("click",()=>this.showAddPromptDialog()),e.appendChild(u),t.appendChild(e),this.initPromptsResponsive(t);const g=this.getCategories(),k=d("div",{className:"chatgpt-helper-categories chatgpt-helper-prompt-categories"}),b=this.t("allCategory"),T=d("button",{className:`chatgpt-helper-category-tag ${this.selectedCategory===b?"active":""}`,type:"button"},b);T.addEventListener("click",()=>this.selectPromptCategory(b)),k.appendChild(T),g.forEach(M=>{const x=d("button",{className:`chatgpt-helper-category-tag ${this.selectedCategory===M?"active":""}`,type:"button"},M);x.addEventListener("click",()=>this.selectPromptCategory(M)),k.appendChild(x)}),t.appendChild(k);const y=d("div",{className:"chatgpt-helper-prompt-list",id:"prompt-list"});t.appendChild(y),this.refreshPromptList()},refreshPromptList(){const t=this.panel.querySelector("#prompt-list");if(!t)return;ce(t);let e=this.prompts;if(this.selectedCategory&&this.selectedCategory!==this.t("allCategory")&&(e=e.filter(n=>n.category===this.selectedCategory)),this.searchQuery){const n=this.searchQuery.toLowerCase();e=e.filter(a=>a.title.toLowerCase().includes(n)||a.content.toLowerCase().includes(n))}const r=this.settings.promptSortMode||"manual";if(r!=="manual"&&(e=[...e].sort((n,a)=>{if(r==="frequent"){const o=(a.useCount||0)-(n.useCount||0);if(o!==0)return o}return(a.lastUsedAt||0)-(n.lastUsedAt||0)})),e.length===0){const n=d("div",{className:"chatgpt-helper-empty-state chatgpt-helper-prompt-empty"});n.appendChild(j("edit",{size:22,className:"chatgpt-helper-prompt-empty-icon"})),n.appendChild(d("div",{className:"chatgpt-helper-prompt-empty-title"},this.searchQuery?this.t("noSearchResults"):this.t("noPrompts"))),n.appendChild(d("div",{className:"chatgpt-helper-prompt-empty-desc"},this.searchQuery?this.t("promptSearchEmptyHint"):this.t("promptEmptyHint")));const a=d("button",{className:"chatgpt-helper-add-btn chatgpt-helper-empty-add-btn",type:"button"},this.t("addPrompt"));a.addEventListener("click",()=>this.showAddPromptDialog()),n.appendChild(a),t.appendChild(n);return}e.forEach((n,a)=>{const o=this.prompts.findIndex(b=>b.id===n.id),i=d("div",{className:`chatgpt-helper-prompt-item ${this.selectedPrompt?.id===n.id?"selected":""}`,"data-prompt-id":n.id,"data-prompt-index":o!==-1?o:a}),s=d("div",{className:"chatgpt-helper-prompt-drag-handle"});i.appendChild(s);const l=d("div",{className:"chatgpt-helper-prompt-content-wrapper"}),h=d("div",{className:"chatgpt-helper-prompt-item-header"}),p=d("div",{className:"chatgpt-helper-prompt-title"},n.title);if(h.appendChild(p),n.category){const b=d("button",{className:"chatgpt-helper-prompt-category-pill",title:`${this.t("category")}: ${n.category}`,type:"button"},n.category);b.addEventListener("click",T=>{T.preventDefault(),T.stopPropagation(),this.selectPromptCategory(n.category)}),h.appendChild(b)}const c=d("div",{className:"chatgpt-helper-prompt-content"},n.content);l.appendChild(h),l.appendChild(c);const u=d("div",{className:"chatgpt-helper-prompt-actions"}),g=d("button",{className:"edit-btn",title:this.t("edit"),"aria-label":this.t("edit"),type:"button"});g.appendChild(j("edit",{size:14})),g.addEventListener("click",b=>{b.stopPropagation(),this.showEditPromptDialog(n)});const k=d("button",{className:"delete-btn",title:this.t("delete"),"aria-label":this.t("delete"),type:"button"});k.appendChild(j("trash",{size:14})),k.addEventListener("click",b=>{b.stopPropagation(),confirm(this.t("confirmDelete"))&&this.deletePrompt(n.id)}),u.appendChild(g),u.appendChild(k),l.appendChild(u),i.appendChild(l),this.initPromptDrag(i,n,o!==-1?o:a),i.addEventListener("click",b=>{!b.target.closest("button")&&!b.target.closest(".chatgpt-helper-prompt-drag-handle")&&(this.selectedPrompt=n,this.usePrompt(n))}),t.appendChild(i)})},initPromptDrag(t,e,r){const n=t.querySelector(".chatgpt-helper-prompt-drag-handle");if(!n)return;let a=!1;const o=this.prompts.findIndex(l=>l.id===e.id);if(o===-1)return;n.addEventListener("mousedown",l=>{l.preventDefault(),l.stopPropagation(),a=!0,t.classList.add("dragging"),t.style.opacity="0.5",document.body.style.cursor="grabbing",document.addEventListener("mousemove",i),document.addEventListener("mouseup",s),window.addEventListener("blur",s)});const i=l=>{if(!a)return;const h=this.panel.querySelector("#prompt-list");if(!h)return;const p=Array.from(h.querySelectorAll(".chatgpt-helper-prompt-item:not(.dragging)")),c=l.clientY;p.forEach(u=>u.classList.remove("drag-over"));for(let u=0;u<p.length;u++){const g=p[u].getBoundingClientRect(),k=g.top+g.height/2;if(c<k){p[u].classList.add("drag-over");break}}if(p.length>0){const u=p[p.length-1].getBoundingClientRect();c>u.bottom&&p[p.length-1].classList.add("drag-over")}},s=l=>{if(!a)return;a=!1,t.classList.remove("dragging"),t.style.opacity="",document.body.style.cursor="";const h=this.panel.querySelector("#prompt-list");if(h){const p=Array.from(h.querySelectorAll(".chatgpt-helper-prompt-item")),c=e.id;let u=o;for(let g=0;g<p.length;g++)if(p[g]!==t&&p[g].classList.contains("drag-over")){const k=p[g].dataset.promptId;u=this.prompts.findIndex(b=>b.id===k),u===-1&&(u=o);break}p.forEach(g=>g.classList.remove("drag-over")),u!==o&&u!==-1&&this.reorderPrompts(c,u)}document.removeEventListener("mousemove",i),document.removeEventListener("mouseup",s),window.removeEventListener("blur",s)}},reorderPrompts(t,e){const r=this.prompts.findIndex(o=>o.id===t);if(r===-1)return;const[n]=this.prompts.splice(r,1);let a=e;e>r&&(a=e-1),this.prompts.splice(a,0,n),this.savePrompts(),this.refreshPromptList()},getCategories(){const t=new Set;return this.prompts.forEach(e=>{e.category&&t.add(e.category)}),Array.from(t).sort()},updateCategoryBar(){const t=this.panel?.querySelector('.chatgpt-helper-content-panel[data-tab="prompts"]')||this.panel?.querySelector("#prompts-content");if(!t)return;const e=t.querySelector(".chatgpt-helper-categories");if(!e)return;const r=this.selectedCategory,n=this.getCategories(),a=this.t("allCategory");ce(e);const o=d("button",{className:`chatgpt-helper-category-tag ${r===a?"active":""}`,type:"button"},a);o.addEventListener("click",()=>this.selectPromptCategory(a)),e.appendChild(o),n.forEach(i=>{const s=d("button",{className:`chatgpt-helper-category-tag ${r===i?"active":""}`,type:"button"},i);s.addEventListener("click",()=>this.selectPromptCategory(i)),e.appendChild(s)})},showAddPromptDialog(){this.showPromptDialog(null)},showEditPromptDialog(t){this.showPromptDialog(t)},showPromptDialog(t=null){const e=d("div",{className:"chatgpt-helper-prompt-dialog-overlay",role:"presentation"}),r=d("div",{className:"chatgpt-helper-prompt-dialog",role:"dialog","aria-modal":"true","aria-label":t?this.t("editPrompt"):this.t("addPrompt")}),n=d("h3",{className:"chatgpt-helper-prompt-dialog-title"},t?this.t("editPrompt"):this.t("addPrompt")),a=d("input",{className:"chatgpt-helper-prompt-dialog-field",type:"text",placeholder:this.t("title"),value:t?.title||""}),o=d("textarea",{className:"chatgpt-helper-prompt-dialog-field chatgpt-helper-prompt-dialog-textarea",placeholder:this.t("content"),value:t?.content||""}),i=d("input",{className:"chatgpt-helper-prompt-dialog-field",type:"text",placeholder:`${this.t("category")} (${this.t("optional")})`,value:t?.category||""}),s=d("div",{className:"chatgpt-helper-prompt-dialog-actions"}),l=d("button",{className:"chatgpt-helper-prompt-dialog-btn secondary",type:"button"},this.t("cancel"));l.addEventListener("click",()=>e.remove());const h=d("button",{className:"chatgpt-helper-prompt-dialog-btn primary",type:"button"},this.t("save"));h.addEventListener("click",()=>{if(!e.isConnected)return;const p=a.value.trim(),c=o.value.trim(),u=i.value.trim();if(!p||!c){alert(this.t("fillTitleContent"));return}const g=new Set(this.getCategories()),k=u&&!g.has(u);t?this.updatePrompt(t.id,{title:p,content:c,category:u}):this.addPrompt({title:p,content:c,category:u}),e.remove(),k&&(!this.selectedCategory||this.selectedCategory===this.t("allCategory"))&&(this.selectedCategory=u),setTimeout(()=>{this.updateCategoryBar(),this.refreshPromptList()},0)}),s.appendChild(l),s.appendChild(h),r.appendChild(n),r.appendChild(a),r.appendChild(o),r.appendChild(i),r.appendChild(s),e.appendChild(r),document.body.appendChild(e),e.addEventListener("click",p=>{p.target===e&&e.remove()})},addPrompt(t){t.id="custom_"+Date.now(),this.prompts.push(t),this.savePrompts()},updatePrompt(t,e){const r=this.prompts.findIndex(n=>n.id===t);r!==-1&&(this.prompts[r]={...this.prompts[r],...e},this.savePrompts())},deletePrompt(t){this.prompts=this.prompts.filter(e=>e.id!==t),this.savePrompts(),this.updateCategoryBar(),this.refreshPromptList()},trackPromptUsage(t){const e=this.prompts.find(r=>r.id===t);e&&(e.useCount=(Number(e.useCount)||0)+1,e.lastUsedAt=Date.now(),this.savePrompts(),this.currentTab==="prompts"&&this.refreshPromptList())},usePrompt(t,{editor:e}={}){if(!t)return;const r=(i,s)=>{const l=this.promptQuickMenu.applyPrompt(i,e,s);l&&this.trackPromptUsage(t.id),this.showToast(this.t(l?"inserted":"operationFailed"))},n=kt(t.content);if(n.length===0){r(t.content,!!e);return}const a=location.pathname,o=this.adapter.getChatContainer();if(e&&!this.promptQuickMenu.applyPrompt("",e)){this.showToast(this.t("operationFailed"));return}this.showPromptVariablesDialog(t,n,i=>{if(a!==location.pathname||o!==this.adapter.getChatContainer()){this.showToast(this.t("operationFailed"));return}r(i,!1)})},showPromptVariablesDialog(t,e,r){const n=d("div",{className:"chatgpt-helper-prompt-dialog-overlay",role:"presentation"}),a=d("div",{className:"chatgpt-helper-prompt-dialog chatgpt-helper-prompt-variables-dialog",role:"dialog","aria-modal":"true","aria-label":this.t("promptVariablesTitle")});a.appendChild(d("h3",{className:"chatgpt-helper-prompt-dialog-title"},this.t("promptVariablesTitle"))),a.appendChild(d("div",{className:"chatgpt-helper-prompt-variables-prompt-name"},t?.title||"")),a.appendChild(d("div",{className:"chatgpt-helper-prompt-variables-desc"},this.t("promptVariablesDesc")));const o={};e.forEach(p=>{const c=d("div",{className:"chatgpt-helper-prompt-variables-row"});c.appendChild(d("label",{className:"chatgpt-helper-prompt-variables-label"},`{{${p}}}`));const u=d("input",{className:"chatgpt-helper-prompt-dialog-field",type:"text",placeholder:p});o[p]=u,c.appendChild(u),a.appendChild(c)});const i=d("div",{className:"chatgpt-helper-prompt-dialog-actions"}),s=d("button",{className:"chatgpt-helper-prompt-dialog-btn secondary",type:"button"},this.t("cancel"));s.addEventListener("click",()=>n.remove());const l=d("button",{className:"chatgpt-helper-prompt-dialog-btn primary",type:"button"},this.t("promptInsert"));l.addEventListener("click",()=>{if(!n.isConnected)return;const p={};e.forEach(u=>{p[u]=(o[u].value||"").trim()}),n.remove();const c=tr(t.content,p);r(c)}),i.appendChild(s),i.appendChild(l),a.appendChild(i),n.appendChild(a),document.body.appendChild(n),n.addEventListener("click",p=>{p.target===n&&n.remove()});const h=a.querySelector('input[type="text"]');h&&setTimeout(()=>h.focus(),50)}};function zr(t){return String(t||"").match(/\/c\/([a-zA-Z0-9-]+)(?:\/|$)/)?.[1]||null}const jn={syncExporterLanguage(){this.exporterController?.setLanguage(Ze())},async loadExportDependency(t="engine"){const e=globalThis.chrome?.runtime;if(!e?.id)throw new Error(this.t("exportEngineInjectFailed"));if(t==="zip"){if(await import(e.getURL("libs/jszip.min.js")),typeof window.JSZip!="function")throw new Error(this.t("exportModuleLoadFailed"));return window.JSZip}const r=await import(e.getURL("libs/chatgpt-export-engine.js"));if(r.protocol!==1||typeof r.mount!="function")throw new Error(this.t("exportProtocolMismatch"));return r},disposeExporter(){this._exportRevision=(this._exportRevision||0)+1,this.exporterController?.destroy(),this.exporterController=null},async renderExport(t){this.disposeExporter();const e=this._exportRevision;t.classList.add("chatgpt-helper-export-panel");const r=d("div",{className:"chatgpt-helper-export-container",id:"chatgpt-helper-export-container"}),n=d("div",{className:"chatgpt-helper-export-engine-loading",role:"status"},this.t("exportEngineLoading"));t.appendChild(r),r.appendChild(n);try{const a=await this.loadExportDependency();if(this.destroyed||e!==this._exportRevision||!r.isConnected)return;n.remove(),this.exporterController=a.mount(r,{protocol:1,request:(o,i)=>this.backend.json(o,i),getMessages:()=>Nn(this.adapter),getSelectedMessages:()=>this.messageSelectManager.collectSelectedMessages(),subscribe:o=>this.messageSelectManager.subscribe(o),getContext:()=>({origin:location.origin,conversationId:zr(location.pathname),path:location.pathname,title:this.adapter.getSessionName()||"ChatGPT",language:Ze(),theme:this.currentEffectiveTheme}),notify:o=>this.showToast(o),loadDependency:o=>this.loadExportDependency(o)}),this._openImageOnMount&&(this._openImageOnMount=!1,this.exporterController.openImage())}catch(a){if(e!==this._exportRevision||!r.isConnected)return;n.remove();const o=d("p",{className:"chatgpt-helper-export-engine-error",role:"alert"},a.message),i=d("button",{className:"chatgpt-helper-btn",type:"button"},this.t("reloadPage"));i.addEventListener("click",()=>location.reload()),r.append(o,i)}},openImageExport(){this.exporterController&&this.currentTab==="export"?this.exporterController.openImage():(this._openImageOnMount=!0,this.isCollapsed&&this.toggleCollapse(),this.switchTab("export"))}},Vn={renderConversations(t){this.conversationManager?(this.conversationManager.container=t,this.conversationManager.settings=this.settings,this.conversationManager.t=this.t):this.conversationManager=new br({container:t,settings:this.settings,adapter:this.adapter,i18n:this.t}),this.conversationManager.createUI();const e=this.conversationManager.data;console.log("[ChatGPT Helper] \u4F1A\u8BDD\u7BA1\u7406\u5668\u6570\u636E:",{folders:e.folders?.length||0,conversations:Object.keys(e.conversations||{}).length,hasData:Object.keys(e.conversations||{}).length>0}),Object.keys(e.conversations||{}).length===0&&console.log("[ChatGPT Helper] \u5F53\u524D\u6CA1\u6709\u4FDD\u5B58\u7684\u4F1A\u8BDD\uFF0C\u8FD9\u662F\u6B63\u5E38\u7684\uFF08\u65B0\u5B89\u88C5\u6216\u672A\u540C\u6B65\uFF09")},renderSettings(t){const e=d("div",{className:"chatgpt-helper-settings-scroll chatgpt-helper-settings-compact"}),r=this.settingsScrollTop;this.settingsScrollTop=null;const n=()=>{const v=this.panel?.querySelector("#settings-content");if(!v)return;const E=v.querySelector(".chatgpt-helper-settings-compact");this.settingsScrollTop=E?E.scrollTop:null,ce(v),this.renderSettings(v)},a=()=>(this.settings.readingHistory||(this.settings.readingHistory={persistence:!0,autoRestore:!1,cleanupDays:30}),this.settings.readingHistory),o=()=>(this.settings.outline||(this.settings.outline={}),this.settings.outline),i=()=>(this.settings.tabSettings||(this.settings.tabSettings={}),this.settings.tabSettings),s=()=>(this.settings.formulaCopy||(this.settings.formulaCopy={enabled:!0}),this.settings.formulaCopy),l=()=>(this.settings.tableCopy||(this.settings.tableCopy={enabled:!0}),this.settings.tableCopy),h=window.GM_getValue(Z.LANGUAGE,"auto"),p=h==="auto"||je[h]?h:"auto",c=i(),u=v=>{let E=null;if(v.type==="toggle")E=d("button",{className:"chatgpt-helper-toggle"+(v.value?" active":""),type:"button","aria-label":v.label,"aria-pressed":v.value?"true":"false"}),E.appendChild(d("div",{className:"chatgpt-helper-toggle-knob"})),E.addEventListener("click",C=>{C.preventDefault(),C.stopPropagation();const A=!v.value;v.value=A,E.classList.toggle("active",A),E.setAttribute("aria-pressed",A?"true":"false"),v.onChange&&v.onChange(A)===!1&&(v.value=!A,E.classList.toggle("active",!A),E.setAttribute("aria-pressed",A?"false":"true"))});else if(v.type==="select"){const C=v.options||[],A=C.find(m=>String(m.value)===String(v.value))||C[0];E=d("div",{className:"chatgpt-helper-custom-select chatgpt-helper-settings-compact-select","data-value":A?String(A.value):""});const L=d("button",{className:"chatgpt-helper-custom-select-trigger",type:"button","aria-haspopup":"listbox","aria-expanded":"false","aria-label":v.label}),F=d("span",{className:"chatgpt-helper-custom-select-value"},A?A.label:""),R=d("span",{className:"chatgpt-helper-custom-select-icon","aria-hidden":"true"},"\u25BE");L.appendChild(F),L.appendChild(R);const H=d("div",{className:"chatgpt-helper-custom-select-menu",role:"listbox"}),_=()=>{E.classList.remove("open"),L.setAttribute("aria-expanded","false")},G=()=>{E.classList.add("open"),L.setAttribute("aria-expanded","true")},V=m=>{const Q=m.value;v.value=Q,E.dataset.value=String(Q),F.textContent=m.label,H.querySelectorAll(".chatgpt-helper-custom-select-option").forEach(W=>{const f=W.dataset.value===String(Q);W.classList.toggle("selected",f),W.setAttribute("aria-selected",f?"true":"false")}),_(),v.onChange&&v.onChange(Q)};C.forEach(m=>{const Q=String(m.value)===String(v.value),W=d("button",{className:"chatgpt-helper-custom-select-option"+(Q?" selected":""),type:"button",role:"option","aria-selected":Q?"true":"false","data-value":String(m.value)},m.label);W.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation(),V(m)}),H.appendChild(W)}),L.addEventListener("click",m=>{m.preventDefault(),m.stopPropagation(),E.classList.contains("open")?_():G()}),E.addEventListener("focusout",m=>{E.contains(m.relatedTarget)||_()}),E.appendChild(L),E.appendChild(H)}else if(v.type==="number"){E=d("input",{className:"chatgpt-helper-settings-compact-input",type:"number",value:v.value,min:v.min!==void 0?v.min:200,max:v.max!==void 0?v.max:600,step:v.step!==void 0?v.step:1,"aria-label":v.label});const C=()=>{v.onChange&&v.onChange(E.value)};E.addEventListener("change",C),E.addEventListener("blur",C),E.addEventListener("keydown",A=>{A.key==="Enter"&&(A.preventDefault(),E.blur(),C())})}else if(v.type==="text"){E=d("input",{className:"chatgpt-helper-settings-compact-input chatgpt-helper-settings-compact-text",type:"text",value:v.value||"",placeholder:v.placeholder||"","aria-label":v.label});const C=()=>{v.onChange&&v.onChange(E.value)};E.addEventListener("change",C),E.addEventListener("blur",C),E.addEventListener("keydown",A=>{A.key==="Enter"&&(A.preventDefault(),E.blur(),C())})}else v.type==="button"&&(E=d("button",{className:"chatgpt-helper-theme-launch-btn chatgpt-helper-settings-compact-button",type:"button"},v.buttonText||v.label),E.addEventListener("click",C=>{C.preventDefault(),C.stopPropagation(),v.onClick&&v.onClick()}));return E},g=v=>{const E=d("div",{className:"chatgpt-helper-settings-compact-row"}),C=d("div",{className:"chatgpt-helper-settings-compact-label"+(v.desc?" has-desc":""),title:v.desc?`${v.label} - ${v.desc}`:v.label});C.appendChild(d("div",{className:"chatgpt-helper-settings-compact-label-text"},v.label)),v.desc&&C.appendChild(d("div",{className:"chatgpt-helper-settings-compact-desc"},v.desc)),E.appendChild(C);const A=u(v);if(A){const L=d("div",{className:"chatgpt-helper-settings-compact-controls"});L.appendChild(A),E.appendChild(L)}return E},k=()=>(this.expandedSettingsSections||(this.expandedSettingsSections=new Set),this.expandedSettingsSections),b=(v,E,C,A={})=>{const L=k(),F=!L.has(v),R=`chatgpt-helper-settings-${v}-list`,_=d("section",{className:F?"chatgpt-helper-settings-compact-section collapsed":"chatgpt-helper-settings-compact-section","data-settings-section":v}),G=d("div",{className:"chatgpt-helper-settings-compact-title"}),V=d("button",{className:"chatgpt-helper-settings-compact-title-btn",type:"button","aria-expanded":String(!F),"aria-controls":R});V.appendChild(d("span",{className:"chatgpt-helper-settings-compact-title-chevron","aria-hidden":"true"},">")),V.appendChild(d("span",{className:"chatgpt-helper-settings-compact-title-text"},E)),A.count!=null&&V.appendChild(d("span",{className:"chatgpt-helper-settings-compact-title-count","aria-hidden":"true"},String(A.count))),V.addEventListener("click",()=>{const Q=!_.classList.contains("collapsed");_.classList.toggle("collapsed",Q),V.setAttribute("aria-expanded",String(!Q)),Q?L.delete(v):L.add(v)}),G.appendChild(V),_.appendChild(G);const m=C();return m.id=R,_.appendChild(m),_},T=(v,E,C)=>b(v,E,()=>{const A=d("div",{className:"chatgpt-helper-settings-compact-list"});return C.filter(Boolean).forEach(L=>A.appendChild(L instanceof Node?L:g(L))),A},{count:C.filter(Boolean).length}),y=["prompts","outline","conversations","export"],M=()=>{const v=this.getTabOrder();return v.map((E,C)=>{const A=Ct[E],L=d("div",{className:"chatgpt-helper-settings-compact-row chatgpt-helper-settings-quick-button-row"}),F=d("div",{className:"chatgpt-helper-settings-compact-label chatgpt-helper-settings-icon-label"}),R=d("span",{className:"chatgpt-helper-inline-icon-wrap"});R.appendChild(j(A?.iconName||"list",{size:14,className:"chatgpt-helper-inline-icon"})),F.appendChild(R),F.appendChild(d("span",{},this.getTabLabel(E)));const H=d("div",{className:"chatgpt-helper-settings-compact-controls"}),_=m=>{const Q=this.getTabOrder(),W=C+m;if(W<0||W>=Q.length)return;const f=[...Q];[f[C],f[W]]=[f[W],f[C]],this.settings.tabOrder=f,this.saveSettings(),this.rebuildTabBar(),this.showToast(this.t("tabOrderUpdated")||"Tab order updated"),n()},G=d("button",{className:"prompt-panel-btn chatgpt-helper-order-btn",title:this.t("moveUp")||"Move Up",type:"button"});G.appendChild(j("arrowUp",{size:14})),G.disabled=C===0,G.addEventListener("click",()=>_(-1));const V=d("button",{className:"prompt-panel-btn chatgpt-helper-order-btn",title:this.t("moveDown")||"Move Down",type:"button"});return V.appendChild(j("arrowDown",{size:14})),V.disabled=C===v.length-1,V.addEventListener("click",()=>_(1)),H.appendChild(G),H.appendChild(V),L.appendChild(F),L.appendChild(H),L})},x=v=>({label:(this.t("settingsShowTab")||'Show "{name}"').replace("{name}",this.getTabLabel(v)),type:"toggle",value:this.settings.tabOrder?.includes(v)!==!1,onChange:E=>{if((!Array.isArray(this.settings.tabOrder)||this.settings.tabOrder.length===0)&&(this.settings.tabOrder=this.getTabOrder()),E){const C=[...this.settings.tabOrder,v].filter((A,L,F)=>F.indexOf(A)===L).sort((A,L)=>y.indexOf(A)-y.indexOf(L));this.settings.tabOrder=C}else{const C=this.settings.tabOrder.filter(A=>A!==v);if(C.length===0)return this.showToast(this.t("operationFailed")||"Operation failed"),!1;this.settings.tabOrder=C,this.currentTab===v&&(this.currentTab=C[0],this.switchTab(this.currentTab))}return this.saveSettings(),this.rebuildTabBar(),n(),!0}}),I=()=>{const v=Array.isArray(this.settings.collapsedButtonsOrder)?this.settings.collapsedButtonsOrder:[],E=Array.from(new Set(v.map(C=>C?.id).filter(C=>Fe[C])));return ht.forEach(C=>{E.includes(C.id)||E.push(C.id)}),E.map(C=>({id:C,enabled:!0}))},q=()=>{const v=I();return b("quick-buttons",this.t("settingsGroupQuickButtons")||"Quick Buttons",()=>{const E=d("div",{className:"chatgpt-helper-settings-compact-list"});return v.forEach((C,A)=>{const L=Fe[C.id];if(!L)return;const F=d("div",{className:"chatgpt-helper-settings-compact-row chatgpt-helper-settings-quick-button-row"}),R=d("div",{className:"chatgpt-helper-settings-compact-label chatgpt-helper-settings-icon-label"}),H=d("span",{className:"chatgpt-helper-inline-icon-wrap"});H.appendChild(At(L,{size:16,className:"chatgpt-helper-inline-icon"})),R.appendChild(H),R.appendChild(d("span",{},L.labelKey?this.t(L.labelKey):L.label||C.id));const _=d("div",{className:"chatgpt-helper-settings-compact-controls"}),G=Q=>{const W=A+Q;if(W<0||W>=v.length)return;const f=[...v];[f[A],f[W]]=[f[W],f[A]],this.settings.collapsedButtonsOrder=f.map(ne=>({id:ne.id,enabled:!0})),this.saveSettings(),this.createCollapsedButtons(),this.showToast(this.t("buttonOrderUpdated")||"Button order updated"),n()},V=d("button",{className:"prompt-panel-btn chatgpt-helper-order-btn",title:this.t("moveUp")||"Move Up",type:"button"});V.appendChild(j("arrowUp",{size:14})),V.disabled=A===0,V.addEventListener("click",()=>G(-1));const m=d("button",{className:"prompt-panel-btn chatgpt-helper-order-btn",title:this.t("moveDown")||"Move Down",type:"button"});m.appendChild(j("arrowDown",{size:14})),m.disabled=A===v.length-1,m.addEventListener("click",()=>G(1)),_.appendChild(V),_.appendChild(m),F.appendChild(R),F.appendChild(_),E.appendChild(F)}),E},{count:v.length})};[T("general",this.t("settingsGroupGeneral")||"General",[{label:this.t("themeDialogTitle")||"Theme",type:"button",buttonText:this.t("openThemeSettings")||"Open Theme Settings",onClick:()=>this.openThemeSettingsModal()},{label:this.t("language")||"Interface Language",type:"select",value:p,options:[{value:"auto",label:this.t("autoDetect")},{value:"zh-CN",label:this.t("chinese")},{value:"en",label:this.t("english")}],onChange:v=>{window.GM_setValue(Z.LANGUAGE,v),Lt(v==="auto"?Ve():v),this.syncExporterLanguage&&this.syncExporterLanguage(),this.lang=v,this.selectedCategory=this.t("allCategory"),window.GM_getValue(Z.PROMPTS,null)||(this.prompts=Ye()),this.createUI(),this.showToast(this.t("languageChanged"))}},{label:this.t("defaultPanelOpenLabel")||"Open Panel by Default",type:"toggle",value:this.settings.defaultPanelState,onChange:v=>{this.settings.defaultPanelState=v,this.saveSettings()}},{label:this.t("promptQuickMenuEnabledLabel")||"Slash Quick Menu",type:"toggle",value:this.settings.promptQuickMenuEnabled!==!1,onChange:v=>{this.settings.promptQuickMenuEnabled=v,this.saveSettings();try{if(!this.promptQuickMenu)return;v?this.promptQuickMenu.start():this.promptQuickMenu.stop()}catch(E){console.error("[ChatGPT Helper] \u5207\u6362\u5FEB\u901F\u83DC\u5355\u5931\u8D25:",E)}this.showToast(this.t(v?"enabled":"disabled")+" "+this.t("promptQuickMenuEnabledLabel"))}},{label:this.t("shortcutHintLabel")||"Panel Shortcut",type:"button",buttonText:"Alt+Shift+H",onClick:()=>{this.showToast(this.t("shortcutHintDesc"))}},{label:this.t("replayOnboarding")||"Replay Onboarding",type:"button",buttonText:this.t("replayOnboarding"),onClick:()=>this.maybeShowOnboarding({force:!0})}]),T("tabs",this.t("settingsGroupTabs")||"Tabs",[...M(),x("prompts"),x("outline"),x("conversations"),x("export")]),T("reading-navigation",this.t("settingsGroupReadingNavigation")||"Reading & Navigation",[{label:this.t("preventAutoScrollLabel")||"Prevent Auto Scroll",desc:this.t("preventAutoScrollDesc")||"Keep the page from jumping to the latest reply while you are reading earlier content.",type:"toggle",value:this.settings.preventAutoScroll||!1,onChange:v=>{this.settings.preventAutoScroll=v,this.saveSettings(),this.scrollLockManager||(this.scrollLockManager=new Bt(this.adapter)),this.scrollLockManager.setEnabled(v),this.showToast(this.t(v?"enabled":"disabled")+" "+this.t("preventAutoScrollLabel"))}},{label:this.t("enableReadingHistoryLabel")||"Reading History",desc:this.t("enableReadingHistoryDesc")||"Remember the last reading position for each conversation.",type:"toggle",value:this.settings.readingHistory?.persistence!==!1,onChange:v=>{const E=a();E.persistence=v,this.saveSettings(),v&&this.readingProgressManager&&this.readingProgressManager.startRecording(),this.showToast(this.t(v?"enabled":"disabled")+" "+this.t("readingHistory"))}},{label:this.t("autoRestoreLabel")||"Auto Restore Position",desc:this.t("autoRestoreDesc")||"Open a conversation at the last remembered reading position.",type:"toggle",value:this.settings.readingHistory?.autoRestore||!1,onChange:v=>{const E=a();E.autoRestore=v,this.saveSettings(),this.showToast(this.t(v?"enabled":"disabled")+" "+this.t("autoRestoreLabel"))}},{label:this.t("showUserMessagesLabel")||"Show User Messages",desc:this.t("showUserMessagesDesc")||"Include your questions as outline nodes.",type:"toggle",value:this.settings.outline?.showUserQueries!==!1,onChange:v=>{const E=o();E.showUserQueries=v,this.saveSettings(),this.currentTab==="outline"&&this.refreshOutline()}},{label:this.t("outlineSyncScrollLabel")||"Outline Follows Reading Position",desc:this.t("outlineSyncScrollDesc")||"Highlight the matching outline item as you scroll the conversation.",type:"toggle",value:this.settings.outline?.syncScroll!==!1,onChange:v=>{const E=o();E.syncScroll=v,this.saveSettings(),this.outlineManager&&this.outlineManager.updateSyncScrollState()}}]),T("content-processing",this.t("settingsGroupContentProcessing")||"Content Processing",[{label:this.t("enableFormulaCopyLabel")||"Formula Copy",type:"toggle",value:this.settings.formulaCopy?.enabled!==!1,onChange:v=>{const E=s();E.enabled=v,this.saveSettings(),this.copyManager&&(v?this.copyManager.initFormulaCopy():this.copyManager.destroyFormulaCopy())}},{label:this.t("enableTableCopyLabel")||"Table Copy",type:"toggle",value:this.settings.tableCopy?.enabled!==!1,onChange:v=>{const E=l();E.enabled=v,this.saveSettings(),this.copyManager&&(v?this.copyManager.initTableCopy():this.copyManager.destroyTableCopy())}}]),T("browser-tab",this.t("settingsGroupBrowserTab")||"Browser Tab",[{label:this.t("tabAutoRenameLabel")||"Auto Rename Tab",type:"toggle",value:c.enabled!==!1,onChange:v=>{const E=i();E.enabled=v,this.saveSettings(),this.tabRenameManager&&(v?this.tabRenameManager.start():this.tabRenameManager.stop())}},{label:this.t("tabShowStatusLabel")||"Show Generation Status",type:"toggle",value:c.showStatus!==!1,onChange:v=>{const E=i();E.showStatus=v,this.saveSettings(),this.tabRenameManager&&this.tabRenameManager.updateTabName(!0)}},{label:this.t("tabPlaySoundLabel")||"Play Notification Sound",type:"toggle",value:c.notificationSound||!1,onChange:v=>{const E=i();E.notificationSound=v,E.notificationVolume==null&&(E.notificationVolume=.5),this.saveSettings(),this.tabRenameManager&&(v?this.tabRenameManager.ensureNotificationAudioUnlock():this.tabRenameManager.teardownNotificationAudioUnlock()),n()}},c.notificationSound?{label:this.t("tabVolumeLabel")||"Notification Volume",type:"number",value:c.notificationVolume||.5,min:.1,max:1,step:.1,onChange:v=>{const E=i();let C=parseFloat(v);isNaN(C)&&(C=.5),E.notificationVolume=Math.max(.1,Math.min(1,C)),this.saveSettings()}}:null,{label:this.t("tabPrivacyModeLabel")||"Privacy Mode",type:"toggle",value:c.privacyMode||!1,onChange:v=>{const E=i();E.privacyMode=v,this.saveSettings(),this.tabRenameManager&&this.tabRenameManager.updateTabName(!0),n()}},c.privacyMode?{label:this.t("tabPrivacyTitleLabel")||"Privacy Title",type:"text",value:c.privacyTitle||"ChatGPT",onChange:v=>{const E=i();E.privacyTitle=v||"ChatGPT",this.saveSettings(),this.tabRenameManager&&this.tabRenameManager.updateTabName(!0)}}:null]),q(),T("data",this.t("settingsGroupData")||"Backup & Restore",[{label:this.t("backupExportButton")||"Export Backup",desc:this.t("backupExportDesc"),type:"button",buttonText:this.t("backupExportButton"),onClick:()=>this.exportBackupData()},{label:this.t("backupImportButton")||"Import Backup",desc:this.t("backupImportDesc"),type:"button",buttonText:this.t("backupImportButton"),onClick:()=>this.importBackupData()}])].forEach(v=>e.appendChild(v));const N=d("div",{className:"chatgpt-helper-settings-footer"}),D=d("button",{className:"chatgpt-helper-about-btn",type:"button"},this.t("aboutButton")||"About");D.addEventListener("click",v=>{v.preventDefault(),v.stopPropagation(),this.openAboutModal(v.currentTarget)}),N.appendChild(D),e.appendChild(N),t.appendChild(e),r!=null&&(e.scrollTop=r)}},Qn={};function Wn(t,e){const r=Qn,n=typeof r.includeImageAlt=="boolean"?r.includeImageAlt:!0,a=typeof r.includeHtml=="boolean"?r.includeHtml:!0;return Rr(t,n,a)}function Rr(t,e,r){if(Yn(t)){if("value"in t)return t.type==="html"&&!r?"":t.value;if(e&&"alt"in t&&t.alt)return t.alt;if("children"in t)return _r(t.children,e,r)}return Array.isArray(t)?_r(t,e,r):""}function _r(t,e,r){const n=[];let a=-1;for(;++a<t.length;)n[a]=Rr(t[a],e,r);return n.join("")}function Yn(t){return!!(t&&typeof t=="object")}function xe(t,e,r,n){const a=t.length;let o=0,i;if(e<0?e=-e>a?0:a+e:e=e>a?a:e,r=r>0?r:0,n.length<1e4)i=Array.from(n),i.unshift(e,r),t.splice(...i);else for(r&&t.splice(e,r);o<n.length;)i=n.slice(o,o+1e4),i.unshift(e,0),t.splice(...i),o+=1e4,e+=1e4}function de(t,e){return t.length>0?(xe(t,t.length,0,e),t):e}const Fr={}.hasOwnProperty;function Kn(t){const e={};let r=-1;for(;++r<t.length;)Xn(e,t[r]);return e}function Xn(t,e){let r;for(r in e){const a=(Fr.call(t,r)?t[r]:void 0)||(t[r]={}),o=e[r];let i;if(o)for(i in o){Fr.call(a,i)||(a[i]=[]);const s=o[i];Jn(a[i],Array.isArray(s)?s:s?[s]:[])}}}function Jn(t,e){let r=-1;const n=[];for(;++r<e.length;)(e[r].add==="after"?t:n).push(e[r]);xe(t,0,0,n)}const Zn=/[!-\/:-@\[-`\{-~\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]/,ve=Me(/[A-Za-z]/),me=Me(/[\dA-Za-z]/),ea=Me(/[#-'*+\--9=?A-Z^-~]/);function $t(t){return t!==null&&(t<32||t===127)}const Ut=Me(/\d/),ta=Me(/[\dA-Fa-f]/),ra=Me(/[!-/:-@[-`{-~]/);function $(t){return t!==null&&t<-2}function le(t){return t!==null&&(t<0||t===32)}function Y(t){return t===-2||t===-1||t===32}const na=Me(Zn),aa=Me(/\s/);function Me(t){return e;function e(r){return r!==null&&t.test(String.fromCharCode(r))}}function te(t,e,r,n){const a=n?n-1:Number.POSITIVE_INFINITY;let o=0;return i;function i(l){return Y(l)?(t.enter(r),s(l)):e(l)}function s(l){return Y(l)&&o++<a?(t.consume(l),s):(t.exit(r),e(l))}}const oa={tokenize:ia};function ia(t){const e=t.attempt(this.parser.constructs.contentInitial,n,a);let r;return e;function n(s){if(s===null){t.consume(s);return}return t.enter("lineEnding"),t.consume(s),t.exit("lineEnding"),te(t,e,"linePrefix")}function a(s){return t.enter("paragraph"),o(s)}function o(s){const l=t.enter("chunkText",{contentType:"text",previous:r});return r&&(r.next=l),r=l,i(s)}function i(s){if(s===null){t.exit("chunkText"),t.exit("paragraph"),t.consume(s);return}return $(s)?(t.consume(s),t.exit("chunkText"),o):(t.consume(s),i)}}const sa={tokenize:la},Or={tokenize:ha};function la(t){const e=this,r=[];let n=0,a,o,i;return s;function s(x){if(n<r.length){const I=r[n];return e.containerState=I[1],t.attempt(I[0].continuation,l,h)(x)}return h(x)}function l(x){if(n++,e.containerState._closeFlow){e.containerState._closeFlow=void 0,a&&M();const I=e.events.length;let q=I,w;for(;q--;)if(e.events[q][0]==="exit"&&e.events[q][1].type==="chunkFlow"){w=e.events[q][1].end;break}y(n);let N=I;for(;N<e.events.length;)e.events[N][1].end=Object.assign({},w),N++;return xe(e.events,q+1,0,e.events.slice(I)),e.events.length=N,h(x)}return s(x)}function h(x){if(n===r.length){if(!a)return u(x);if(a.currentConstruct&&a.currentConstruct.concrete)return k(x);e.interrupt=!!(a.currentConstruct&&!a._gfmTableDynamicInterruptHack)}return e.containerState={},t.check(Or,p,c)(x)}function p(x){return a&&M(),y(n),u(x)}function c(x){return e.parser.lazy[e.now().line]=n!==r.length,i=e.now().offset,k(x)}function u(x){return e.containerState={},t.attempt(Or,g,k)(x)}function g(x){return n++,r.push([e.currentConstruct,e.containerState]),u(x)}function k(x){if(x===null){a&&M(),y(0),t.consume(x);return}return a=a||e.parser.flow(e.now()),t.enter("chunkFlow",{contentType:"flow",previous:o,_tokenizer:a}),b(x)}function b(x){if(x===null){T(t.exit("chunkFlow"),!0),y(0),t.consume(x);return}return $(x)?(t.consume(x),T(t.exit("chunkFlow")),n=0,e.interrupt=void 0,s):(t.consume(x),b)}function T(x,I){const q=e.sliceStream(x);if(I&&q.push(null),x.previous=o,o&&(o.next=x),o=x,a.defineSkip(x.start),a.write(q),e.parser.lazy[x.start.line]){let w=a.events.length;for(;w--;)if(a.events[w][1].start.offset<i&&(!a.events[w][1].end||a.events[w][1].end.offset>i))return;const N=e.events.length;let D=N,v,E;for(;D--;)if(e.events[D][0]==="exit"&&e.events[D][1].type==="chunkFlow"){if(v){E=e.events[D][1].end;break}v=!0}for(y(n),w=N;w<e.events.length;)e.events[w][1].end=Object.assign({},E),w++;xe(e.events,D+1,0,e.events.slice(N)),e.events.length=w}}function y(x){let I=r.length;for(;I-- >x;){const q=r[I];e.containerState=q[1],q[0].exit.call(e,t)}r.length=x}function M(){a.write([null]),o=void 0,a=void 0,e.containerState._closeFlow=void 0}}function ha(t,e,r){return te(t,t.attempt(this.parser.constructs.document,e,r),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function qr(t){if(t===null||le(t)||aa(t))return 1;if(na(t))return 2}function Gt(t,e,r){const n=[];let a=-1;for(;++a<t.length;){const o=t[a].resolveAll;o&&!n.includes(o)&&(e=o(e,r),n.push(o))}return e}const jt={name:"attention",tokenize:pa,resolveAll:ca};function ca(t,e){let r=-1,n,a,o,i,s,l,h,p;for(;++r<t.length;)if(t[r][0]==="enter"&&t[r][1].type==="attentionSequence"&&t[r][1]._close){for(n=r;n--;)if(t[n][0]==="exit"&&t[n][1].type==="attentionSequence"&&t[n][1]._open&&e.sliceSerialize(t[n][1]).charCodeAt(0)===e.sliceSerialize(t[r][1]).charCodeAt(0)){if((t[n][1]._close||t[r][1]._open)&&(t[r][1].end.offset-t[r][1].start.offset)%3&&!((t[n][1].end.offset-t[n][1].start.offset+t[r][1].end.offset-t[r][1].start.offset)%3))continue;l=t[n][1].end.offset-t[n][1].start.offset>1&&t[r][1].end.offset-t[r][1].start.offset>1?2:1;const c=Object.assign({},t[n][1].end),u=Object.assign({},t[r][1].start);Dr(c,-l),Dr(u,l),i={type:l>1?"strongSequence":"emphasisSequence",start:c,end:Object.assign({},t[n][1].end)},s={type:l>1?"strongSequence":"emphasisSequence",start:Object.assign({},t[r][1].start),end:u},o={type:l>1?"strongText":"emphasisText",start:Object.assign({},t[n][1].end),end:Object.assign({},t[r][1].start)},a={type:l>1?"strong":"emphasis",start:Object.assign({},i.start),end:Object.assign({},s.end)},t[n][1].end=Object.assign({},i.start),t[r][1].start=Object.assign({},s.end),h=[],t[n][1].end.offset-t[n][1].start.offset&&(h=de(h,[["enter",t[n][1],e],["exit",t[n][1],e]])),h=de(h,[["enter",a,e],["enter",i,e],["exit",i,e],["enter",o,e]]),h=de(h,Gt(e.parser.constructs.insideSpan.null,t.slice(n+1,r),e)),h=de(h,[["exit",o,e],["enter",s,e],["exit",s,e],["exit",a,e]]),t[r][1].end.offset-t[r][1].start.offset?(p=2,h=de(h,[["enter",t[r][1],e],["exit",t[r][1],e]])):p=0,xe(t,n-1,r-n+3,h),r=n+h.length-p-2;break}}for(r=-1;++r<t.length;)t[r][1].type==="attentionSequence"&&(t[r][1].type="data");return t}function pa(t,e){const r=this.parser.constructs.attentionMarkers.null,n=this.previous,a=qr(n);let o;return i;function i(l){return o=l,t.enter("attentionSequence"),s(l)}function s(l){if(l===o)return t.consume(l),s;const h=t.exit("attentionSequence"),p=qr(l),c=!p||p===2&&a||r.includes(l),u=!a||a===2&&p||r.includes(n);return h._open=!!(o===42?c:c&&(a||!u)),h._close=!!(o===42?u:u&&(p||!c)),e(l)}}function Dr(t,e){t.column+=e,t.offset+=e,t._bufferIndex+=e}const da={name:"autolink",tokenize:ga};function ga(t,e,r){let n=0;return a;function a(g){return t.enter("autolink"),t.enter("autolinkMarker"),t.consume(g),t.exit("autolinkMarker"),t.enter("autolinkProtocol"),o}function o(g){return ve(g)?(t.consume(g),i):h(g)}function i(g){return g===43||g===45||g===46||me(g)?(n=1,s(g)):h(g)}function s(g){return g===58?(t.consume(g),n=0,l):(g===43||g===45||g===46||me(g))&&n++<32?(t.consume(g),s):(n=0,h(g))}function l(g){return g===62?(t.exit("autolinkProtocol"),t.enter("autolinkMarker"),t.consume(g),t.exit("autolinkMarker"),t.exit("autolink"),e):g===null||g===32||g===60||$t(g)?r(g):(t.consume(g),l)}function h(g){return g===64?(t.consume(g),p):ea(g)?(t.consume(g),h):r(g)}function p(g){return me(g)?c(g):r(g)}function c(g){return g===46?(t.consume(g),n=0,p):g===62?(t.exit("autolinkProtocol").type="autolinkEmail",t.enter("autolinkMarker"),t.consume(g),t.exit("autolinkMarker"),t.exit("autolink"),e):u(g)}function u(g){if((g===45||me(g))&&n++<63){const k=g===45?u:c;return t.consume(g),k}return r(g)}}const ft={tokenize:ua,partial:!0};function ua(t,e,r){return n;function n(o){return Y(o)?te(t,a,"linePrefix")(o):a(o)}function a(o){return o===null||$(o)?e(o):r(o)}}const Hr={name:"blockQuote",tokenize:ma,continuation:{tokenize:ba},exit:fa};function ma(t,e,r){const n=this;return a;function a(i){if(i===62){const s=n.containerState;return s.open||(t.enter("blockQuote",{_container:!0}),s.open=!0),t.enter("blockQuotePrefix"),t.enter("blockQuoteMarker"),t.consume(i),t.exit("blockQuoteMarker"),o}return r(i)}function o(i){return Y(i)?(t.enter("blockQuotePrefixWhitespace"),t.consume(i),t.exit("blockQuotePrefixWhitespace"),t.exit("blockQuotePrefix"),e):(t.exit("blockQuotePrefix"),e(i))}}function ba(t,e,r){const n=this;return a;function a(i){return Y(i)?te(t,o,"linePrefix",n.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(i):o(i)}function o(i){return t.attempt(Hr,e,r)(i)}}function fa(t){t.exit("blockQuote")}const $r={name:"characterEscape",tokenize:xa};function xa(t,e,r){return n;function n(o){return t.enter("characterEscape"),t.enter("escapeMarker"),t.consume(o),t.exit("escapeMarker"),a}function a(o){return ra(o)?(t.enter("characterEscapeValue"),t.consume(o),t.exit("characterEscapeValue"),t.exit("characterEscape"),e):r(o)}}const Ur=document.createElement("i");function Vt(t){const e="&"+t+";";Ur.innerHTML=e;const r=Ur.textContent;return r.charCodeAt(r.length-1)===59&&t!=="semi"||r===e?!1:r}const Gr={name:"characterReference",tokenize:va};function va(t,e,r){const n=this;let a=0,o,i;return s;function s(c){return t.enter("characterReference"),t.enter("characterReferenceMarker"),t.consume(c),t.exit("characterReferenceMarker"),l}function l(c){return c===35?(t.enter("characterReferenceMarkerNumeric"),t.consume(c),t.exit("characterReferenceMarkerNumeric"),h):(t.enter("characterReferenceValue"),o=31,i=me,p(c))}function h(c){return c===88||c===120?(t.enter("characterReferenceMarkerHexadecimal"),t.consume(c),t.exit("characterReferenceMarkerHexadecimal"),t.enter("characterReferenceValue"),o=6,i=ta,p):(t.enter("characterReferenceValue"),o=7,i=Ut,p(c))}function p(c){if(c===59&&a){const u=t.exit("characterReferenceValue");return i===me&&!Vt(n.sliceSerialize(u))?r(c):(t.enter("characterReferenceMarker"),t.consume(c),t.exit("characterReferenceMarker"),t.exit("characterReference"),e)}return i(c)&&a++<o?(t.consume(c),p):r(c)}}const jr={tokenize:wa,partial:!0},Vr={name:"codeFenced",tokenize:ya,concrete:!0};function ya(t,e,r){const n=this,a={tokenize:q,partial:!0};let o=0,i=0,s;return l;function l(w){return h(w)}function h(w){const N=n.events[n.events.length-1];return o=N&&N[1].type==="linePrefix"?N[2].sliceSerialize(N[1],!0).length:0,s=w,t.enter("codeFenced"),t.enter("codeFencedFence"),t.enter("codeFencedFenceSequence"),p(w)}function p(w){return w===s?(i++,t.consume(w),p):i<3?r(w):(t.exit("codeFencedFenceSequence"),Y(w)?te(t,c,"whitespace")(w):c(w))}function c(w){return w===null||$(w)?(t.exit("codeFencedFence"),n.interrupt?e(w):t.check(jr,b,I)(w)):(t.enter("codeFencedFenceInfo"),t.enter("chunkString",{contentType:"string"}),u(w))}function u(w){return w===null||$(w)?(t.exit("chunkString"),t.exit("codeFencedFenceInfo"),c(w)):Y(w)?(t.exit("chunkString"),t.exit("codeFencedFenceInfo"),te(t,g,"whitespace")(w)):w===96&&w===s?r(w):(t.consume(w),u)}function g(w){return w===null||$(w)?c(w):(t.enter("codeFencedFenceMeta"),t.enter("chunkString",{contentType:"string"}),k(w))}function k(w){return w===null||$(w)?(t.exit("chunkString"),t.exit("codeFencedFenceMeta"),c(w)):w===96&&w===s?r(w):(t.consume(w),k)}function b(w){return t.attempt(a,I,T)(w)}function T(w){return t.enter("lineEnding"),t.consume(w),t.exit("lineEnding"),y}function y(w){return o>0&&Y(w)?te(t,M,"linePrefix",o+1)(w):M(w)}function M(w){return w===null||$(w)?t.check(jr,b,I)(w):(t.enter("codeFlowValue"),x(w))}function x(w){return w===null||$(w)?(t.exit("codeFlowValue"),M(w)):(t.consume(w),x)}function I(w){return t.exit("codeFenced"),e(w)}function q(w,N,D){let v=0;return E;function E(R){return w.enter("lineEnding"),w.consume(R),w.exit("lineEnding"),C}function C(R){return w.enter("codeFencedFence"),Y(R)?te(w,A,"linePrefix",n.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(R):A(R)}function A(R){return R===s?(w.enter("codeFencedFenceSequence"),L(R)):D(R)}function L(R){return R===s?(v++,w.consume(R),L):v>=i?(w.exit("codeFencedFenceSequence"),Y(R)?te(w,F,"whitespace")(R):F(R)):D(R)}function F(R){return R===null||$(R)?(w.exit("codeFencedFence"),N(R)):D(R)}}}function wa(t,e,r){const n=this;return a;function a(i){return i===null?r(i):(t.enter("lineEnding"),t.consume(i),t.exit("lineEnding"),o)}function o(i){return n.parser.lazy[n.now().line]?r(i):e(i)}}const Qt={name:"codeIndented",tokenize:Ca},ka={tokenize:Sa,partial:!0};function Ca(t,e,r){const n=this;return a;function a(h){return t.enter("codeIndented"),te(t,o,"linePrefix",5)(h)}function o(h){const p=n.events[n.events.length-1];return p&&p[1].type==="linePrefix"&&p[2].sliceSerialize(p[1],!0).length>=4?i(h):r(h)}function i(h){return h===null?l(h):$(h)?t.attempt(ka,i,l)(h):(t.enter("codeFlowValue"),s(h))}function s(h){return h===null||$(h)?(t.exit("codeFlowValue"),i(h)):(t.consume(h),s)}function l(h){return t.exit("codeIndented"),e(h)}}function Sa(t,e,r){const n=this;return a;function a(i){return n.parser.lazy[n.now().line]?r(i):$(i)?(t.enter("lineEnding"),t.consume(i),t.exit("lineEnding"),a):te(t,o,"linePrefix",5)(i)}function o(i){const s=n.events[n.events.length-1];return s&&s[1].type==="linePrefix"&&s[2].sliceSerialize(s[1],!0).length>=4?e(i):$(i)?a(i):r(i)}}const Ta={name:"codeText",tokenize:Ma,resolve:Aa,previous:Ea};function Aa(t){let e=t.length-4,r=3,n,a;if((t[r][1].type==="lineEnding"||t[r][1].type==="space")&&(t[e][1].type==="lineEnding"||t[e][1].type==="space")){for(n=r;++n<e;)if(t[n][1].type==="codeTextData"){t[r][1].type="codeTextPadding",t[e][1].type="codeTextPadding",r+=2,e-=2;break}}for(n=r-1,e++;++n<=e;)a===void 0?n!==e&&t[n][1].type!=="lineEnding"&&(a=n):(n===e||t[n][1].type==="lineEnding")&&(t[a][1].type="codeTextData",n!==a+2&&(t[a][1].end=t[n-1][1].end,t.splice(a+2,n-a-2),e-=n-a-2,n=a+2),a=void 0);return t}function Ea(t){return t!==96||this.events[this.events.length-1][1].type==="characterEscape"}function Ma(t,e,r){let n=0,a,o;return i;function i(c){return t.enter("codeText"),t.enter("codeTextSequence"),s(c)}function s(c){return c===96?(t.consume(c),n++,s):(t.exit("codeTextSequence"),l(c))}function l(c){return c===null?r(c):c===32?(t.enter("space"),t.consume(c),t.exit("space"),l):c===96?(o=t.enter("codeTextSequence"),a=0,p(c)):$(c)?(t.enter("lineEnding"),t.consume(c),t.exit("lineEnding"),l):(t.enter("codeTextData"),h(c))}function h(c){return c===null||c===32||c===96||$(c)?(t.exit("codeTextData"),l(c)):(t.consume(c),h)}function p(c){return c===96?(t.consume(c),a++,p):a===n?(t.exit("codeTextSequence"),t.exit("codeText"),e(c)):(o.type="codeTextData",h(c))}}function Qr(t){const e={};let r=-1,n,a,o,i,s,l,h;for(;++r<t.length;){for(;r in e;)r=e[r];if(n=t[r],r&&n[1].type==="chunkFlow"&&t[r-1][1].type==="listItemPrefix"&&(l=n[1]._tokenizer.events,o=0,o<l.length&&l[o][1].type==="lineEndingBlank"&&(o+=2),o<l.length&&l[o][1].type==="content"))for(;++o<l.length&&l[o][1].type!=="content";)l[o][1].type==="chunkText"&&(l[o][1]._isInFirstContentOfListItem=!0,o++);if(n[0]==="enter")n[1].contentType&&(Object.assign(e,La(t,r)),r=e[r],h=!0);else if(n[1]._container){for(o=r,a=void 0;o--&&(i=t[o],i[1].type==="lineEnding"||i[1].type==="lineEndingBlank");)i[0]==="enter"&&(a&&(t[a][1].type="lineEndingBlank"),i[1].type="lineEnding",a=o);a&&(n[1].end=Object.assign({},t[a][1].start),s=t.slice(a,r),s.unshift(n),xe(t,a,r-a+1,s))}}return!h}function La(t,e){const r=t[e][1],n=t[e][2];let a=e-1;const o=[],i=r._tokenizer||n.parser[r.contentType](r.start),s=i.events,l=[],h={};let p,c,u=-1,g=r,k=0,b=0;const T=[b];for(;g;){for(;t[++a][1]!==g;);o.push(a),g._tokenizer||(p=n.sliceStream(g),g.next||p.push(null),c&&i.defineSkip(g.start),g._isInFirstContentOfListItem&&(i._gfmTasklistFirstContentOfListItem=!0),i.write(p),g._isInFirstContentOfListItem&&(i._gfmTasklistFirstContentOfListItem=void 0)),c=g,g=g.next}for(g=r;++u<s.length;)s[u][0]==="exit"&&s[u-1][0]==="enter"&&s[u][1].type===s[u-1][1].type&&s[u][1].start.line!==s[u][1].end.line&&(b=u+1,T.push(b),g._tokenizer=void 0,g.previous=void 0,g=g.next);for(i.events=[],g?(g._tokenizer=void 0,g.previous=void 0):T.pop(),u=T.length;u--;){const y=s.slice(T[u],T[u+1]),M=o.pop();l.unshift([M,M+y.length-1]),xe(t,M,2,y)}for(u=-1;++u<l.length;)h[k+l[u][0]]=k+l[u][1],k+=l[u][1]-l[u][0]-1;return h}const Ia={tokenize:Ba,resolve:Na},Pa={tokenize:za,partial:!0};function Na(t){return Qr(t),t}function Ba(t,e){let r;return n;function n(s){return t.enter("content"),r=t.enter("chunkContent",{contentType:"content"}),a(s)}function a(s){return s===null?o(s):$(s)?t.check(Pa,i,o)(s):(t.consume(s),a)}function o(s){return t.exit("chunkContent"),t.exit("content"),e(s)}function i(s){return t.consume(s),t.exit("chunkContent"),r.next=t.enter("chunkContent",{contentType:"content",previous:r}),r=r.next,a}}function za(t,e,r){const n=this;return a;function a(i){return t.exit("chunkContent"),t.enter("lineEnding"),t.consume(i),t.exit("lineEnding"),te(t,o,"linePrefix")}function o(i){if(i===null||$(i))return r(i);const s=n.events[n.events.length-1];return!n.parser.constructs.disable.null.includes("codeIndented")&&s&&s[1].type==="linePrefix"&&s[2].sliceSerialize(s[1],!0).length>=4?e(i):t.interrupt(n.parser.constructs.flow,r,e)(i)}}function Wr(t,e,r,n,a,o,i,s,l){const h=l||Number.POSITIVE_INFINITY;let p=0;return c;function c(y){return y===60?(t.enter(n),t.enter(a),t.enter(o),t.consume(y),t.exit(o),u):y===null||y===32||y===41||$t(y)?r(y):(t.enter(n),t.enter(i),t.enter(s),t.enter("chunkString",{contentType:"string"}),b(y))}function u(y){return y===62?(t.enter(o),t.consume(y),t.exit(o),t.exit(a),t.exit(n),e):(t.enter(s),t.enter("chunkString",{contentType:"string"}),g(y))}function g(y){return y===62?(t.exit("chunkString"),t.exit(s),u(y)):y===null||y===60||$(y)?r(y):(t.consume(y),y===92?k:g)}function k(y){return y===60||y===62||y===92?(t.consume(y),g):g(y)}function b(y){return!p&&(y===null||y===41||le(y))?(t.exit("chunkString"),t.exit(s),t.exit(i),t.exit(n),e(y)):p<h&&y===40?(t.consume(y),p++,b):y===41?(t.consume(y),p--,b):y===null||y===32||y===40||$t(y)?r(y):(t.consume(y),y===92?T:b)}function T(y){return y===40||y===41||y===92?(t.consume(y),b):b(y)}}function Yr(t,e,r,n,a,o){const i=this;let s=0,l;return h;function h(g){return t.enter(n),t.enter(a),t.consume(g),t.exit(a),t.enter(o),p}function p(g){return s>999||g===null||g===91||g===93&&!l||g===94&&!s&&"_hiddenFootnoteSupport"in i.parser.constructs?r(g):g===93?(t.exit(o),t.enter(a),t.consume(g),t.exit(a),t.exit(n),e):$(g)?(t.enter("lineEnding"),t.consume(g),t.exit("lineEnding"),p):(t.enter("chunkString",{contentType:"string"}),c(g))}function c(g){return g===null||g===91||g===93||$(g)||s++>999?(t.exit("chunkString"),p(g)):(t.consume(g),l||(l=!Y(g)),g===92?u:c)}function u(g){return g===91||g===92||g===93?(t.consume(g),s++,c):c(g)}}function Kr(t,e,r,n,a,o){let i;return s;function s(u){return u===34||u===39||u===40?(t.enter(n),t.enter(a),t.consume(u),t.exit(a),i=u===40?41:u,l):r(u)}function l(u){return u===i?(t.enter(a),t.consume(u),t.exit(a),t.exit(n),e):(t.enter(o),h(u))}function h(u){return u===i?(t.exit(o),l(i)):u===null?r(u):$(u)?(t.enter("lineEnding"),t.consume(u),t.exit("lineEnding"),te(t,h,"linePrefix")):(t.enter("chunkString",{contentType:"string"}),p(u))}function p(u){return u===i||u===null||$(u)?(t.exit("chunkString"),h(u)):(t.consume(u),u===92?c:p)}function c(u){return u===i||u===92?(t.consume(u),p):p(u)}}function rt(t,e){let r;return n;function n(a){return $(a)?(t.enter("lineEnding"),t.consume(a),t.exit("lineEnding"),r=!0,n):Y(a)?te(t,n,r?"linePrefix":"lineSuffix")(a):e(a)}}function De(t){return t.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}const Ra={name:"definition",tokenize:Fa},_a={tokenize:Oa,partial:!0};function Fa(t,e,r){const n=this;let a;return o;function o(g){return t.enter("definition"),i(g)}function i(g){return Yr.call(n,t,s,r,"definitionLabel","definitionLabelMarker","definitionLabelString")(g)}function s(g){return a=De(n.sliceSerialize(n.events[n.events.length-1][1]).slice(1,-1)),g===58?(t.enter("definitionMarker"),t.consume(g),t.exit("definitionMarker"),l):r(g)}function l(g){return le(g)?rt(t,h)(g):h(g)}function h(g){return Wr(t,p,r,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(g)}function p(g){return t.attempt(_a,c,c)(g)}function c(g){return Y(g)?te(t,u,"whitespace")(g):u(g)}function u(g){return g===null||$(g)?(t.exit("definition"),n.parser.defined.push(a),e(g)):r(g)}}function Oa(t,e,r){return n;function n(s){return le(s)?rt(t,a)(s):r(s)}function a(s){return Kr(t,o,r,"definitionTitle","definitionTitleMarker","definitionTitleString")(s)}function o(s){return Y(s)?te(t,i,"whitespace")(s):i(s)}function i(s){return s===null||$(s)?e(s):r(s)}}const qa={name:"hardBreakEscape",tokenize:Da};function Da(t,e,r){return n;function n(o){return t.enter("hardBreakEscape"),t.consume(o),a}function a(o){return $(o)?(t.exit("hardBreakEscape"),e(o)):r(o)}}const Ha={name:"headingAtx",tokenize:Ua,resolve:$a};function $a(t,e){let r=t.length-2,n=3,a,o;return t[n][1].type==="whitespace"&&(n+=2),r-2>n&&t[r][1].type==="whitespace"&&(r-=2),t[r][1].type==="atxHeadingSequence"&&(n===r-1||r-4>n&&t[r-2][1].type==="whitespace")&&(r-=n+1===r?2:4),r>n&&(a={type:"atxHeadingText",start:t[n][1].start,end:t[r][1].end},o={type:"chunkText",start:t[n][1].start,end:t[r][1].end,contentType:"text"},xe(t,n,r-n+1,[["enter",a,e],["enter",o,e],["exit",o,e],["exit",a,e]])),t}function Ua(t,e,r){let n=0;return a;function a(p){return t.enter("atxHeading"),o(p)}function o(p){return t.enter("atxHeadingSequence"),i(p)}function i(p){return p===35&&n++<6?(t.consume(p),i):p===null||le(p)?(t.exit("atxHeadingSequence"),s(p)):r(p)}function s(p){return p===35?(t.enter("atxHeadingSequence"),l(p)):p===null||$(p)?(t.exit("atxHeading"),e(p)):Y(p)?te(t,s,"whitespace")(p):(t.enter("atxHeadingText"),h(p))}function l(p){return p===35?(t.consume(p),l):(t.exit("atxHeadingSequence"),s(p))}function h(p){return p===null||p===35||le(p)?(t.exit("atxHeadingText"),s(p)):(t.consume(p),h)}}const Ga=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],Xr=["pre","script","style","textarea"],ja={name:"htmlFlow",tokenize:Ya,resolveTo:Wa,concrete:!0},Va={tokenize:Xa,partial:!0},Qa={tokenize:Ka,partial:!0};function Wa(t){let e=t.length;for(;e--&&!(t[e][0]==="enter"&&t[e][1].type==="htmlFlow"););return e>1&&t[e-2][1].type==="linePrefix"&&(t[e][1].start=t[e-2][1].start,t[e+1][1].start=t[e-2][1].start,t.splice(e-2,2)),t}function Ya(t,e,r){const n=this;let a,o,i,s,l;return h;function h(f){return p(f)}function p(f){return t.enter("htmlFlow"),t.enter("htmlFlowData"),t.consume(f),c}function c(f){return f===33?(t.consume(f),u):f===47?(t.consume(f),o=!0,b):f===63?(t.consume(f),a=3,n.interrupt?e:m):ve(f)?(t.consume(f),i=String.fromCharCode(f),T):r(f)}function u(f){return f===45?(t.consume(f),a=2,g):f===91?(t.consume(f),a=5,s=0,k):ve(f)?(t.consume(f),a=4,n.interrupt?e:m):r(f)}function g(f){return f===45?(t.consume(f),n.interrupt?e:m):r(f)}function k(f){const ne="CDATA[";return f===ne.charCodeAt(s++)?(t.consume(f),s===ne.length?n.interrupt?e:A:k):r(f)}function b(f){return ve(f)?(t.consume(f),i=String.fromCharCode(f),T):r(f)}function T(f){if(f===null||f===47||f===62||le(f)){const ne=f===47,we=i.toLowerCase();return!ne&&!o&&Xr.includes(we)?(a=1,n.interrupt?e(f):A(f)):Ga.includes(i.toLowerCase())?(a=6,ne?(t.consume(f),y):n.interrupt?e(f):A(f)):(a=7,n.interrupt&&!n.parser.lazy[n.now().line]?r(f):o?M(f):x(f))}return f===45||me(f)?(t.consume(f),i+=String.fromCharCode(f),T):r(f)}function y(f){return f===62?(t.consume(f),n.interrupt?e:A):r(f)}function M(f){return Y(f)?(t.consume(f),M):E(f)}function x(f){return f===47?(t.consume(f),E):f===58||f===95||ve(f)?(t.consume(f),I):Y(f)?(t.consume(f),x):E(f)}function I(f){return f===45||f===46||f===58||f===95||me(f)?(t.consume(f),I):q(f)}function q(f){return f===61?(t.consume(f),w):Y(f)?(t.consume(f),q):x(f)}function w(f){return f===null||f===60||f===61||f===62||f===96?r(f):f===34||f===39?(t.consume(f),l=f,N):Y(f)?(t.consume(f),w):D(f)}function N(f){return f===l?(t.consume(f),l=null,v):f===null||$(f)?r(f):(t.consume(f),N)}function D(f){return f===null||f===34||f===39||f===47||f===60||f===61||f===62||f===96||le(f)?q(f):(t.consume(f),D)}function v(f){return f===47||f===62||Y(f)?x(f):r(f)}function E(f){return f===62?(t.consume(f),C):r(f)}function C(f){return f===null||$(f)?A(f):Y(f)?(t.consume(f),C):r(f)}function A(f){return f===45&&a===2?(t.consume(f),H):f===60&&a===1?(t.consume(f),_):f===62&&a===4?(t.consume(f),Q):f===63&&a===3?(t.consume(f),m):f===93&&a===5?(t.consume(f),V):$(f)&&(a===6||a===7)?(t.exit("htmlFlowData"),t.check(Va,W,L)(f)):f===null||$(f)?(t.exit("htmlFlowData"),L(f)):(t.consume(f),A)}function L(f){return t.check(Qa,F,W)(f)}function F(f){return t.enter("lineEnding"),t.consume(f),t.exit("lineEnding"),R}function R(f){return f===null||$(f)?L(f):(t.enter("htmlFlowData"),A(f))}function H(f){return f===45?(t.consume(f),m):A(f)}function _(f){return f===47?(t.consume(f),i="",G):A(f)}function G(f){if(f===62){const ne=i.toLowerCase();return Xr.includes(ne)?(t.consume(f),Q):A(f)}return ve(f)&&i.length<8?(t.consume(f),i+=String.fromCharCode(f),G):A(f)}function V(f){return f===93?(t.consume(f),m):A(f)}function m(f){return f===62?(t.consume(f),Q):f===45&&a===2?(t.consume(f),m):A(f)}function Q(f){return f===null||$(f)?(t.exit("htmlFlowData"),W(f)):(t.consume(f),Q)}function W(f){return t.exit("htmlFlow"),e(f)}}function Ka(t,e,r){const n=this;return a;function a(i){return $(i)?(t.enter("lineEnding"),t.consume(i),t.exit("lineEnding"),o):r(i)}function o(i){return n.parser.lazy[n.now().line]?r(i):e(i)}}function Xa(t,e,r){return n;function n(a){return t.enter("lineEnding"),t.consume(a),t.exit("lineEnding"),t.attempt(ft,e,r)}}const Ja={name:"htmlText",tokenize:Za};function Za(t,e,r){const n=this;let a,o,i;return s;function s(m){return t.enter("htmlText"),t.enter("htmlTextData"),t.consume(m),l}function l(m){return m===33?(t.consume(m),h):m===47?(t.consume(m),q):m===63?(t.consume(m),x):ve(m)?(t.consume(m),D):r(m)}function h(m){return m===45?(t.consume(m),p):m===91?(t.consume(m),o=0,k):ve(m)?(t.consume(m),M):r(m)}function p(m){return m===45?(t.consume(m),g):r(m)}function c(m){return m===null?r(m):m===45?(t.consume(m),u):$(m)?(i=c,_(m)):(t.consume(m),c)}function u(m){return m===45?(t.consume(m),g):c(m)}function g(m){return m===62?H(m):m===45?u(m):c(m)}function k(m){const Q="CDATA[";return m===Q.charCodeAt(o++)?(t.consume(m),o===Q.length?b:k):r(m)}function b(m){return m===null?r(m):m===93?(t.consume(m),T):$(m)?(i=b,_(m)):(t.consume(m),b)}function T(m){return m===93?(t.consume(m),y):b(m)}function y(m){return m===62?H(m):m===93?(t.consume(m),y):b(m)}function M(m){return m===null||m===62?H(m):$(m)?(i=M,_(m)):(t.consume(m),M)}function x(m){return m===null?r(m):m===63?(t.consume(m),I):$(m)?(i=x,_(m)):(t.consume(m),x)}function I(m){return m===62?H(m):x(m)}function q(m){return ve(m)?(t.consume(m),w):r(m)}function w(m){return m===45||me(m)?(t.consume(m),w):N(m)}function N(m){return $(m)?(i=N,_(m)):Y(m)?(t.consume(m),N):H(m)}function D(m){return m===45||me(m)?(t.consume(m),D):m===47||m===62||le(m)?v(m):r(m)}function v(m){return m===47?(t.consume(m),H):m===58||m===95||ve(m)?(t.consume(m),E):$(m)?(i=v,_(m)):Y(m)?(t.consume(m),v):H(m)}function E(m){return m===45||m===46||m===58||m===95||me(m)?(t.consume(m),E):C(m)}function C(m){return m===61?(t.consume(m),A):$(m)?(i=C,_(m)):Y(m)?(t.consume(m),C):v(m)}function A(m){return m===null||m===60||m===61||m===62||m===96?r(m):m===34||m===39?(t.consume(m),a=m,L):$(m)?(i=A,_(m)):Y(m)?(t.consume(m),A):(t.consume(m),F)}function L(m){return m===a?(t.consume(m),a=void 0,R):m===null?r(m):$(m)?(i=L,_(m)):(t.consume(m),L)}function F(m){return m===null||m===34||m===39||m===60||m===61||m===96?r(m):m===47||m===62||le(m)?v(m):(t.consume(m),F)}function R(m){return m===47||m===62||le(m)?v(m):r(m)}function H(m){return m===62?(t.consume(m),t.exit("htmlTextData"),t.exit("htmlText"),e):r(m)}function _(m){return t.exit("htmlTextData"),t.enter("lineEnding"),t.consume(m),t.exit("lineEnding"),G}function G(m){return Y(m)?te(t,V,"linePrefix",n.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(m):V(m)}function V(m){return t.enter("htmlTextData"),i(m)}}const Wt={name:"labelEnd",tokenize:oo,resolveTo:ao,resolveAll:no},eo={tokenize:io},to={tokenize:so},ro={tokenize:lo};function no(t){let e=-1;for(;++e<t.length;){const r=t[e][1];(r.type==="labelImage"||r.type==="labelLink"||r.type==="labelEnd")&&(t.splice(e+1,r.type==="labelImage"?4:2),r.type="data",e++)}return t}function ao(t,e){let r=t.length,n=0,a,o,i,s;for(;r--;)if(a=t[r][1],o){if(a.type==="link"||a.type==="labelLink"&&a._inactive)break;t[r][0]==="enter"&&a.type==="labelLink"&&(a._inactive=!0)}else if(i){if(t[r][0]==="enter"&&(a.type==="labelImage"||a.type==="labelLink")&&!a._balanced&&(o=r,a.type!=="labelLink")){n=2;break}}else a.type==="labelEnd"&&(i=r);const l={type:t[o][1].type==="labelLink"?"link":"image",start:Object.assign({},t[o][1].start),end:Object.assign({},t[t.length-1][1].end)},h={type:"label",start:Object.assign({},t[o][1].start),end:Object.assign({},t[i][1].end)},p={type:"labelText",start:Object.assign({},t[o+n+2][1].end),end:Object.assign({},t[i-2][1].start)};return s=[["enter",l,e],["enter",h,e]],s=de(s,t.slice(o+1,o+n+3)),s=de(s,[["enter",p,e]]),s=de(s,Gt(e.parser.constructs.insideSpan.null,t.slice(o+n+4,i-3),e)),s=de(s,[["exit",p,e],t[i-2],t[i-1],["exit",h,e]]),s=de(s,t.slice(i+1)),s=de(s,[["exit",l,e]]),xe(t,o,t.length,s),t}function oo(t,e,r){const n=this;let a=n.events.length,o,i;for(;a--;)if((n.events[a][1].type==="labelImage"||n.events[a][1].type==="labelLink")&&!n.events[a][1]._balanced){o=n.events[a][1];break}return s;function s(u){return o?o._inactive?c(u):(i=n.parser.defined.includes(De(n.sliceSerialize({start:o.end,end:n.now()}))),t.enter("labelEnd"),t.enter("labelMarker"),t.consume(u),t.exit("labelMarker"),t.exit("labelEnd"),l):r(u)}function l(u){return u===40?t.attempt(eo,p,i?p:c)(u):u===91?t.attempt(to,p,i?h:c)(u):i?p(u):c(u)}function h(u){return t.attempt(ro,p,c)(u)}function p(u){return e(u)}function c(u){return o._balanced=!0,r(u)}}function io(t,e,r){return n;function n(c){return t.enter("resource"),t.enter("resourceMarker"),t.consume(c),t.exit("resourceMarker"),a}function a(c){return le(c)?rt(t,o)(c):o(c)}function o(c){return c===41?p(c):Wr(t,i,s,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(c)}function i(c){return le(c)?rt(t,l)(c):p(c)}function s(c){return r(c)}function l(c){return c===34||c===39||c===40?Kr(t,h,r,"resourceTitle","resourceTitleMarker","resourceTitleString")(c):p(c)}function h(c){return le(c)?rt(t,p)(c):p(c)}function p(c){return c===41?(t.enter("resourceMarker"),t.consume(c),t.exit("resourceMarker"),t.exit("resource"),e):r(c)}}function so(t,e,r){const n=this;return a;function a(s){return Yr.call(n,t,o,i,"reference","referenceMarker","referenceString")(s)}function o(s){return n.parser.defined.includes(De(n.sliceSerialize(n.events[n.events.length-1][1]).slice(1,-1)))?e(s):r(s)}function i(s){return r(s)}}function lo(t,e,r){return n;function n(o){return t.enter("reference"),t.enter("referenceMarker"),t.consume(o),t.exit("referenceMarker"),a}function a(o){return o===93?(t.enter("referenceMarker"),t.consume(o),t.exit("referenceMarker"),t.exit("reference"),e):r(o)}}const ho={name:"labelStartImage",tokenize:co,resolveAll:Wt.resolveAll};function co(t,e,r){const n=this;return a;function a(s){return t.enter("labelImage"),t.enter("labelImageMarker"),t.consume(s),t.exit("labelImageMarker"),o}function o(s){return s===91?(t.enter("labelMarker"),t.consume(s),t.exit("labelMarker"),t.exit("labelImage"),i):r(s)}function i(s){return s===94&&"_hiddenFootnoteSupport"in n.parser.constructs?r(s):e(s)}}const po={name:"labelStartLink",tokenize:go,resolveAll:Wt.resolveAll};function go(t,e,r){const n=this;return a;function a(i){return t.enter("labelLink"),t.enter("labelMarker"),t.consume(i),t.exit("labelMarker"),t.exit("labelLink"),o}function o(i){return i===94&&"_hiddenFootnoteSupport"in n.parser.constructs?r(i):e(i)}}const Yt={name:"lineEnding",tokenize:uo};function uo(t,e){return r;function r(n){return t.enter("lineEnding"),t.consume(n),t.exit("lineEnding"),te(t,e,"linePrefix")}}const xt={name:"thematicBreak",tokenize:mo};function mo(t,e,r){let n=0,a;return o;function o(h){return t.enter("thematicBreak"),i(h)}function i(h){return a=h,s(h)}function s(h){return h===a?(t.enter("thematicBreakSequence"),l(h)):n>=3&&(h===null||$(h))?(t.exit("thematicBreak"),e(h)):r(h)}function l(h){return h===a?(t.consume(h),n++,l):(t.exit("thematicBreakSequence"),Y(h)?te(t,s,"whitespace")(h):s(h))}}const he={name:"list",tokenize:xo,continuation:{tokenize:vo},exit:wo},bo={tokenize:ko,partial:!0},fo={tokenize:yo,partial:!0};function xo(t,e,r){const n=this,a=n.events[n.events.length-1];let o=a&&a[1].type==="linePrefix"?a[2].sliceSerialize(a[1],!0).length:0,i=0;return s;function s(g){const k=n.containerState.type||(g===42||g===43||g===45?"listUnordered":"listOrdered");if(k==="listUnordered"?!n.containerState.marker||g===n.containerState.marker:Ut(g)){if(n.containerState.type||(n.containerState.type=k,t.enter(k,{_container:!0})),k==="listUnordered")return t.enter("listItemPrefix"),g===42||g===45?t.check(xt,r,h)(g):h(g);if(!n.interrupt||g===49)return t.enter("listItemPrefix"),t.enter("listItemValue"),l(g)}return r(g)}function l(g){return Ut(g)&&++i<10?(t.consume(g),l):(!n.interrupt||i<2)&&(n.containerState.marker?g===n.containerState.marker:g===41||g===46)?(t.exit("listItemValue"),h(g)):r(g)}function h(g){return t.enter("listItemMarker"),t.consume(g),t.exit("listItemMarker"),n.containerState.marker=n.containerState.marker||g,t.check(ft,n.interrupt?r:p,t.attempt(bo,u,c))}function p(g){return n.containerState.initialBlankLine=!0,o++,u(g)}function c(g){return Y(g)?(t.enter("listItemPrefixWhitespace"),t.consume(g),t.exit("listItemPrefixWhitespace"),u):r(g)}function u(g){return n.containerState.size=o+n.sliceSerialize(t.exit("listItemPrefix"),!0).length,e(g)}}function vo(t,e,r){const n=this;return n.containerState._closeFlow=void 0,t.check(ft,a,o);function a(s){return n.containerState.furtherBlankLines=n.containerState.furtherBlankLines||n.containerState.initialBlankLine,te(t,e,"listItemIndent",n.containerState.size+1)(s)}function o(s){return n.containerState.furtherBlankLines||!Y(s)?(n.containerState.furtherBlankLines=void 0,n.containerState.initialBlankLine=void 0,i(s)):(n.containerState.furtherBlankLines=void 0,n.containerState.initialBlankLine=void 0,t.attempt(fo,e,i)(s))}function i(s){return n.containerState._closeFlow=!0,n.interrupt=void 0,te(t,t.attempt(he,e,r),"linePrefix",n.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(s)}}function yo(t,e,r){const n=this;return te(t,a,"listItemIndent",n.containerState.size+1);function a(o){const i=n.events[n.events.length-1];return i&&i[1].type==="listItemIndent"&&i[2].sliceSerialize(i[1],!0).length===n.containerState.size?e(o):r(o)}}function wo(t){t.exit(this.containerState.type)}function ko(t,e,r){const n=this;return te(t,a,"listItemPrefixWhitespace",n.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function a(o){const i=n.events[n.events.length-1];return!Y(o)&&i&&i[1].type==="listItemPrefixWhitespace"?e(o):r(o)}}const Jr={name:"setextUnderline",tokenize:So,resolveTo:Co};function Co(t,e){let r=t.length,n,a,o;for(;r--;)if(t[r][0]==="enter"){if(t[r][1].type==="content"){n=r;break}t[r][1].type==="paragraph"&&(a=r)}else t[r][1].type==="content"&&t.splice(r,1),!o&&t[r][1].type==="definition"&&(o=r);const i={type:"setextHeading",start:Object.assign({},t[a][1].start),end:Object.assign({},t[t.length-1][1].end)};return t[a][1].type="setextHeadingText",o?(t.splice(a,0,["enter",i,e]),t.splice(o+1,0,["exit",t[n][1],e]),t[n][1].end=Object.assign({},t[o][1].end)):t[n][1]=i,t.push(["exit",i,e]),t}function So(t,e,r){const n=this;let a;return o;function o(h){let p=n.events.length,c;for(;p--;)if(n.events[p][1].type!=="lineEnding"&&n.events[p][1].type!=="linePrefix"&&n.events[p][1].type!=="content"){c=n.events[p][1].type==="paragraph";break}return!n.parser.lazy[n.now().line]&&(n.interrupt||c)?(t.enter("setextHeadingLine"),a=h,i(h)):r(h)}function i(h){return t.enter("setextHeadingLineSequence"),s(h)}function s(h){return h===a?(t.consume(h),s):(t.exit("setextHeadingLineSequence"),Y(h)?te(t,l,"lineSuffix")(h):l(h))}function l(h){return h===null||$(h)?(t.exit("setextHeadingLine"),e(h)):r(h)}}const To={tokenize:Ao};function Ao(t){const e=this,r=t.attempt(ft,n,t.attempt(this.parser.constructs.flowInitial,a,te(t,t.attempt(this.parser.constructs.flow,a,t.attempt(Ia,a)),"linePrefix")));return r;function n(o){if(o===null){t.consume(o);return}return t.enter("lineEndingBlank"),t.consume(o),t.exit("lineEndingBlank"),e.currentConstruct=void 0,r}function a(o){if(o===null){t.consume(o);return}return t.enter("lineEnding"),t.consume(o),t.exit("lineEnding"),e.currentConstruct=void 0,r}}const Eo={resolveAll:en()},Mo=Zr("string"),Lo=Zr("text");function Zr(t){return{tokenize:e,resolveAll:en(t==="text"?Io:void 0)};function e(r){const n=this,a=this.parser.constructs[t],o=r.attempt(a,i,s);return i;function i(p){return h(p)?o(p):s(p)}function s(p){if(p===null){r.consume(p);return}return r.enter("data"),r.consume(p),l}function l(p){return h(p)?(r.exit("data"),o(p)):(r.consume(p),l)}function h(p){if(p===null)return!0;const c=a[p];let u=-1;if(c)for(;++u<c.length;){const g=c[u];if(!g.previous||g.previous.call(n,n.previous))return!0}return!1}}}function en(t){return e;function e(r,n){let a=-1,o;for(;++a<=r.length;)o===void 0?r[a]&&r[a][1].type==="data"&&(o=a,a++):(!r[a]||r[a][1].type!=="data")&&(a!==o+2&&(r[o][1].end=r[a-1][1].end,r.splice(o+2,a-o-2),a=o+2),o=void 0);return t?t(r,n):r}}function Io(t,e){let r=0;for(;++r<=t.length;)if((r===t.length||t[r][1].type==="lineEnding")&&t[r-1][1].type==="data"){const n=t[r-1][1],a=e.sliceStream(n);let o=a.length,i=-1,s=0,l;for(;o--;){const h=a[o];if(typeof h=="string"){for(i=h.length;h.charCodeAt(i-1)===32;)s++,i--;if(i)break;i=-1}else if(h===-2)l=!0,s++;else if(h!==-1){o++;break}}if(s){const h={type:r===t.length||l||s<2?"lineSuffix":"hardBreakTrailing",start:{line:n.end.line,column:n.end.column-s,offset:n.end.offset-s,_index:n.start._index+o,_bufferIndex:o?i:n.start._bufferIndex+i},end:Object.assign({},n.end)};n.end=Object.assign({},h.start),n.start.offset===n.end.offset?Object.assign(n,h):(t.splice(r,0,["enter",h,e],["exit",h,e]),r+=2)}r++}return t}function Po(t,e,r){let n=Object.assign(r?Object.assign({},r):{line:1,column:1,offset:0},{_index:0,_bufferIndex:-1});const a={},o=[];let i=[],s=[];const l={consume:M,enter:x,exit:I,attempt:N(q),check:N(w),interrupt:N(w,{interrupt:!0})},h={previous:null,code:null,containerState:{},events:[],parser:t,sliceStream:g,sliceSerialize:u,now:k,defineSkip:b,write:c};let p=e.tokenize.call(h,l);return e.resolveAll&&o.push(e),h;function c(C){return i=de(i,C),T(),i[i.length-1]!==null?[]:(D(e,0),h.events=Gt(o,h.events,h),h.events)}function u(C,A){return Bo(g(C),A)}function g(C){return No(i,C)}function k(){const{line:C,column:A,offset:L,_index:F,_bufferIndex:R}=n;return{line:C,column:A,offset:L,_index:F,_bufferIndex:R}}function b(C){a[C.line]=C.column,E()}function T(){let C;for(;n._index<i.length;){const A=i[n._index];if(typeof A=="string")for(C=n._index,n._bufferIndex<0&&(n._bufferIndex=0);n._index===C&&n._bufferIndex<A.length;)y(A.charCodeAt(n._bufferIndex));else y(A)}}function y(C){p=p(C)}function M(C){$(C)?(n.line++,n.column=1,n.offset+=C===-3?2:1,E()):C!==-1&&(n.column++,n.offset++),n._bufferIndex<0?n._index++:(n._bufferIndex++,n._bufferIndex===i[n._index].length&&(n._bufferIndex=-1,n._index++)),h.previous=C}function x(C,A){const L=A||{};return L.type=C,L.start=k(),h.events.push(["enter",L,h]),s.push(L),L}function I(C){const A=s.pop();return A.end=k(),h.events.push(["exit",A,h]),A}function q(C,A){D(C,A.from)}function w(C,A){A.restore()}function N(C,A){return L;function L(F,R,H){let _,G,V,m;return Array.isArray(F)?W(F):"tokenize"in F?W([F]):Q(F);function Q(ae){return ge;function ge(ue){const be=ue!==null&&ae[ue],Te=ue!==null&&ae.null,Re=[...Array.isArray(be)?be:be?[be]:[],...Array.isArray(Te)?Te:Te?[Te]:[]];return W(Re)(ue)}}function W(ae){return _=ae,G=0,ae.length===0?H:f(ae[G])}function f(ae){return ge;function ge(ue){return m=v(),V=ae,ae.partial||(h.currentConstruct=ae),ae.name&&h.parser.constructs.disable.null.includes(ae.name)?we():ae.tokenize.call(A?Object.assign(Object.create(h),A):h,l,ne,we)(ue)}}function ne(ae){return C(V,m),R}function we(ae){return m.restore(),++G<_.length?f(_[G]):H}}}function D(C,A){C.resolveAll&&!o.includes(C)&&o.push(C),C.resolve&&xe(h.events,A,h.events.length-A,C.resolve(h.events.slice(A),h)),C.resolveTo&&(h.events=C.resolveTo(h.events,h))}function v(){const C=k(),A=h.previous,L=h.currentConstruct,F=h.events.length,R=Array.from(s);return{restore:H,from:F};function H(){n=C,h.previous=A,h.currentConstruct=L,h.events.length=F,s=R,E()}}function E(){n.line in a&&n.column<2&&(n.column=a[n.line],n.offset+=a[n.line]-1)}}function No(t,e){const r=e.start._index,n=e.start._bufferIndex,a=e.end._index,o=e.end._bufferIndex;let i;if(r===a)i=[t[r].slice(n,o)];else{if(i=t.slice(r,a),n>-1){const s=i[0];typeof s=="string"?i[0]=s.slice(n):i.shift()}o>0&&i.push(t[a].slice(0,o))}return i}function Bo(t,e){let r=-1;const n=[];let a;for(;++r<t.length;){const o=t[r];let i;if(typeof o=="string")i=o;else switch(o){case-5:{i="\r";break}case-4:{i=`
`;break}case-3:{i=`\r
`;break}case-2:{i=e?" ":"	";break}case-1:{if(!e&&a)continue;i=" ";break}default:i=String.fromCharCode(o)}a=o===-2,n.push(i)}return n.join("")}const zo=Object.freeze(Object.defineProperty({__proto__:null,attentionMarkers:{null:[42,95]},contentInitial:{91:Ra},disable:{null:[]},document:{42:he,43:he,45:he,48:he,49:he,50:he,51:he,52:he,53:he,54:he,55:he,56:he,57:he,62:Hr},flow:{35:Ha,42:xt,45:[Jr,xt],60:ja,61:Jr,95:xt,96:Vr,126:Vr},flowInitial:{[-2]:Qt,[-1]:Qt,32:Qt},insideSpan:{null:[jt,Eo]},string:{38:Gr,92:$r},text:{[-5]:Yt,[-4]:Yt,[-3]:Yt,33:ho,38:Gr,42:jt,60:[da,Ja],91:po,92:[qa,$r],93:Wt,95:jt,96:Ta}},Symbol.toStringTag,{value:"Module"}));function Ro(t){const r=Kn([zo,...(t||{}).extensions||[]]),n={defined:[],lazy:{},constructs:r,content:a(oa),document:a(sa),flow:a(To),string:a(Mo),text:a(Lo)};return n;function a(o){return i;function i(s){return Po(n,o,s)}}}const tn=/[\0\t\n\r]/g;function _o(){let t=1,e="",r=!0,n;return a;function a(o,i,s){const l=[];let h,p,c,u,g;for(o=e+o.toString(i),c=0,e="",r&&(o.charCodeAt(0)===65279&&c++,r=void 0);c<o.length;){if(tn.lastIndex=c,h=tn.exec(o),u=h&&h.index!==void 0?h.index:o.length,g=o.charCodeAt(u),!h){e=o.slice(c);break}if(g===10&&c===u&&n)l.push(-3),n=void 0;else switch(n&&(l.push(-5),n=void 0),c<u&&(l.push(o.slice(c,u)),t+=u-c),g){case 0:{l.push(65533),t++;break}case 9:{for(p=Math.ceil(t/4)*4,l.push(-2);t++<p;)l.push(-1);break}case 10:{l.push(-4),t=1;break}default:n=!0,t=1}c=u+1}return s&&(n&&l.push(-5),e&&l.push(e),l.push(null)),l}}function Fo(t){for(;!Qr(t););return t}function rn(t,e){const r=Number.parseInt(t,e);return r<9||r===11||r>13&&r<32||r>126&&r<160||r>55295&&r<57344||r>64975&&r<65008||(r&65535)===65535||(r&65535)===65534||r>1114111?"\uFFFD":String.fromCharCode(r)}const Oo=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function qo(t){return t.replace(Oo,Do)}function Do(t,e,r){if(e)return e;if(r.charCodeAt(0)===35){const a=r.charCodeAt(1),o=a===120||a===88;return rn(r.slice(o?2:1),o?16:10)}return Vt(r)||t}function vt(t){return!t||typeof t!="object"?"":"position"in t||"type"in t?nn(t.position):"start"in t||"end"in t?nn(t):"line"in t||"column"in t?Kt(t):""}function Kt(t){return an(t&&t.line)+":"+an(t&&t.column)}function nn(t){return Kt(t&&t.start)+"-"+Kt(t&&t.end)}function an(t){return t&&typeof t=="number"?t:1}const on={}.hasOwnProperty,Ho=function(t,e,r){return typeof e!="string"&&(r=e,e=void 0),$o(r)(Fo(Ro(r).document().write(_o()(t,e,!0))))};function $o(t){const e={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:s(X),autolinkProtocol:C,autolinkEmail:C,atxHeading:s(at),blockQuote:s(Re),characterEscape:C,characterReference:C,codeFenced:s($e),codeFencedFenceInfo:l,codeFencedFenceMeta:l,codeIndented:s($e,l),codeText:s(_e,l),codeTextData:C,data:C,codeFlowValue:C,definition:s(yt),definitionDestinationString:l,definitionLabelString:l,definitionTitleString:l,emphasis:s(wt),hardBreakEscape:s(Ue),hardBreakTrailing:s(Ue),htmlFlow:s(Ge,l),htmlFlowData:C,htmlText:s(Ge,l),htmlTextData:C,image:s(O),label:l,link:s(X),listItem:s(Zt),listItemValue:k,listOrdered:s(Pe,g),listUnordered:s(Pe),paragraph:s(ai),reference:we,referenceString:l,resourceDestinationString:l,resourceTitleString:l,setextHeading:s(at),strong:s(oi),thematicBreak:s(si)},exit:{atxHeading:p(),atxHeadingSequence:N,autolink:p(),autolinkEmail:Te,autolinkProtocol:be,blockQuote:p(),characterEscapeValue:A,characterReferenceMarkerHexadecimal:ge,characterReferenceMarkerNumeric:ge,characterReferenceValue:ue,codeFenced:p(M),codeFencedFence:y,codeFencedFenceInfo:b,codeFencedFenceMeta:T,codeFlowValue:A,codeIndented:p(x),codeText:p(_),codeTextData:A,data:A,definition:p(),definitionDestinationString:w,definitionLabelString:I,definitionTitleString:q,emphasis:p(),hardBreakEscape:p(F),hardBreakTrailing:p(F),htmlFlow:p(R),htmlFlowData:A,htmlText:p(H),htmlTextData:A,image:p(V),label:Q,labelText:m,lineEnding:L,link:p(G),listItem:p(),listOrdered:p(),listUnordered:p(),paragraph:p(),referenceString:ae,resourceDestinationString:W,resourceTitleString:f,resource:ne,setextHeading:p(E),setextHeadingLineSequence:v,setextHeadingText:D,strong:p(),thematicBreak:p()}};sn(e,(t||{}).mdastExtensions||[]);const r={};return n;function n(S){let P={type:"root",children:[]};const U={stack:[P],tokenStack:[],config:e,enter:h,exit:c,buffer:l,resume:u,setData:o,getData:i},J=[];let ee=-1;for(;++ee<S.length;)if(S[ee][1].type==="listOrdered"||S[ee][1].type==="listUnordered")if(S[ee][0]==="enter")J.push(ee);else{const fe=J.pop();ee=a(S,fe,ee)}for(ee=-1;++ee<S.length;){const fe=e[S[ee][0]];on.call(fe,S[ee][1].type)&&fe[S[ee][1].type].call(Object.assign({sliceSerialize:S[ee][2].sliceSerialize},U),S[ee][1])}if(U.tokenStack.length>0){const fe=U.tokenStack[U.tokenStack.length-1];(fe[1]||ln).call(U,void 0,fe[0])}for(P.position={start:Le(S.length>0?S[0][1].start:{line:1,column:1,offset:0}),end:Le(S.length>0?S[S.length-2][1].end:{line:1,column:1,offset:0})},ee=-1;++ee<e.transforms.length;)P=e.transforms[ee](P)||P;return P}function a(S,P,U){let J=P-1,ee=-1,fe=!1,Ne,Ae,ot,it;for(;++J<=U;){const oe=S[J];if(oe[1].type==="listUnordered"||oe[1].type==="listOrdered"||oe[1].type==="blockQuote"?(oe[0]==="enter"?ee++:ee--,it=void 0):oe[1].type==="lineEndingBlank"?oe[0]==="enter"&&(Ne&&!it&&!ee&&!ot&&(ot=J),it=void 0):oe[1].type==="linePrefix"||oe[1].type==="listItemValue"||oe[1].type==="listItemMarker"||oe[1].type==="listItemPrefix"||oe[1].type==="listItemPrefixWhitespace"||(it=void 0),!ee&&oe[0]==="enter"&&oe[1].type==="listItemPrefix"||ee===-1&&oe[0]==="exit"&&(oe[1].type==="listUnordered"||oe[1].type==="listOrdered")){if(Ne){let er=J;for(Ae=void 0;er--;){const Ee=S[er];if(Ee[1].type==="lineEnding"||Ee[1].type==="lineEndingBlank"){if(Ee[0]==="exit")continue;Ae&&(S[Ae][1].type="lineEndingBlank",fe=!0),Ee[1].type="lineEnding",Ae=er}else if(!(Ee[1].type==="linePrefix"||Ee[1].type==="blockQuotePrefix"||Ee[1].type==="blockQuotePrefixWhitespace"||Ee[1].type==="blockQuoteMarker"||Ee[1].type==="listItemIndent"))break}ot&&(!Ae||ot<Ae)&&(Ne._spread=!0),Ne.end=Object.assign({},Ae?S[Ae][1].start:oe[1].end),S.splice(Ae||J,0,["exit",Ne,oe[2]]),J++,U++}oe[1].type==="listItemPrefix"&&(Ne={type:"listItem",_spread:!1,start:Object.assign({},oe[1].start),end:void 0},S.splice(J,0,["enter",Ne,oe[2]]),J++,U++,ot=void 0,it=!0)}}return S[P][1]._spread=fe,U}function o(S,P){r[S]=P}function i(S){return r[S]}function s(S,P){return U;function U(J){h.call(this,S(J),J),P&&P.call(this,J)}}function l(){this.stack.push({type:"fragment",children:[]})}function h(S,P,U){return this.stack[this.stack.length-1].children.push(S),this.stack.push(S),this.tokenStack.push([P,U]),S.position={start:Le(P.start)},S}function p(S){return P;function P(U){S&&S.call(this,U),c.call(this,U)}}function c(S,P){const U=this.stack.pop(),J=this.tokenStack.pop();if(J)J[0].type!==S.type&&(P?P.call(this,S,J[0]):(J[1]||ln).call(this,S,J[0]));else throw new Error("Cannot close `"+S.type+"` ("+vt({start:S.start,end:S.end})+"): it\u2019s not open");return U.position.end=Le(S.end),U}function u(){return Wn(this.stack.pop())}function g(){o("expectingFirstListItemValue",!0)}function k(S){if(i("expectingFirstListItemValue")){const P=this.stack[this.stack.length-2];P.start=Number.parseInt(this.sliceSerialize(S),10),o("expectingFirstListItemValue")}}function b(){const S=this.resume(),P=this.stack[this.stack.length-1];P.lang=S}function T(){const S=this.resume(),P=this.stack[this.stack.length-1];P.meta=S}function y(){i("flowCodeInside")||(this.buffer(),o("flowCodeInside",!0))}function M(){const S=this.resume(),P=this.stack[this.stack.length-1];P.value=S.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),o("flowCodeInside")}function x(){const S=this.resume(),P=this.stack[this.stack.length-1];P.value=S.replace(/(\r?\n|\r)$/g,"")}function I(S){const P=this.resume(),U=this.stack[this.stack.length-1];U.label=P,U.identifier=De(this.sliceSerialize(S)).toLowerCase()}function q(){const S=this.resume(),P=this.stack[this.stack.length-1];P.title=S}function w(){const S=this.resume(),P=this.stack[this.stack.length-1];P.url=S}function N(S){const P=this.stack[this.stack.length-1];if(!P.depth){const U=this.sliceSerialize(S).length;P.depth=U}}function D(){o("setextHeadingSlurpLineEnding",!0)}function v(S){const P=this.stack[this.stack.length-1];P.depth=this.sliceSerialize(S).charCodeAt(0)===61?1:2}function E(){o("setextHeadingSlurpLineEnding")}function C(S){const P=this.stack[this.stack.length-1];let U=P.children[P.children.length-1];(!U||U.type!=="text")&&(U=ii(),U.position={start:Le(S.start)},P.children.push(U)),this.stack.push(U)}function A(S){const P=this.stack.pop();P.value+=this.sliceSerialize(S),P.position.end=Le(S.end)}function L(S){const P=this.stack[this.stack.length-1];if(i("atHardBreak")){const U=P.children[P.children.length-1];U.position.end=Le(S.end),o("atHardBreak");return}!i("setextHeadingSlurpLineEnding")&&e.canContainEols.includes(P.type)&&(C.call(this,S),A.call(this,S))}function F(){o("atHardBreak",!0)}function R(){const S=this.resume(),P=this.stack[this.stack.length-1];P.value=S}function H(){const S=this.resume(),P=this.stack[this.stack.length-1];P.value=S}function _(){const S=this.resume(),P=this.stack[this.stack.length-1];P.value=S}function G(){const S=this.stack[this.stack.length-1];if(i("inReference")){const P=i("referenceType")||"shortcut";S.type+="Reference",S.referenceType=P,delete S.url,delete S.title}else delete S.identifier,delete S.label;o("referenceType")}function V(){const S=this.stack[this.stack.length-1];if(i("inReference")){const P=i("referenceType")||"shortcut";S.type+="Reference",S.referenceType=P,delete S.url,delete S.title}else delete S.identifier,delete S.label;o("referenceType")}function m(S){const P=this.sliceSerialize(S),U=this.stack[this.stack.length-2];U.label=qo(P),U.identifier=De(P).toLowerCase()}function Q(){const S=this.stack[this.stack.length-1],P=this.resume(),U=this.stack[this.stack.length-1];if(o("inReference",!0),U.type==="link"){const J=S.children;U.children=J}else U.alt=P}function W(){const S=this.resume(),P=this.stack[this.stack.length-1];P.url=S}function f(){const S=this.resume(),P=this.stack[this.stack.length-1];P.title=S}function ne(){o("inReference")}function we(){o("referenceType","collapsed")}function ae(S){const P=this.resume(),U=this.stack[this.stack.length-1];U.label=P,U.identifier=De(this.sliceSerialize(S)).toLowerCase(),o("referenceType","full")}function ge(S){o("characterReferenceType",S.type)}function ue(S){const P=this.sliceSerialize(S),U=i("characterReferenceType");let J;U?(J=rn(P,U==="characterReferenceMarkerNumeric"?10:16),o("characterReferenceType")):J=Vt(P);const ee=this.stack.pop();ee.value+=J,ee.position.end=Le(S.end)}function be(S){A.call(this,S);const P=this.stack[this.stack.length-1];P.url=this.sliceSerialize(S)}function Te(S){A.call(this,S);const P=this.stack[this.stack.length-1];P.url="mailto:"+this.sliceSerialize(S)}function Re(){return{type:"blockquote",children:[]}}function $e(){return{type:"code",lang:null,meta:null,value:""}}function _e(){return{type:"inlineCode",value:""}}function yt(){return{type:"definition",identifier:"",label:null,title:null,url:""}}function wt(){return{type:"emphasis",children:[]}}function at(){return{type:"heading",depth:void 0,children:[]}}function Ue(){return{type:"break"}}function Ge(){return{type:"html",value:""}}function O(){return{type:"image",title:null,url:"",alt:null}}function X(){return{type:"link",title:null,url:"",children:[]}}function Pe(S){return{type:"list",ordered:S.type==="listOrdered",start:null,spread:S._spread,children:[]}}function Zt(S){return{type:"listItem",spread:S._spread,checked:null,children:[]}}function ai(){return{type:"paragraph",children:[]}}function oi(){return{type:"strong",children:[]}}function ii(){return{type:"text",value:""}}function si(){return{type:"thematicBreak"}}}function Le(t){return{line:t.line,column:t.column,offset:t.offset}}function sn(t,e){let r=-1;for(;++r<e.length;){const n=e[r];Array.isArray(n)?sn(t,n):Uo(t,n)}}function Uo(t,e){let r;for(r in e)if(on.call(e,r)){if(r==="canContainEols"){const n=e[r];n&&t[r].push(...n)}else if(r==="transforms"){const n=e[r];n&&t[r].push(...n)}else if(r==="enter"||r==="exit"){const n=e[r];n&&Object.assign(t[r],n)}}}function ln(t,e){throw t?new Error("Cannot close `"+t.type+"` ("+vt({start:t.start,end:t.end})+"): a different token (`"+e.type+"`, "+vt({start:e.start,end:e.end})+") is open"):new Error("Cannot close document, a token (`"+e.type+"`, "+vt({start:e.start,end:e.end})+") is still open")}const hn=t=>(t||"").trim().replace(/\s+/g," "),Xt=t=>t.value??t.alt??(t.children||[]).map(Xt).join("");function He(t,e,r,n=null,a=0){const o=hn(r)||(a?re("outlineImages").replace("{n}",String(a)):""),i=e===0?100:t==="summary"?80:1/0;return{position:t,level:e,text:o.length>i?o.slice(0,i)+"\u2026":o,isTruncated:o.length>i,element:n}}function cn(t,e,r){if(r==="user"){const{element:i,text:s,imageCount:l}=t.getUserOutlineContent(e);return[He("query",0,s,i,l)].filter(h=>h.text)}const n=t.getMessageContent(e),a=Array.from(n.querySelectorAll('h1, h2, h3, h4, h5, h6, [role="heading"]')).filter(i=>!i.closest('pre, [hidden], [aria-hidden="true"], .sr-only')&&hn(i.textContent));if(a.length)return a.map((i,s)=>{const l=Number(i.tagName.match(/^H([1-6])$/)?.[1]||i.getAttribute("aria-level"))||2;return He(s,Math.max(1,Math.min(6,l)),i.innerText||i.textContent,i)});const o=n.querySelector("p, li")||n;return[He("summary",1,t.getMessageBodyText(o),o)].filter(i=>i.text)}function Go(t){const e=Array.isArray(t.content?.parts)?t.content.parts:[],r=e.filter(i=>typeof i=="string").join(`
`);if(t.author.role==="user"){const i=t.metadata?.attachments,s=e.filter(l=>l?.content_type==="image_asset_pointer").length||(Array.isArray(i)?i.filter(l=>l?.mime_type?.startsWith("image/")).length:0);return[He("query",0,r,null,s)].filter(l=>l.text)}if(!r.trim())return[];const n=[];let a="";const o=i=>{i.type==="heading"?n.push(He(n.length,i.depth,Xt(i))):!a&&i.type==="paragraph"&&(a=Xt(i)),i.children?.forEach(o)};return o(Ho(r)),n.length?n:[He("summary",1,a||r)]}class jo{constructor(e,r,n){this.adapter=e,this.main=r,this.path=n,this.seen=new Map,this.branch=[],this.byId=new Map,this.aliases=new Map,this.ranks=new Map,this.controller=new AbortController}setConversation(e,r=e?.current_node){const n=e?.mapping;if(!r&&n){const i=Object.keys(n).filter(s=>!n[s]?.children?.length);i.length===1&&(r=i[0])}if(!n?.[r])return;const a=[],o=new Set;for(let i=r;i;i=n[i]?.parent){if(o.has(i)||!n[i])return;o.add(i);const s=n[i].message;if(!["user","assistant"].includes(s?.author?.role)||!["text","multimodal_text"].includes(s.content?.content_type)||s.metadata?.is_visually_hidden_from_conversation||s.recipient&&s.recipient!=="all"||s.channel==="analysis")continue;const l=Go(s);l.length&&a.push({id:s.id||i,role:s.author.role,items:l})}this.data=e,this.branchKeys=o,this.branch=a.reverse(),this.byId=new Map(this.branch.map((i,s)=>[i.id,s]));for(const i of this.seen.keys())n[i]&&!o.has(i)&&this.seen.delete(i);this.aliases.clear()}readMounted(e,r=!0){const n=e===document.scrollingElement?0:e.getBoundingClientRect().top+e.clientTop;return this.adapter.getChatMessages().flatMap(a=>{const o=this.adapter.getMessageRole(a);if(o!=="user"&&o!=="assistant")return[];const i=this.adapter.getMessageIdentity(a),s=this.adapter.getMessageSlot(a),l=a.closest("[data-turn-key]")?.getAttribute("data-turn-key");return[{id:i,slot:s,role:o,turn:l,number:this.adapter.getMessageTurnNumber(a),message:a,top:e.scrollTop+a.getBoundingClientRect().top-n,items:r?cn(this.adapter,a,o):null}]})}bind(e){const r=new Map;for(const n of e)if(n.role==="assistant"&&n.turn&&this.byId.has(n.id)){let a=this.byId.get(n.id)-1;for(;a>=0&&this.branch[a].role!=="user";)a--;a>=0&&r.set(n.turn,this.branch[a].id)}for(const n of e)if(!this.byId.has(n.id)&&(n.id===n.slot||n.id.startsWith("anonymous-"))){const a=n.role==="user"&&r.get(n.turn);if(a&&this.aliases.set(n.id,a),!this.aliases.has(n.id)&&n.items?.[0]){const o=this.branch.filter(i=>i.role===n.role&&i.items[0].text===n.items[0].text);o.length===1&&this.aliases.set(n.id,o[0].id)}n.id=this.aliases.get(n.id)||n.id}}update(e){const r=this.adapter.getScrollContainer();if(!r)return[];const n=this.readMounted(r),a=n.findLast(b=>this.data?.mapping?.[b.id]?.message&&!this.branchKeys.has(b.id));if(a){let b=a.id;const T=new Set([b]);for(;this.data.mapping[b]?.children?.length===1;){const y=this.data.mapping[b].children[0];if(T.has(y))break;T.add(y),b=y}this.seen.clear(),this.setConversation(this.data,b)}if(this.data&&this.boundBranch!==this.branch){const b=Array.from(this.seen.values());this.bind(b),this.seen=new Map(b.map(T=>[T.id,T])),this.boundBranch=this.branch}this.bind(n);const o=new Map(Array.from(this.seen.values(),b=>[b.slot,b.id]));for(const b of n){const T=b.slot&&o.get(b.slot);if(!T||T===b.id||this.aliases.get(T)===b.id||this.byId.has(T)&&this.byId.has(b.id))continue;const y=this.ranks.get(T);for(const[M,x]of this.ranks)x>=y&&this.seen.delete(M);this.byId.has(T)&&(this.branch=this.branch.slice(0,this.byId.get(T)),this.byId=new Map(this.branch.map((M,x)=>[M.id,x])))}const i=new Map;for(const{id:b,slot:T,role:y,items:M,top:x,number:I,turn:q}of n)M.length&&(i.set(b,M),this.seen.set(b,{id:b,slot:T,role:y,top:x,number:I,turn:q,items:M.map(w=>({...w,element:null}))}));for(const b of this.aliases.keys())this.seen.delete(b);const s=this.branch.some(b=>this.seen.has(b.id)),l=s||!this.seen.size?this.branch:[],h=(b,T)=>(b.number!=null&&T.number!=null?b.number-T.number:0)||b.top-T.top,p=Array.from(this.seen.values()).sort(h),c=[],u=new Map;let g=null;for(let b=p.length-1;b>=0;b--){const T=p[b];s&&this.byId.has(T.id)?g=T.id:(u.has(g)||u.set(g,[]),u.get(g).push(T))}for(const b of l)u.has(b.id)&&c.push(...u.get(b.id).reverse()),c.push(this.seen.get(b.id)||b);u.has(null)&&c.push(...u.get(null).reverse()),this.ranks=new Map(c.map((b,T)=>[b.id,T]));const k=[];for(const b of c){if(!e&&b.role==="user")continue;const T=new Map;for(const y of i.get(b.id)||b.items){const M=T.get(y.text)||0;T.set(y.text,M+1),k.push({...y,occurrence:M,id:`${this.path}:${b.id}:${y.position}`,messageId:b.id,isUserQuery:b.role==="user",index:k.length})}}return k}resolve(e,r,n){if(location.pathname!==this.path||this.adapter.getChatContainer()!==this.main)return null;const a=this.ranks.get(e.messageId);if(a==null)return null;const o=this.readMounted(r,!1);this.bind(o);const i=o.find(u=>u.id===e.messageId);if(i){const u=cn(this.adapter,i.message,i.role),g=typeof e.position=="number"?u.filter(k=>k.text===e.text)[e.occurrence]:u[0];if(g?.element?.getClientRects().length)return{element:g.element};if(i.message.getClientRects().length)return{estimate:i.top}}n.height!==r.scrollHeight&&(n.height=r.scrollHeight,n.low={rank:0,top:0},n.high={rank:Math.max(1,this.ranks.size),top:r.scrollHeight});for(const u of o){const g=this.ranks.get(u.id);g!=null&&(g<a&&g>=n.low.rank&&(n.low={rank:g,top:u.top+u.message.getBoundingClientRect().height}),g>a&&g<=n.high.rank&&(n.high={rank:g,top:u.top}))}const{low:s,high:l}=n,h=(a-s.rank)/Math.max(1,l.rank-s.rank),p=this.seen.get(e.messageId)?.top,c=!n.triedRemembered&&p!=null?p:s.top+h*(l.top-s.top);return n.triedRemembered=!0,{estimate:c}}}const Vo={refreshOutline(t=!1){const e=this.panel?.querySelector("#outline-content");e&&this.currentTab==="outline"&&this.renderOutline(e,t)},renderOutline(t,e=!1){this.outlineManager||(this.outlineManager=new kr({container:t,settings:this.settings,siteAdapter:this.adapter,onNavigate:(i,s)=>{const l=this.outlineIndex,h={};this.scrollManager.scrollTo({resolveTarget:p=>l.resolve(i,p,h),onComplete:p=>{p.timedOut&&this.showToast(re("outlineTargetUnavailable")),s(p)}})},cancelNavigation:()=>this.scrollManager.cancel(),onJumpBefore:()=>{this.anchorManager&&this.scrollManager&&this.anchorManager.setAnchor(this.scrollManager.scrollTop)},onAutoUpdate:()=>{this.outlineIndex?.path===location.pathname&&this.outlineIndex.main===this.adapter.getChatContainer()&&this.refreshOutline()},onSettingsChange:i=>{var s;(s=this.settings).outline||(s.outline={}),Object.assign(this.settings.outline,i),this.saveSettings()},i18n:re}));const r=this.outlineManager;r.settings=this.settings,(r.container!==t||!t.querySelector("#outline-list"))&&(r.container=t,r.createUI());const n=this.adapter.getChatContainer();(this.outlineIndex?.main!==n||this.outlineIndex?.path!==location.pathname)&&(this.outlineIndex?.controller.abort(),this.outlineIndex=new jo(this.adapter,n,location.pathname));const a=this.outlineIndex,o=zr(a.path);n&&o&&!a.loading&&(!a.requested||e||!r.isActive&&!a.data)&&(a.requested=!0,a.loading=!0,this.backend.json(`/conversation/${encodeURIComponent(o)}`,{signal:a.controller.signal}).then(i=>{a.controller.signal.aborted||a.path!==location.pathname||n!==this.adapter.getChatContainer()||(i?.conversation_id||i?.id||o)===o&&(a.setConversation(i),this.refreshOutline())}).catch(()=>{}).finally(()=>{a.loading=!1})),r.update(a.update(this.settings.outline?.showUserQueries)),r.setActive(this.currentTab==="outline")}};function Qo(t,e,r,n,a){let o=n,i=null,s=null,l=!1;const h=()=>{t.classList.toggle("minimized",o.minimized),t.dataset.dockEdge=o.edge,t.style.setProperty("--gh-quick-bubble-position",o.position)},p=b=>{o={...o,...b},h(),a(o)},c=()=>{const b=s;s=null,b?.cancel(),t.classList.remove("bubble-snapping")},u=({left:b,top:T})=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const y=t.getBoundingClientRect(),M=b-y.left,x=T-y.top;if(Math.hypot(M,x)<1)return;t.classList.add("bubble-snapping");const I=s=t.animate([{transform:`translate(${M}px, ${x}px)`},{transform:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"}),q=()=>{s===I&&c()};I.finished.then(q,q)};r.addEventListener("click",()=>{p({minimized:!0}),e.focus({preventScroll:!0})}),e.addEventListener("click",b=>{if(l&&b.detail>0){l=!1;return}c(),p({minimized:!1}),r.focus()}),e.addEventListener("pointerdown",b=>{if(!b.isPrimary||b.button!==0)return;const T=t.getBoundingClientRect(),y=e.firstElementChild.getBoundingClientRect(),M=y.left+(y.width-T.width)/2;i={id:b.pointerId,x:b.clientX,y:b.clientY,rect:T,originLeft:M,moved:!1},l=!1,e.setPointerCapture(b.pointerId)});const g=b=>{if(!i||b.pointerId!==i.id)return;const T=b.clientX-i.x,y=b.clientY-i.y;if(!i.moved&&Math.hypot(T,y)<5)return;i.moved||(c(),i.moved=!0,t.classList.add("bubble-dragging"));const M=Math.max(0,innerWidth-i.rect.width),x=Math.max(0,innerHeight-i.rect.height);i.left=K(i.originLeft+T,0,M),i.top=K(i.rect.top+y,0,x),t.style.transform=`translate(${i.left}px, ${i.top}px)`},k=b=>{if(!i||b.pointerId!==i.id)return;const T=b.type==="pointerup";T&&g(b);const y=i;if(i=null,l=y.moved,!!y.moved){if(t.classList.remove("bubble-dragging"),t.style.removeProperty("transform"),T){const M=Math.max(0,innerHeight-y.rect.height);p({edge:y.left+y.rect.width/2<innerWidth/2?"left":"right",position:M>0?y.top/M:o.position})}u(y)}};e.addEventListener("pointermove",g),e.addEventListener("pointerup",k),e.addEventListener("pointercancel",k),e.addEventListener("lostpointercapture",k),h()}const Wo={toggleCollapse(t={}){this.isCollapsed=!this.isCollapsed,this.panel.classList.toggle("collapsed",this.isCollapsed),this.updateCollapseButtonState(),this.quickButtonsGroup?.isConnected||this.createCollapsedButtons(),this.quickButtonsGroup.classList.toggle("hidden",!this.isCollapsed),this.updateLayout?.(),t.persist!==!1&&(this.settings.defaultPanelState=!this.isCollapsed,this.saveSettings())},createCollapsedButtons(){document.getElementById("chatgpt-helper-quick-buttons")?.remove();const t=this.quickButtonsGroup=d("div",{id:"chatgpt-helper-quick-buttons",className:"chatgpt-helper-quick-buttons"+(this.isCollapsed?"":" hidden")}),e=this.settings.collapsedButtonsOrder;e.forEach((o,i)=>{const s=Fe[o.id];if(s)if(i>0&&s.isPanelOnly&&!Fe[e[i-1].id]?.isPanelOnly&&t.appendChild(d("div",{className:"chatgpt-helper-btn-divider"})),o.id==="manualAnchor"){const l=d("button",{className:"chatgpt-helper-quick-btn",title:this.t("setAnchor"),id:"manual-anchor-set-btn",type:"button","aria-label":this.t("setAnchor")});l.appendChild(j("pin",{size:18,className:"chatgpt-helper-quick-btn-icon"}));const h=k=>{k.preventDefault(),k.stopPropagation(),k.stopImmediatePropagation(),this.setAnchorManually()};l.addEventListener("click",h,{capture:!1,passive:!1});const p=d("button",{className:"chatgpt-helper-quick-btn"+(this.savedAnchorTop===null?" disabled":""),title:this.savedAnchorTop===null?this.t("noAnchor"):this.t("returnAnchor"),id:"manual-anchor-back-btn",type:"button","aria-label":this.savedAnchorTop===null?this.t("noAnchor"):this.t("returnAnchor")});p.appendChild(j("back",{size:18,className:"chatgpt-helper-quick-btn-icon"}));const c=k=>{k.preventDefault(),k.stopPropagation(),k.stopImmediatePropagation(),this.savedAnchorTop!==null?this.backToManualAnchor():this.showToast(this.t("noAnchor"))};p.addEventListener("click",c,{capture:!1,passive:!1});const u=d("button",{className:"chatgpt-helper-quick-btn"+(this.savedAnchorTop===null?" disabled":""),title:this.t("clearAnchor"),id:"manual-anchor-clear-btn",type:"button","aria-label":this.t("clearAnchor")});u.appendChild(j("close",{size:18,className:"chatgpt-helper-quick-btn-icon"}));const g=k=>{k.preventDefault(),k.stopPropagation(),k.stopImmediatePropagation(),this.savedAnchorTop!==null?this.clearAnchorManually():this.showToast(this.t("noAnchor"))};u.addEventListener("click",g,{capture:!1,passive:!1}),t.appendChild(l),t.appendChild(p),t.appendChild(u)}else{const l=s.labelKey?this.t(s.labelKey):s.label||"",h=d("button",{className:"chatgpt-helper-quick-btn"+(s.isPanelOnly?" panel-only":""),title:l,id:`quick-btn-${o.id}`,type:"button","aria-label":l});h.appendChild(At(s,{size:o.id==="panel"?20:18,className:o.id==="panel"?"chatgpt-helper-quick-btn-logo":"chatgpt-helper-quick-btn-icon",title:l}));const p=this,c=o.id,u=function(g){g.preventDefault(),g.stopPropagation(),g.stopImmediatePropagation();try{c==="scrollTop"?p.scrollToTop():c==="scrollBottom"?p.scrollToBottom():c==="panel"?p.toggleCollapse():c==="anchor"?p.handleAnchorClick():c==="theme"&&p.toggleTheme(g)}catch(k){console.error("[ChatGPT Helper] \u6309\u94AE\u64CD\u4F5C\u5931\u8D25:",c,k,k.stack),p.showToast(`${p.t("operationFailed")}: ${k.message}`)}};h.addEventListener("click",u),o.id==="anchor"&&(p.hasAnchor?h.title=p.t("returnPreviousPosition"):(h.style.opacity="0.4",h.style.cursor="default",h.title=p.t("noAnchor"))),t.appendChild(h)}});const r=d("button",{id:"quick-btn-minimize",className:"chatgpt-helper-quick-btn",type:"button",title:this.t("minimizeQuickButtons"),"aria-label":this.t("minimizeQuickButtons")});r.appendChild(j("minus",{size:18,className:"chatgpt-helper-quick-btn-icon"})),t.appendChild(r);const n=d("button",{id:"quick-btn-bubble",className:"chatgpt-helper-quick-bubble",type:"button",title:this.t("expandQuickButtons"),"aria-label":this.t("expandQuickButtons")}),a=qe({size:34,className:"chatgpt-helper-quick-bubble-logo"});n.appendChild(a),t.appendChild(n),document.body.appendChild(t),Qo(t,n,r,this.settings.quickButtonsState,o=>{this.settings.quickButtonsState=o,this.saveSettings()}),this.updateThemeButtons()},scrollToTop(){const t=this.scrollManager.scrollTop;t>100&&this.anchorManager?.setAnchor(t),this.scrollManager.scrollTo({top:0,behavior:"smooth"})},scrollToBottom(){const t=this.scrollManager.scrollTop;this.scrollManager.isAtBottom()||this.anchorManager?.setAnchor(t),this.scrollManager.scrollTo({top:this.scrollManager.scrollHeight,behavior:"smooth"})},setAnchorManually(){try{const t=this.scrollManager.container;t?this.savedAnchorTop=t.scrollTop||this.scrollManager.scrollTop:this.savedAnchorTop=window.scrollY||0,this.showAnchorMarker(this.savedAnchorTop),this.updateManualAnchorButtons(),this.showToast(this.t("anchorSet"))}catch(t){console.error("[ChatGPT Helper] \u8BBE\u7F6E\u951A\u70B9\u5931\u8D25:",t),this.showToast(this.t("anchorSetFailed"))}},backToManualAnchor(){if(this.savedAnchorTop===null){this.showToast(this.t("noAnchor"));return}this.scrollManager.scrollTo({top:this.savedAnchorTop,behavior:"smooth"})},clearAnchorManually(){this.savedAnchorTop=null,this.hideAnchorMarker(),this.updateManualAnchorButtons(),this.showToast(this.t("anchorCleared"))},showAnchorMarker(t){this.hideAnchorMarker();const e=this.scrollManager.container;if(!e)return;window.getComputedStyle(e).position==="static"&&(e.style.position="relative");const n=d("div",{className:"chatgpt-helper-anchor-marker",id:"chatgpt-helper-anchor-marker",style:`top: ${t}px;`});e.appendChild(n)},hideAnchorMarker(){const t=document.getElementById("chatgpt-helper-anchor-marker");t&&t.remove()},updateManualAnchorButtons(){const t=document.getElementById("manual-anchor-back-btn"),e=document.getElementById("manual-anchor-clear-btn"),r=this.savedAnchorTop!==null;t&&(t.classList.toggle("disabled",!r),t.title=r?this.t("returnAnchor"):this.t("noAnchor"),t.setAttribute("aria-label",t.title)),e&&e.classList.toggle("disabled",!r)},handleAnchorClick(){this.anchorManager?.backToAnchor()||this.showToast(this.t("noAnchorAutoHint")),this.updateAnchorButton()},updateAnchorButton(){const t=this.anchorManager?this.anchorManager.hasAnchor():this.hasAnchor,e=document.getElementById("quick-btn-anchor");e&&(e.style.opacity=t?"1":"0.4",e.style.cursor=t?"pointer":"default",e.title=t?this.t("returnPreviousPosition"):this.t("noAnchor"),e.setAttribute("aria-label",e.title));const r=document.getElementById("scroll-anchor-btn");r&&(t?(r.style.opacity="1",r.style.cursor="pointer",r.title=this.t("returnPreviousPosition"),r.setAttribute("aria-label",r.title)):(r.style.opacity="0.4",r.style.cursor="default",r.title=this.t("noAnchor"),r.setAttribute("aria-label",r.title)))},toggleTheme(t){try{const r=this.detectEffectiveThemeFromDom()==="dark"?"light":"dark";this.applyAppearanceMode(r,{persist:!0,showToast:!0,preferNative:!0}).catch(n=>{console.error("[ChatGPT Helper] \u4E3B\u9898\u5207\u6362\u5931\u8D25:",n,n&&n.stack),this.showToast(this.t("themeSwitchFailed"))})}catch(e){console.error("[ChatGPT Helper] \u4E3B\u9898\u5207\u6362\u5931\u8D25:",e,e.stack),this.showToast(this.t("themeSwitchFailed"))}},monitorTheme(){this.themeScope?.dispose();const t=this.themeScope=new Be,e=()=>{const n=this.detectEffectiveThemeFromDom();n!==this.currentEffectiveTheme&&(this.syncHelperThemeMode(n),this.syncNativeThemeScopes(n),this.settings.themeMode=n,this.updateThemeVisualState())};e();const r={attributes:!0,attributeFilter:["class","data-theme","style"]};t.observe(document.documentElement,r,e),t.observe(document.body,r,e),t.listen(window,"themechange",e),t.listen(document,"themechange",e)},showToast(t){const e=document.getElementById("chatgpt-helper-toast");e&&e.remove();const r=d("div",{id:"chatgpt-helper-toast",className:"chatgpt-helper-toast",role:"status","aria-live":"polite"},t);document.body.appendChild(r),setTimeout(()=>r.remove(),2e3)},bindEvents(){this.pageScope?.dispose();const t=this.pageScope=new Be;let e=location.pathname,r=this.adapter.getChatContainer();const n=()=>{i.disconnect();for(let l=r;l&&l!==document.body;l=l.parentElement)i.observe(l,{attributes:!0,attributeFilter:["class","style"]})},a=()=>{const l=e!==location.pathname;e=location.pathname;const h=this.adapter.getChatContainer(),p=h!==r;r=h,!(!l&&!p)&&(p&&n(),this.updateLayout(),this.queueThemeHostRefresh(),this.outlineIndex&&(this.outlineIndex.path!==e||this.outlineIndex.main!==h)&&(this.outlineIndex.controller.abort(),this.outlineIndex=null),this.promptQuickMenu.resetContext(),this.messageSelectManager.refreshContext(h),this.copyManager.refreshContext(h),this.exporterController?.contextChanged(),this.scrollManager.cancel(),l&&(this.anchorManager?.reset(),this.savedAnchorTop=null,this.hideAnchorMarker(),this.updateManualAnchorButtons()),this.scrollLockManager?.clearCache(),this.scrollLockManager?.refreshContainerListener(),this.readingProgressManager?.stopRecording(),this.readingProgressManager?.startRecording(),this.currentTab==="outline"&&this.refreshOutline(),l&&e.includes("/c/")&&this.conversationManager&&t.schedule("sync-conversations",()=>this.conversationManager.syncConversations(),1500))},o=()=>t.schedule("host",a,120),i=new MutationObserver(o);t.cleanups.push(()=>i.disconnect()),n();const s='main, [role="main"]';t.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-app-shell-active-page","hidden"]},l=>{(e!==location.pathname||l.some(h=>{const{target:p}=h;if(Pt(h)||se(p))return!1;if(h.type==="attributes")return h.attributeName==="data-app-shell-active-page"||p.contains(r)||p.matches(s)||!!p.querySelector(s);if(p.closest(Se))return!1;const c=u=>u.nodeType===1&&(u.matches(s)||u.querySelector(s));return Array.from(h.addedNodes).some(c)||Array.from(h.removedNodes).some(c)}))&&o()}),t.listen(window,"popstate",o),window.navigation&&t.listen(window.navigation,"navigatesuccess",o),t.listen(window,"resize",()=>{t.schedule("resize",()=>{this.updateLayout(),this.queueThemeHostRefresh()},120),o()},{passive:!0})}},pn="chatgpt-helper",Yo=1;function Ko(t){return new Promise((e,r)=>{try{const n=new FileReader;n.onload=()=>{const a=String(n.result||""),o=a.indexOf(",");e(o>=0?a.slice(o+1):a)},n.onerror=()=>r(n.error||new Error("read blob failed")),n.readAsDataURL(t)}catch(n){r(n)}})}function Xo(t,e){const r=atob(String(t||"")),n=new Uint8Array(r.length);for(let a=0;a<r.length;a++)n[a]=r.charCodeAt(a);return new Blob([n],{type:e||"application/octet-stream"})}function Jo(){const t=new Date,e=r=>String(r).padStart(2,"0");return`${t.getFullYear()}${e(t.getMonth()+1)}${e(t.getDate())}-${e(t.getHours())}${e(t.getMinutes())}`}const Zo={async collectBackupData(){const t={},e=window.GM_getValue(Z.PROMPTS,null);t.prompts=Array.isArray(e)?e:this.prompts||[];const r=window.GM_getValue(Z.SETTINGS,null);t.settings=r&&typeof r=="object"?r:typeof this.serializeSettingsForStorage=="function"?this.serializeSettingsForStorage():{},t.language=window.GM_getValue(Z.LANGUAGE,"auto"),t.promptLibraryVersion=window.GM_getValue(Z.PROMPT_LIBRARY_VERSION,null),t.conversations=window.GM_getValue(Z.CONVERSATIONS,null),t.readingProgress=window.GM_getValue(Z.READING_PROGRESS,null),t.themeAssets=[];try{if(this.themeAssetRepository&&typeof this.themeAssetRepository.getAllAssets=="function"){const n=await this.themeAssetRepository.getAllAssets();for(const a of n||[])!a||!a.blob||t.themeAssets.push({id:a.id,mimeType:a.mimeType,size:a.size,createdAt:a.createdAt,dataBase64:await Ko(a.blob)})}}catch(n){console.warn("[ChatGPT Helper] \u5907\u4EFD\u4E3B\u9898\u58C1\u7EB8\u5931\u8D25:",n)}return t},async exportBackupData(){try{const t=await this.collectBackupData(),e={app:pn,formatVersion:Yo,extensionVersion:We,exportedAt:new Date().toISOString(),data:t},r=JSON.stringify(e,null,2),n=new Blob([r],{type:"application/json"}),a=URL.createObjectURL(n),o=d("a",{href:a,download:`chatgpt-helper-backup-${Jo()}.json`});document.body.appendChild(o),o.click(),setTimeout(()=>{o.remove(),URL.revokeObjectURL(a)},1e3),this.showToast(this.t("backupExportSuccess"))}catch(t){console.error("[ChatGPT Helper] \u5BFC\u51FA\u5907\u4EFD\u5931\u8D25:",t),this.showToast(this.t("operationFailed"))}},importBackupData(){try{const t=document.getElementById("gh-backup-import-input");t&&t.remove();const e=d("input",{id:"gh-backup-import-input",type:"file",accept:"application/json,.json"});e.style.display="none",document.body.appendChild(e),e.addEventListener("change",async()=>{const r=e.files&&e.files[0];if(e.remove(),!!r)try{const n=await r.text(),a=JSON.parse(n);if(!a||a.app!==pn||!a.data||typeof a.data!="object"){this.showToast(this.t("backupInvalidFile"));return}if(!confirm(this.t("backupImportConfirm")))return;await this.applyBackupData(a.data)}catch(n){console.error("[ChatGPT Helper] \u5BFC\u5165\u5907\u4EFD\u5931\u8D25:",n),this.showToast(this.t("backupImportFailed"))}}),e.click()}catch(t){console.error("[ChatGPT Helper] \u6253\u5F00\u5907\u4EFD\u6587\u4EF6\u5931\u8D25:",t),this.showToast(this.t("operationFailed"))}},sanitizeBackupData(t){const e={};if(Array.isArray(t.prompts)&&(e.prompts=t.prompts.filter(r=>r&&typeof r=="object").map(r=>{const n={...r};return typeof n.title!="string"&&(n.title=String(n.title??"")),typeof n.content!="string"&&(n.content=String(n.content??"")),n.category!==void 0&&typeof n.category!="string"&&(n.category=String(n.category)),n}).slice(0,5e3)),t.settings&&typeof t.settings=="object"&&!Array.isArray(t.settings)){const r={};Object.keys(t.settings).forEach(n=>{n==="__proto__"||n==="constructor"||n==="prototype"||(r[n]=t.settings[n])}),Number.isFinite(Number(r.panelWidth))&&(r.panelWidth=Math.max(Ke,Math.min(dt,Number(r.panelWidth)))),e.settings=r}if(typeof t.language=="string"&&/^[a-z]{2}(-[A-Za-z0-9]{2,8})?$/.test(t.language)&&(e.language=t.language),t.conversations&&typeof t.conversations=="object"&&!Array.isArray(t.conversations)&&t.conversations.conversations&&typeof t.conversations.conversations=="object"){const r={...t.conversations,conversations:{}};Object.entries(t.conversations.conversations).forEach(([n,a])=>{!a||typeof a!="object"||n==="__proto__"||n==="constructor"||n==="prototype"||(r.conversations[n]=a)}),e.conversations=r}if(t.readingProgress&&typeof t.readingProgress=="object"&&!Array.isArray(t.readingProgress)){const r={};Object.keys(t.readingProgress).forEach(n=>{if(n==="__proto__"||n==="constructor"||n==="prototype")return;const a=t.readingProgress[n];a&&typeof a=="object"&&(r[n]=a)}),e.readingProgress=r}return t.promptLibraryVersion!=null&&Number.isFinite(Number(t.promptLibraryVersion))&&(e.promptLibraryVersion=Number(t.promptLibraryVersion)),e},async applyBackupData(t){const e=this.sanitizeBackupData(t);e.prompts&&window.GM_setValue(Z.PROMPTS,e.prompts),e.settings&&window.GM_setValue(Z.SETTINGS,e.settings),e.language&&window.GM_setValue(Z.LANGUAGE,e.language),e.conversations&&window.GM_setValue(Z.CONVERSATIONS,e.conversations),e.readingProgress&&window.GM_setValue(Z.READING_PROGRESS,e.readingProgress),e.promptLibraryVersion!=null&&window.GM_setValue(Z.PROMPT_LIBRARY_VERSION,e.promptLibraryVersion);let r=0;if(Array.isArray(t.themeAssets)&&t.themeAssets.length>0)try{this.themeAssetRepository||(this.themeAssetRepository=new It);for(const i of t.themeAssets){if(!i||!i.id||!i.dataBase64||!/^[A-Za-z0-9+/=\s]+$/.test(String(i.dataBase64)))continue;const s=Xo(i.dataBase64,i.mimeType);await this.themeAssetRepository.putAsset(s,i.mimeType,i.id),r++}}catch(i){console.warn("[ChatGPT Helper] \u6062\u590D\u4E3B\u9898\u58C1\u7EB8\u5931\u8D25:",i)}const n=Array.isArray(e.prompts)?e.prompts.length:0,a=e.conversations&&e.conversations.conversations?Object.keys(e.conversations.conversations||{}).length:0,o=(this.t("backupIncludeHint")||"").replace("{prompts}",String(n)).replace("{conversations}",String(a)).replace("{assets}",String(r));this.showToast(`${this.t("backupImportSuccess")} \xB7 ${o}`),setTimeout(()=>{try{window.location.reload()}catch(i){console.error("[ChatGPT Helper] \u5237\u65B0\u9875\u9762\u5931\u8D25:",i)}},2500)}},ei=`.gh-tour {
    --tour-surface: #fbfcfa;
    --tour-ink: #202722;
    --tour-muted: #647067;
    --tour-line: rgba(32, 39, 34, .14);
    --tour-soft: #eef1ec;
    position: fixed;
    inset: 0;
    z-index: 2147483001;
    pointer-events: none;
    font-family: var(--gh-font-family, system-ui, sans-serif);
    color: var(--tour-ink);
}
:root[data-gh-mode="dark"] .gh-tour {
    --tour-surface: #222722;
    --tour-ink: #eef2eb;
    --tour-muted: #aeb8ab;
    --tour-line: rgba(238, 242, 235, .17);
    --tour-soft: #30372f;
}
.gh-tour *, .gh-tour *::before, .gh-tour *::after { box-sizing: border-box; }
.gh-tour [hidden] { display: none !important; }
.gh-tour-shade { display: none; position: fixed; inset: 0; background: rgba(16, 22, 18, .38); }
.gh-tour-welcome .gh-tour-shade { display: block; }
.gh-tour-spotlight {
    position: fixed;
    border: 2px solid color-mix(in srgb, var(--gh-primary, #64748b), #c9d7c7 40%);
    border-radius: 12px;
    box-shadow: 0 0 0 9999px rgba(16, 22, 18, .34), 0 0 0 4px rgba(230, 241, 228, .18);
    pointer-events: none;
}
.gh-tour-card {
    position: fixed;
    width: min(360px, calc(100vw - 24px));
    max-height: calc(100dvh - 24px);
    overflow: auto;
    overscroll-behavior: contain;
    padding: 22px;
    border: 1px solid var(--tour-line);
    border-radius: 16px;
    background: var(--tour-surface);
    box-shadow: 0 18px 60px rgba(12, 20, 14, .22);
    pointer-events: auto;
    line-height: 1.5;
    text-align: left;
    animation: gh-tour-enter .18s ease-out;
}
.gh-tour-welcome .gh-tour-card { width: min(440px, calc(100vw - 24px)); padding: 26px; }
.gh-tour-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.gh-tour-brand { display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 13px; font-weight: 650; }
.gh-tour-brand img { flex: none; }
.gh-tour button { font: inherit; cursor: pointer; }
.gh-tour-skip, .gh-tour-back { border: 0; background: transparent; color: var(--tour-muted); padding: 7px 4px; font-size: 13px !important; }
.gh-tour-skip:hover, .gh-tour-back:hover { color: var(--tour-ink); }
.gh-tour-eyebrow { margin: 26px 0 7px; color: var(--tour-muted); font-size: 12px; letter-spacing: .025em; }
.gh-tour h2 { margin: 0; color: var(--tour-ink); font-size: 24px; font-weight: 680; line-height: 1.3; letter-spacing: -.025em; }
.gh-tour-welcome h2 { font-size: 29px; }
.gh-tour h2:focus { outline: none; }
.gh-tour-body { margin: 12px 0 0; color: var(--tour-muted); font-size: 14px; line-height: 1.7; }
.gh-tour-summary { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0 0; font-size: 13px; }
.gh-tour-summary span + span::before { content: '\xB7'; margin-right: 8px; color: var(--tour-muted); }
.gh-tour-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 18px; }
.gh-tour-actions kbd { background: var(--tour-soft); border: 1px solid var(--tour-line); border-radius: 6px; padding: 6px 8px; font: 12px/1.5 ui-monospace, monospace; }
.gh-tour-button { border: 1px solid var(--tour-line); border-radius: 7px; background: transparent; color: var(--tour-ink); padding: 8px 11px; font-size: 13px !important; }
.gh-tour-button:hover { background: var(--tour-soft); }
.gh-tour-button:disabled { opacity: .45; cursor: default; }
.gh-tour-missing { margin: 12px 0 0; font-size: 12px; color: var(--tour-muted); }
.gh-tour-progress { display: flex; gap: 6px; margin-top: 22px; padding-top: 17px; border-top: 1px solid var(--tour-line); }
.gh-tour-progress button { flex: 1; border: 0; border-radius: 6px; background: var(--tour-soft); color: var(--tour-muted); height: 28px; font-size: 12px; }
.gh-tour-progress button.active { background: var(--tour-ink); color: var(--tour-surface); }
.gh-tour-progress button.visited { color: var(--tour-ink); }
.gh-tour-progress button:hover { box-shadow: inset 0 0 0 1px var(--tour-line); }
.gh-tour-footer { display: flex; align-items: center; gap: 16px; margin-top: 16px; }
.gh-tour-primary { margin-left: auto; min-width: 96px; padding: 9px 17px; border: 1px solid transparent; border-radius: 8px; background: var(--tour-ink); color: var(--tour-surface); font-size: 14px !important; font-weight: 600 !important; }
.gh-tour-primary:hover { filter: brightness(1.1); }
.gh-tour button:focus-visible { outline: 2px solid var(--gh-primary, #64748b); outline-offset: 3px; }
@keyframes gh-tour-enter { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
@media (max-width: 760px) {
    .gh-tour-card { width: calc(100vw - 24px); max-height: min(430px, calc(100dvh - 24px)); padding: 18px; }
    .gh-tour-eyebrow { margin-top: 18px; }
    .gh-tour h2 { font-size: 22px; }
    .gh-tour-progress { margin-top: 16px; padding-top: 12px; }
}
@media (prefers-reduced-motion: reduce) { .gh-tour-card { animation: none; } }
`,ye=["prompts","outline","organize","panel","appearance"],Ie="chatgpt-helper-onboarding";class ti{constructor(e,r="welcome"){this.app=e,this.scope=new Be,this.step=ye.includes(r)?r:"welcome",this.initial={tab:e.currentTab,collapsed:e.isCollapsed,focus:document.activeElement,focusText:document.activeElement?.textContent?.trim()},this.closed=!1,this.installStyles(),document.getElementById(`${Ie}-overlay`)?.remove(),this.root=d("div",{id:`${Ie}-overlay`,className:"gh-tour"}),this.shade=d("div",{className:"gh-tour-shade","aria-hidden":"true"}),this.spotlight=d("div",{className:"gh-tour-spotlight","aria-hidden":"true"}),this.card=d("section",{className:"gh-tour-card",role:"dialog","aria-labelledby":`${Ie}-title`,"aria-describedby":`${Ie}-body`}),this.root.append(this.shade,this.spotlight,this.card),document.body.appendChild(this.root);const n=()=>this.scope.schedule("position",()=>this.position(),32);this.scope.listen(window,"resize",n,{passive:!0}),this.scope.listen(document,"scroll",n,{capture:!0,passive:!0}),this.scope.listen(document,"keydown",a=>this.onKeyDown(a),!0),e.panel&&this.scope.observe(e.panel,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class"]},n),this.resizeObserver=new ResizeObserver(n),this.resizeObserver.observe(this.card),e.panel&&this.resizeObserver.observe(e.panel),this.show(this.step)}t(e){return this.app.t(e)}installStyles(){if(document.getElementById(`${Ie}-styles`))return;const e=d("style",{id:`${Ie}-styles`});e.textContent=ei,document.head.appendChild(e)}button(e,r,n,a="gh-tour-button"){const o=d("button",{type:"button",className:a,"data-tour-action":r},e);return o.addEventListener("click",n),o}ensurePanelOpen(){this.app.isCollapsed&&this.app.toggleCollapse({persist:!1})}openTab(e){return this.app.panel?.querySelector(`#${e}-tab`)?(this.ensurePanelOpen(),this.app.currentTab!==e&&this.app.switchTab(e),!0):!1}show(e){this.closed||(this.step=e,e!=="welcome"&&this.ensurePanelOpen(),(e==="prompts"||e==="outline")&&this.openTab(e),this.root.dataset.tourStep=e,this.root.classList.toggle("gh-tour-welcome",e==="welcome"),this.render(),this.position(),this.card.querySelector("h2").focus({preventScroll:!0}),this.store("in-progress"))}render(){this.card.replaceChildren();const e=d("div",{className:"gh-tour-header"}),r=d("div",{className:"gh-tour-brand"});r.append(qe({size:21,title:"ChatGPT Helper"}),d("span",{},"ChatGPT Helper")),e.append(r,this.button(this.t("onboardingSkip"),"skip",()=>this.finish("skipped"),"gh-tour-skip")),this.card.appendChild(e);const n=ye.indexOf(this.step),a=this.step==="welcome"?this.t("onboardingDuration"):`${this.t("onboardingGuide")} \xB7 ${n+1} / ${ye.length}`;this.card.appendChild(d("p",{className:"gh-tour-eyebrow"},a));const o=this.step==="welcome"?"onboardingTitle":`tour_${this.step}_title`;this.card.appendChild(d("h2",{id:`${Ie}-title`,tabindex:-1},this.t(o)));let i=this.t(this.step==="welcome"?"onboardingSubtitle":`tour_${this.step}_body`);if(this.step==="outline"&&!this.app.adapter.getChatMessages().length&&(i=this.t("tour_outline_empty")),this.card.appendChild(d("p",{className:"gh-tour-body",id:`${Ie}-body`},i)),this.step==="welcome"){const c=d("div",{className:"gh-tour-summary"});for(const u of["tour_prompts_label","tour_outline_label","tour_appearance_label"])c.appendChild(d("span",{},this.t(u)));this.card.appendChild(c)}const s=d("div",{className:"gh-tour-actions"});if(this.step==="prompts"){s.appendChild(d("kbd",{},"//"));const c=this.button(this.t("tour_focus_composer"),"composer",()=>{this.app.adapter.findTextarea(),this.app.adapter.textarea?.focus({preventScroll:!0})});this.app.adapter.findTextarea(),c.disabled=!this.app.adapter.textarea,s.appendChild(c)}else if(this.step==="organize")for(const c of["conversations","export"]){const u=this.button(this.t(`tour_open_${c}`),c,()=>{this.openTab(c),this.position()});u.disabled=!this.app.panel?.querySelector(`#${c}-tab`),s.appendChild(u)}else this.step==="panel"?(s.appendChild(d("kbd",{},"Alt+Shift+H")),s.appendChild(this.button(this.t(this.app.isCollapsed?"tour_expand_panel":"tour_collapse_panel"),"panel",()=>{this.app.toggleCollapse({persist:!1}),this.render(),this.position(),this.card.querySelector('[data-tour-action="panel"]').focus({preventScroll:!0})}))):this.step==="appearance"&&s.appendChild(this.button(this.t("tour_open_theme"),"theme",()=>{this.finish("completed"),this.app.openThemeSettingsModal(this.app.panel?.querySelector("#chatgpt-helper-settings-btn"))}));s.childNodes.length&&this.card.appendChild(s),this.missing=d("p",{className:"gh-tour-missing",hidden:!0},this.t("tour_target_missing")),this.card.appendChild(this.missing);const l=d("nav",{className:"gh-tour-progress","aria-label":this.t("onboardingGuide")});ye.forEach((c,u)=>{const g=d("button",{type:"button","data-tour-go":c,"aria-label":`${u+1}. ${this.t(`tour_${c}_label`)}`,title:this.t(`tour_${c}_label`),className:u===n?"active":u<n?"visited":""},`${u+1}`);u===n&&g.setAttribute("aria-current","step"),g.addEventListener("click",()=>this.show(c)),l.appendChild(g)}),this.card.appendChild(l);const h=d("div",{className:"gh-tour-footer"}),p=this.button(this.t("onboardingPrevious"),"prev",()=>this.move(-1),"gh-tour-back");p.hidden=this.step==="welcome",h.appendChild(p),this.step==="welcome"?h.appendChild(this.button(this.t("onboardingStart"),"start",()=>this.show(ye[0]),"gh-tour-primary")):n===ye.length-1?h.appendChild(this.button(this.t("onboardingFinish"),"finish",()=>this.finish("completed"),"gh-tour-primary")):h.appendChild(this.button(this.t("onboardingNext"),"next",()=>this.move(1),"gh-tour-primary")),this.card.appendChild(h)}move(e){const r=ye.indexOf(this.step)+e;r<0?this.show("welcome"):r<ye.length&&this.show(ye[r])}target(){const e=this.app.panel;return e?this.step==="prompts"||this.step==="outline"?e.querySelector(`#${this.step}-content.active`):this.step==="organize"?e.querySelector("#chatgpt-helper-tabs"):this.step==="panel"?this.app.isCollapsed?this.collapsedControl():e.querySelector("#chatgpt-helper-resize-handle"):this.step==="appearance"?e.querySelector("#chatgpt-helper-settings-btn"):null:null}collapsedControl(){return document.getElementById(this.app.settings.quickButtonsState.minimized?"quick-btn-bubble":"quick-btn-panel")}position(){if(this.closed)return;const e=window.innerWidth,r=window.innerHeight,a=this.target()?.getBoundingClientRect(),o=a&&a.width>0&&a.height>0&&a.right>0&&a.left<e;if(this.missing.hidden=this.step==="welcome"||!!o,this.root.classList.toggle("gh-tour-no-target",!o),this.spotlight.hidden=!o,o){const h=Math.max(2,a.left-5),p=Math.max(2,a.top-5);Object.assign(this.spotlight.style,{left:`${h}px`,top:`${p}px`,width:`${Math.max(0,Math.min(e-2,a.right+5)-h)}px`,height:`${Math.max(0,Math.min(r-2,a.bottom+5)-p)}px`})}const i=this.card.getBoundingClientRect();let s=(e-i.width)/2,l=(r-i.height)/2;this.step!=="welcome"&&e<=760?l=r-i.height-12:o&&(a.left>=i.width+28?s=a.left-i.width-18:e-a.right>=i.width+28&&(s=a.right+18),l=a.top+Math.min(a.height,r)/2-i.height/2),this.card.style.left=`${Math.max(12,Math.min(e-i.width-12,s))}px`,this.card.style.top=`${Math.max(12,Math.min(r-i.height-12,l))}px`}onKeyDown(e){e.key==="Escape"?(e.preventDefault(),e.stopImmediatePropagation(),this.finish("skipped")):this.card.contains(e.target)&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&(e.key==="ArrowRight"&&this.step!==ye.at(-1)&&(e.preventDefault(),this.move(1)),e.key==="ArrowLeft"&&this.step!=="welcome"&&(e.preventDefault(),this.move(-1)))}store(e){try{window.GM_setValue(Z.ONBOARDING_DONE,{schemaVersion:1,status:e,step:this.step,updatedAt:new Date().toISOString()})}catch(r){console.warn("[ChatGPT Helper] \u4FDD\u5B58\u5F15\u5BFC\u8FDB\u5EA6\u5931\u8D25:",r)}}finish(e){this.closed||(this.store(e),this.destroy({restore:e!=="completed"}),e==="completed"&&!this.app.destroyed&&(this.ensurePanelOpen(),this.openTab(this.app.panel?.querySelector("#prompts-tab")?"prompts":this.app.getTabOrder()[0]),this.app.panel?.querySelector(".chatgpt-helper-tab.active")?.focus({preventScroll:!0})))}destroy({restore:e=!0}={}){if(this.closed||(this.closed=!0,this.scope.dispose(),this.resizeObserver.disconnect(),this.root.remove(),this.app.onboardingTour===this&&(this.app.onboardingTour=null),!e||this.app.destroyed))return;const r=this.app.panel?.querySelector(`#${this.initial.tab}-content`)?this.initial.tab:this.app.getTabOrder()[0];this.app.currentTab!==r&&this.app.switchTab(r),this.app.isCollapsed!==this.initial.collapsed&&this.app.toggleCollapse({persist:!1});const n=this.initial.focus,a=Array.from(this.app.panel?.querySelectorAll("button")||[]).find(i=>i.textContent.trim()===this.initial.focusText),o=n?.isConnected?n:a||this.app.panel?.querySelector("#chatgpt-helper-settings-btn");this.initial.collapsed?this.collapsedControl()?.focus({preventScroll:!0}):o?.focus({preventScroll:!0})}}const ri={maybeShowOnboarding({force:t=!1}={}){const e=window.GM_getValue(Z.ONBOARDING_DONE,null);if(!(!t&&e&&e.status!=="in-progress")){if(this.onboardingTour&&!this.onboardingTour.closed){this.onboardingTour.card.querySelector("h2")?.focus({preventScroll:!0});return}this.onboardingTour=new ti(this,t?"welcome":e?.step)}},showOnboardingOverlay(){this.maybeShowOnboarding({force:!0})}};class Jt extends Rn{}Object.assign(Jt.prototype,qn,Hn,$n,Un,Gn,jn,Vn,Vo,Wo,Zo,ri);const ni=Object.freeze(Object.defineProperty({__proto__:null,AUTHOR_GITHUB_URL:lr,AnchorManager:vr,CHAT_MESSAGE_SELECTOR:Se,COLLAPSED_BUTTON_DEFS:Fe,ChatGPTAdapter:Lr,ChatGPTClient:qt,ChatGPTHelper:Jt,ConversationManager:br,CopyManager:Mr,DEFAULT_COLLAPSED_BUTTONS_ORDER:ht,DEFAULT_PROMPTS:bn,DEFAULT_SETTINGS:pt,DEFAULT_THEME_CONFIG:pe,EXTENSION_AUTHOR:cr,EXTENSION_LICENSE:pr,EXTENSION_NAME:hr,EXTENSION_VERSION:We,FEATURE_REQUEST_URL:un,HistoryLoader:xr,I18N:je,ISSUE_URL:ir,MessageSelectManager:Ir,OutlineManager:kr,PANEL_WIDTH_MAX:dt,PANEL_WIDTH_MIN:Ke,PROMPT_VARIABLE_PATTERN:st,PromptQuickMenu:Sr,REPO_URL:sr,ReadingProgressManager:yr,SETTING_KEYS:Z,SVG_ICON_DEFS:Tt,ScrollLockManager:Bt,ScrollManager:fr,TAB_DEFINITIONS:Ct,THEME_BACKGROUND_ALLOWED_TYPES:or,THEME_BACKGROUND_DB_NAME:rr,THEME_BACKGROUND_DB_VERSION:nr,THEME_BACKGROUND_MAX_SIZE:ar,THEME_BACKGROUND_STORE:Qe,THEME_HOST_ATTRS:mn,THEME_PRESETS:St,THEME_PRESET_INLINE_VAR_KEYS:gn,THEME_PRESET_MAP:ct,TabRenameManager:Pr,ThemeAssetRepository:It,WidthStyleManager:wr,blendRgbColors:B,buildLinearGradient:ie,buildThemeSurfaceVars:Et,clampNumber:K,clearElement:ce,copyTextToClipboard:ut,createCollapsedButtonIconNode:At,createDefaultPrompts:Ye,createElement:d,createHelperLogoNode:qe,createSvgIconNode:j,createThemeAssetId:mr,detectLanguage:Ve,extractPromptVariables:kt,getCurrentLang:Ze,getExtensionAssetUrl:dr,getExtensionManifestMeta:gr,getExtensionRuntime:Oe,getThemePresetByKey:Ce,hexToRgb:mt,normalizeHexColor:ur,normalizeThemeConfig:Mt,openExternalLink:Xe,parseQuickMenuTrigger:Rt,readingLine:Nt,renderPromptVariables:tr,rgbaFromColor:z,sanitizeConversationUrl:gt,setButtonIcon:ke,setCurrentLang:Lt,t:re,withProductivitySurfaceVars:Je},Symbol.toStringTag,{value:"Module"})),nt=window.__MY_EXT__=window.__MY_EXT__||{};if(nt.helper={...ni},!window.chatgptHelperInitialized){window.chatgptHelperInitialized=!0;const t=document.readyState==="loading"?new Promise(r=>document.addEventListener("DOMContentLoaded",r,{once:!0})):Promise.resolve(),e=nt.storageCacheInitialized?Promise.resolve():new Promise(r=>{window.addEventListener("ch-helper-storage-ready",r,{once:!0})});Promise.all([t,e]).then(async()=>{const r=new Jt,n={buildId:dn,dispose:()=>r.destroy()};nt.application=n;try{await r.ready}catch(a){throw n.dispose(),nt.application===n&&delete nt.application,a}}).catch(r=>{window.chatgptHelperInitialized=!1,console.error("[ChatGPT Helper] \u542F\u52A8\u5931\u8D25:",r)})}})();

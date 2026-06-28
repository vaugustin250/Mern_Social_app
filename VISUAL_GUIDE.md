# 🎨 Visual Guide - Friends & Messaging UI

## Friends Page (`/friends`)

### Tab 1: Friends List
```
╔════════════════════════════════════════════════════════╗
║                    👥 Friends (5)                      ║
╠════════════════════════════════════════════════════════╣
║  [•••] Friends    [✉️] Requests (2)   [🔍] Discover    ║
╠════════════════════════════════════════════════════════╣
║                                                        ║
║  ┌────────────────┐  ┌────────────────┐               ║
║  │     Avatar     │  │     Avatar     │               ║
║  │   (100x100)    │  │   (100x100)    │               ║
║  │   John Doe     │  │  Jane Smith    │               ║
║  │  @johndoe      │  │  @janesmith    │               ║
║  │ Software Dev   │  │   Designer     │               ║
║  │ [Message] [✕]  │  │ [Message] [✕]  │               ║
║  └────────────────┘  └────────────────┘               ║
║                                                        ║
║  [More friends...]                                    ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
```

### Tab 2: Friend Requests
```
╔════════════════════════════════════════════════════════╗
║              Pending Friend Requests (2)               ║
╠════════════════════════════════════════════════════════╣
║  [Avatar] Mike Johnson                                 ║
║           @mikej                                       ║
║           [✓ Accept] [✗ Decline]                       ║
║                                                        ║
║  [Avatar] Sarah Williams                               ║
║           @sarah_w                                     ║
║           [✓ Accept] [✗ Decline]                       ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
```

### Tab 3: Discover
```
╔════════════════════════════════════════════════════════╗
║           Search for users to add as friends          ║
╠════════════════════════════════════════════════════════╣
║  ┌──────────────────────────────────────────────────┐ ║
║  │  🔍 Search for users...                          │ ║
║  └──────────────────────────────────────────────────┘ ║
║                                                        ║
║  [Avatar] Alex Chen                                    ║
║           @alexchen                                    ║
║           Full-stack developer                         ║
║           [+ Add Friend]                               ║
║                                                        ║
║  [Avatar] Emma Garcia                                  ║
║           @emmagarcia                                  ║
║           UX/UI Designer                               ║
║           [+ Add Friend]                               ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
```

---

## Direct Messages Page (`/messages`)

### Full Layout
```
╔═══════════════════════════════════════════════════════════╗
║                   💬 Direct Messages                      ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  ┌──────────────────┐  ┌─────────────────────────────┐   ║
║  │ Conversations    │  │  John Doe              🟢   │   ║
║  ├──────────────────┤  ├─────────────────────────────┤   ║
║  │ [🟢] Alice       │  │                             │   ║
║  │    Hey, how a... │  │                 Hi John! ✓  │   ║
║  │                  │  │                   10:30 AM  │   ║
║  │ [⚫] Bob         │  │                             │   ║
║  │    Thanks!       │  │  I'm good, you?            │   ║
║  │                  │  │               11:00 AM      │   ║
║  │ [🟢] Charlie    │  │                             │   ║
║  │    See you soon  │  │  🟢 Typing...              │   ║
║  │                  │  │                             │   ║
║  │ [⚫] Diana      │  ├─────────────────────────────┤   ║
║  │    Last msg...   │  │ Message input...  [Send] ▶  │   ║
║  │                  │  │                             │   ║
║  └──────────────────┘  └─────────────────────────────┘   ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
```

### Chat Details
```
┌─────────────────────────────────────────────────┐
│  Avatar  John Doe                    🟢 Online   │
│          @johndoe                               │
├─────────────────────────────────────────────────┤
│                                                 │
│  User A:                          Dec 15, 9:30 │
│  "Hey John, how are you?"                      │
│                                                 │
│  User B:                                        │
│  "I'm doing great! How about you?              │
│   Let's catch up soon!"         Dec 15, 9:35   │
│                                                 │
│  User A:                          Dec 15, 10:00│
│  "Sounds good! Coffee tomorrow?"                │
│                                                 │
│  User B:                                        │
│  🟢 Typing...                     Dec 15, 10:15│
│                                                 │
├─────────────────────────────────────────────────┤
│  [Type message...            ] [Send ▶]         │
└─────────────────────────────────────────────────┘
```

---

## Mobile View (< 768px)

### Friends Page Mobile
```
┌──────────────────────┐
│  👥 Friends (5)      │
├──────────────────────┤
│ [•••] [✉️] [🔍]     │
├──────────────────────┤
│                      │
│   ┌──────────────┐   │
│   │   Avatar     │   │
│   │   John Doe   │   │
│   │  @johndoe    │   │
│   │ [Message][✕] │   │
│   └──────────────┘   │
│                      │
│   ┌──────────────┐   │
│   │   Avatar     │   │
│   │  Jane Smith  │   │
│   │ @janesmith   │   │
│   │ [Message][✕] │   │
│   └──────────────┘   │
│                      │
└──────────────────────┘
```

### Messages Page Mobile
```
┌──────────────────────┐
│  💬 Direct Messages  │
├──────────────────────┤
│ [Alice] [Bob] [...] │ ← Horizontal scroll
├──────────────────────┤
│                      │
│  Header:             │
│  John Doe            │
│  🟢 Online           │
│                      │
│  Messages            │
│  ...                 │
│                      │
│  ┌────────────────┐  │
│  │Type msg...     │  │
│  │       [Send] ▶ │  │
│  └────────────────┘  │
│                      │
└──────────────────────┘
```

---

## UI Components Breakdown

### Friend Card Component
```
┌─────────────────────────────┐
│         [Avatar]            │
│      (120x120, rounded)     │
│                             │
│        John Doe             │ ← h3
│       @johndoe              │ ← username
│                             │
│   Software developer        │ ← bio
│   who loves React...        │
│                             │
│  ┌──────────┐  ┌────────┐  │
│  │ Message  │  │ Remove │  │
│  └──────────┘  └────────┘  │
└─────────────────────────────┘
```

### Friend Request Item Component
```
┌──────────────────────────────────────────┐
│  [Avatar]  Mike Johnson                  │
│            @mikej                        │
│                    [✓ Accept] [✗ Decline]│
└──────────────────────────────────────────┘
```

### Conversation Item Component
```
┌─────────────────────────────────────┐
│  [Avatar 🟢]  John Doe              │
│  Last message preview text...       │
└─────────────────────────────────────┘
   ^          ^
   |          |
  User      Status
  Avatar    Indicator
```

### Message Component
```
┌────────────────────────────────┐
│                  (Sent)         │
│  ┌────────────────────────┐    │
│  │ Hey, how are you?  ✓✓  │    │
│  │ 10:30 AM               │    │
│  └────────────────────────┘    │
│                                │
│ (Received)                     │
│  ┌────────────────────────┐    │
│  │ I'm doing great!       │    │
│  │ 10:35 AM               │    │
│  └────────────────────────┘    │
└────────────────────────────────┘
```

---

## Color Scheme

```
Primary Actions:    🔵 #007bff (blue)
Success:           🟢 #28a745 (green)
Danger:            🔴 #dc3545 (red)
Warning:           🟡 #ffc107 (yellow)
Dark Text:         ⬛ #333333
Light Text:        ⬜ #999999
Border:            🟤 #dddddd
Background:        ⚪ #f5f5f5
White Cards:       ⚫ #ffffff
Online:            🟢 #28a745
Offline:           ⚫ #999999
```

---

## Animation Effects

### Typing Indicator
```
●    ●    ●
(animates up/down)
```

### Message Fade-In
```
Opacity: 0 → 1
Transform: translateY(10px) → translateY(0)
Duration: 0.3s
```

### Hover Effects
```
Friend Card:
  - Lift up (translateY -5px)
  - Enhanced shadow

Button:
  - Color change
  - Slight upward movement on hover
```

### Tab Active State
```
Border bottom appears
Color changes to primary
Smooth transition
```

---

## Responsive Breakpoints

```
Desktop:  > 1024px
  - Multi-column layouts
  - Full-width messages
  
Tablet:   768px - 1024px
  - Adjusted spacing
  - Touch-friendly buttons
  
Mobile:   < 768px
  - Single column
  - Horizontal scroll
  - Larger touch targets
  - Stack-based layout
```

---

## Accessibility Features

✅ **Semantic HTML**: Proper heading hierarchy
✅ **Color Contrast**: WCAG compliant
✅ **Keyboard Navigation**: Tab through elements
✅ **ARIA Labels**: Screen reader support
✅ **Focus States**: Visible focus indicators
✅ **Disabled States**: Grayed out appropriately

---

## Dark Mode Adaptation

All components automatically adapt to dark theme:

```css
/* In CSS files */
color: var(--text-color, #333);           /* Light: #333, Dark: #ccc */
background: var(--bg-color, #f5f5f5);     /* Light: white, Dark: #1a1a1a */
border: var(--border-color, #ddd);        /* Light: #ddd, Dark: #333 */
```

---

## Empty States

### Friends Page - No Friends
```
┌─────────────────────────────────┐
│                                 │
│    You don't have any friends   │
│      yet. Send friend requests! │
│                                 │
└─────────────────────────────────┘
```

### Messages Page - No Selection
```
┌─────────────────────────────────┐
│                                 │
│   Select a conversation to      │
│   start messaging               │
│                                 │
└─────────────────────────────────┘
```

### Discover - No Results
```
┌─────────────────────────────────┐
│    🔍 No users found            │
│                                 │
└─────────────────────────────────┘
```

---

## Status Indicators

```
Online:      🟢 Green circle (small badge bottom-right)
Offline:     ⚫ Gray circle
Away:        🟡 Yellow circle (optional future)
Typing:      ⌨️  Animated dots
```

---

**Visual Design Complete! 🎨**

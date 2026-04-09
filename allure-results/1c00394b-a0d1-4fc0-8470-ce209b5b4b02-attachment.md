# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - img "logo-header-form" [ref=e4]
    - img "logo-header-form" [ref=e5]
  - heading "Submit Your Greatness Journey" [level=2] [ref=e6]
  - generic [ref=e7]:
    - generic [ref=e8]:
      - generic [ref=e9]: Choose Your Event
      - combobox "Choose Your Event" [active] [ref=e10]:
        - option "-- Select Event --" [selected]
        - option "De Journey Of Rockin Trip - Salatiga"
        - option "De Journey Of Rockin Trip - Tegal"
        - option "De Journey Of Rockin Trip - Kebumen"
        - option "De Journey Of Rockin Trip - Blora"
        - option "De Journey Of Rockin Trip - Jogja"
    - generic [ref=e11]:
      - generic [ref=e12]: Your Name
      - textbox "Your Name" [ref=e13]:
        - /placeholder: Enter your name (max 30 characters)
    - generic [ref=e14]:
      - generic [ref=e15]: Your Greatness Journey
      - textbox "Your Greatness Journey" [ref=e16]:
        - /placeholder: Write your inspiring journey (max 150 characters)...
      - generic [ref=e17]: 150 characters remaining
    - button "Submit" [ref=e18] [cursor=pointer]
  - paragraph [ref=e19]: After submission, your quote image will be downloaded automatically.
  - img "logo-header-form" [ref=e21]
```
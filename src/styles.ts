import { createGlobalStyle } from 'styled-components'

export const GlobalStyles = createGlobalStyle`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Bodoni+Moda:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700&display=swap');

:root {
  --canvas: #f3f0e8;
  --surface: #fffdf9;
  --line: #e4ddcf;
  --accent: #947548;
  --accent-deep: #775d38;
  --accent-soft: #f3ecdf;
  --accent-line: #ded1b8;
  font-family: 'DM Sans', sans-serif;
  color: #2f2c26;
  background: var(--canvas);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  font-optical-sizing: auto;
  font-weight: 400;
}

* {
  box-sizing: border-box;
}

body {
  min-width: 340px;
  min-height: 100vh;
  margin: 0;
  background: var(--canvas);
}

button,
input,
select {
  font: inherit;
}

button,
a,
input,
select {
  -webkit-tap-highlight-color: transparent;
}

button {
  color: inherit;
}

button:focus-visible,
a:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 3px solid #bca47b;
  outline-offset: 2px;
}

a {
  color: inherit;
}

::selection {
  color: #fff;
  background: var(--accent);
}

#root {
  min-height: 100vh;
}

button {
  color: inherit;
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.62;
}

.portal-shell {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8f5ee 0%, #ece6d9 100%);
}

.portal-sidebar {
  position: fixed;
  z-index: 3;
  inset: 0 auto 0 0;
  display: flex;
  width: 235px;
  flex-direction: column;
  padding: 24px 15px 17px;
  border-right: 1px solid var(--line);
  background: var(--surface);
}

.portal-brand {
  display: flex;
  width: fit-content;
  align-items: center;
  gap: 9px;
  margin: 0 0 29px 4px;
  color: #282936;
  font-family: 'Bodoni Moda', serif;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -1px;
  text-decoration: none;
}

.brand-mark {
  display: grid;
  width: 30px;
  height: 30px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 9px;
  background: var(--accent);
  color: #fff;
}

.brand-period {
  color: var(--accent);
}

.portal-workspace {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 8px;
  border: 1px solid #ededf1;
  border-radius: 8px;
  margin-bottom: 30px;
}

.workspace-monogram {
  display: grid;
  width: 32px;
  height: 32px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 8px;
  background: #f1eadc;
  color: #806541;
  font-size: 15px;
  font-weight: 700;
}

.portal-workspace > span:nth-child(2) {
  display: grid;
  min-width: 0;
  gap: 3px;
}

.portal-workspace strong {
  overflow: hidden;
  color: #41414c;
  font-size: 15px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.portal-workspace small {
  color: #9595a0;
  font-size: 14px;
}

.portal-workspace > svg {
  flex: 0 0 auto;
  margin-left: auto;
  color: #8a8a95;
}

.nav-caption {
  padding-left: 9px;
  color: #a0a0aa;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.2px;
}

.portal-nav {
  display: grid;
  gap: 4px;
  margin-top: 10px;
}

.portal-nav button {
  display: flex;
  min-height: 39px;
  align-items: center;
  gap: 10px;
  padding: 0 10px;
  border-radius: 7px;
  background: transparent;
  color: #73737f;
  font-size: 16px;
  font-weight: 500;
  text-align: left;
  transition: background 140ms ease, color 140ms ease;
}

.portal-nav button:hover {
  background: #f7f7fa;
  color: #4a4a56;
}

.portal-nav button.active {
  background: var(--accent-soft);
  color: var(--accent-deep);
  font-weight: 600;
}

.portal-nav button > svg {
  flex: 0 0 auto;
}

.nav-number {
  display: grid;
  min-width: 20px;
  height: 18px;
  place-items: center;
  padding: 0 4px;
  border-radius: 5px;
  margin-left: auto;
  background: #f0f0f4;
  color: #777783;
  font-size: 14px;
}

.active .nav-number {
  background: #e9dfcc;
  color: var(--accent-deep);
}

.nav-number.pending-number {
  background: #fff1e7;
  color: #b8723c;
}

.sidebar-security {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 9px;
  border: 1px solid #e8f0ea;
  border-radius: 8px;
  margin-top: auto;
  background: #f7fbf8;
  color: #748b7c;
  font-size: 14px;
  line-height: 1.5;
}

.sidebar-security svg {
  flex: 0 0 auto;
  color: #65a27a;
}

.portal-main {
  min-height: 100vh;
  margin-left: 235px;
}

.portal-topbar {
  position: sticky;
  z-index: 2;
  top: 0;
  display: flex;
  height: 60px;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  border-bottom: 1px solid #25231e;
  background: linear-gradient(100deg, #292720 0%, #40392e 100%);
  box-shadow: 0 7px 20px rgb(45 37 25 / 17%);
  backdrop-filter: blur(12px);
}

.breadcrumb,
.topbar-user {
  display: flex;
  align-items: center;
}

.breadcrumb {
  gap: 10px;
  color: #d7d0c3;
  font-size: 15px;
}

.breadcrumb > span:nth-child(2) {
  color: #a99f8c;
}

.breadcrumb strong {
  color: #fff;
  font-weight: 600;
}

.topbar-user {
  gap: 12px;
}

.role-label {
  padding: 4px 7px;
  border: 1px solid rgb(255 255 255 / 12%);
  border-radius: 5px;
  background: rgb(255 255 255 / 10%);
  color: #eadfc9;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.connection-indicator {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #7a7a85;
  font-size: 14px;
}

.connection-indicator > span,
.footer-green-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #63b27f;
  box-shadow: 0 0 0 3px rgb(99 178 127 / 12%);
}

.user-mini-avatar {
  display: grid;
  width: 28px;
  height: 28px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgb(255 255 255 / 45%);
  border-radius: 50%;
  background: #f1eadc;
  color: #725b39;
  font-size: 14px;
  font-weight: 700;
}

.topbar-name {
  max-width: 130px;
  overflow: hidden;
  color: #585862;
  font-size: 15px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.signout-icon {
  display: grid;
  width: 29px;
  height: 29px;
  flex: 0 0 auto;
  padding: 0;
  place-items: center;
  border: 1px solid rgb(255 255 255 / 10%);
  border-radius: 6px;
  background: rgb(255 255 255 / 7%);
  color: #e8e8f2;
  transition: background-color 160ms ease, color 160ms ease;
}

.signout-icon:hover {
  background: rgb(255 255 255 / 16%);
  color: #fff;
}

.portal-content {
  width: min(1140px, 100%);
  padding: 36px 40px 20px;
  margin: 0 auto;
}

.portal-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 22px;
}

.section-eyebrow {
  color: #9797a2;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.35px;
}

.portal-heading h1 {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 7px 0 4px;
  color: #292a35;
  font-family: 'Bodoni Moda', serif;
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -1px;
}

.portal-heading p {
  color: #878792;
  font-size: 16px;
}

.primary-button {
  display: inline-flex;
  min-height: 36px;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 0 13px;
  border: 1px solid var(--accent-deep);
  border-radius: 7px;
  background: var(--accent);
  box-shadow: 0 3px 7px rgb(83 64 34 / 15%);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  transition: transform 140ms ease, background 140ms ease;
}

.primary-button:hover:not(:disabled) {
  transform: translateY(-1px);
  background: var(--accent-deep);
}

.primary-button:disabled {
  opacity: 0.58;
}

.user-create-button,
.withdrawal-create-button {
  width: 36px;
  padding: 0;
}

.portal-panel {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  box-shadow: 0 6px 18px rgb(69 55 35 / 8%);
}

.panel-title-row {
  display: flex;
  min-height: 70px;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 13px 17px;
}

.panel-title-row h2 {
  margin: 0 0 4px;
  color: #363640;
  font-family: 'Bodoni Moda', serif;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.2px;
}

.panel-title-row p {
  color: #8b8b96;
  font-size: 14px;
}

.period-select {
  display: flex;
  height: 29px;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
  border: 1px solid #e8e8ee;
  border-radius: 6px;
  color: #858590;
  white-space: nowrap;
}

.period-select select {
  min-width: 82px;
  max-width: 102px;
  appearance: none;
  border: 0;
  outline: 0;
  padding: 0 4px;
  background: transparent;
  color: #63636e;
  cursor: pointer;
  font-size: 14px;
}

.period-select > svg:last-child {
  pointer-events: none;
}

.directory-toolbar {
  display: flex;
  min-height: 45px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 17px;
  border-top: 1px solid #f0f0f3;
  border-bottom: 1px solid #f0f0f3;
}

.withdrawal-status-toolbar {
  min-height: 0;
  justify-content: flex-start;
  padding: 10px 17px;
  margin-bottom: 8px;
  border: 0;
}

.withdrawal-status-toolbar .view-tabs {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
  padding: 6px;
  border-radius: 8px;
  background: #f7f5f0;
}

.withdrawal-status-toolbar .view-tabs button {
  min-height: 34px;
  min-width: 0;
  justify-content: center;
  gap: 6px;
  padding: 0 6px;
  border-radius: 6px;
  font-size: 13px;
}

.withdrawal-status-toolbar .view-tabs button:hover {
  background: #eeece7;
  color: #5e594f;
}

.withdrawal-status-toolbar .view-tabs button.selected {
  background: #fff;
  box-shadow: 0 1px 3px rgb(52 43 29 / 12%);
  color: var(--accent-deep);
}

.withdrawal-status-toolbar .view-tabs button.selected::after {
  display: none;
}

.view-tabs {
  display: flex;
  align-self: stretch;
  gap: 24px;
}

.view-tabs button {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
  padding: 0 3px;
  background: transparent;
  color: #858590;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}

.view-tabs button.selected {
  border-radius: 5px;
  background: var(--accent-soft);
  color: var(--accent-deep);
  font-weight: 600;
}

.view-tabs button.selected::after {
  position: absolute;
  right: 0;
  bottom: -1px;
  left: 0;
  height: 2px;
  background: var(--accent);
  content: '';
}

.view-tabs button > span {
  display: grid;
  min-width: 17px;
  height: 16px;
  place-items: center;
  padding: 0 4px;
  border-radius: 5px;
  background: #f1f1f4;
  color: #787884;
  font-size: 13px;
}

.view-tabs button.selected > span {
  background: #e9dfcc;
  color: var(--accent-deep);
}

.directory-search {
  display: flex;
  width: 190px;
  height: 28px;
  align-items: center;
  gap: 6px;
  padding: 0 8px;
  border: 1px solid #e7e7ed;
  border-radius: 6px;
  color: #93939d;
}

.directory-search:focus-within {
  border-color: #aaa6eb;
  box-shadow: 0 0 0 2px rgb(113 108 224 / 9%);
}

.directory-search input {
  width: 100%;
  min-width: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: #484853;
  font-size: 14px;
}

.directory-search input:focus-visible {
  outline: 0;
}

.directory-search input::placeholder {
  color: #a4a4ae;
}

.records-heading,
.user-record,
.withdrawal-record {
  display: grid;
  align-items: center;
}

.withdrawal-user-group {
  overflow: hidden;
  border: 1px solid #e8e2d8;
  border-radius: 8px;
  background: #fff;
}

.withdrawal-user-heading {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 8px;
  padding: 8px 17px;
  border-bottom: 1px solid #ebe7df;
  background: #faf8f3;
  color: #55545c;
}

.withdrawal-user-heading > svg {
  flex: 0 0 auto;
  color: var(--accent-deep);
}

.withdrawal-user-heading strong {
  overflow: hidden;
  font-size: 14px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.withdrawal-user-heading > span {
  flex: 0 0 auto;
  margin-left: auto;
  color: #85838b;
  font-size: 12px;
}

.records-heading {
  min-height: 35px;
  padding: 6px 17px;
  border-bottom: 1px solid #f0f0f3;
  background: #fcfcfd;
  color: #9999a4;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.7px;
  line-height: 1.25;
}

.records-heading > * {
  min-width: 0;
  overflow-wrap: anywhere;
}

.records-heading.user-record,
.user-record {
  grid-template-columns: minmax(0, 1.4fr) minmax(95px, 0.75fr) minmax(88px, 0.7fr) minmax(90px, 0.7fr) minmax(85px, 0.65fr) minmax(150px, 0.95fr);
}

.user-record {
  min-height: 59px;
  padding: 7px 17px;
  border-bottom: 1px solid #f1f1f4;
  color: #73737e;
  font-size: 14px;
  transition: background 120ms ease;
}

.user-record:last-child {
  border-bottom: 0;
}

.desktop-records .user-record {
  margin-block: 5px;
  border-radius: 8px;
  outline: 1px solid #e8e2d8;
  outline-offset: -1px;
  background: #fff;
}

.user-record:hover {
  background: #fdfdff;
}

.user-cell {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 9px;
}

.user-avatar {
  display: grid;
  width: 31px;
  height: 31px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 9px;
  background: #f1ebdf;
  color: #7a6340;
  font-size: 14px;
  font-weight: 700;
}

.user-record:nth-child(4n + 2) .user-avatar {
  background: #f7ecee;
  color: #a26475;
}

.user-record:nth-child(4n + 3) .user-avatar {
  background: #e9f4ed;
  color: #54896a;
}

.user-record:nth-child(4n + 4) .user-avatar {
  background: #f8f1e6;
  color: #9e7c42;
}

.user-record-main {
  display: grid;
  min-width: 0;
  gap: 3px;
}

.user-record-main strong {
  overflow: hidden;
  color: #3e3e49;
  font-size: 15px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-record-main > span {
  overflow: hidden;
  color: #91919c;
  font-size: 14px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-contact,
.user-joined,
.user-commission,
.user-pending-withdrawals {
  overflow: hidden;
  color: #73737f;
  font-size: 14px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-commission,
.user-pending-withdrawals,
.records-heading.user-record > :nth-child(4),
.records-heading.user-record > :nth-child(5),
.records-heading.user-record > :nth-child(6) {
  text-align: right;
}

.user-commission,
.user-pending-withdrawals {
  font-variant-numeric: tabular-nums;
}

.user-actions {
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: flex-end;
  gap: 5px;
}

.user-actions button:not(.request-action) + button:not(.request-action) {
  margin-left: 3px;
}

.user-actions button {
  display: grid;
  width: 27px;
  height: 27px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 5px;
  background: transparent;
  color: #858590;
}

.user-actions button:hover {
  background: var(--accent-soft);
  color: var(--accent-deep);
}

.user-actions button.request-action {
  display: inline-flex;
  width: auto;
  min-width: 87px;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 0 7px;
  border: 1px solid var(--accent-line);
  background: #fafaff;
  color: var(--accent-deep);
  font-size: 14px;
  font-weight: 500;
}

.user-actions button.request-action:hover {
  border-color: #cdbb9c;
  background: #f6f0e5;
}

.approval-pending {
  padding: 5px 7px;
  border-radius: 5px;
  background: #fff6e5;
  color: #9a6a1a;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
}

.mobile-label {
  display: none;
}

.mobile-records {
  display: none;
}

.loading-line {
  display: flex;
  min-height: 145px;
  align-items: center;
  justify-content: center;
  color: #858590;
  font-size: 15px;
}

.loading-spinner,
.button-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid #e5e4f4;
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 750ms linear infinite;
}

.loading-spinner {
  display: inline-block;
  margin-right: 8px;
  vertical-align: -3px;
}

.empty-records {
  display: grid;
  min-height: 195px;
  justify-items: center;
  align-content: center;
  gap: 7px;
  padding: 22px;
  text-align: center;
}

.empty-record-icon {
  display: grid;
  width: 39px;
  height: 39px;
  place-items: center;
  border-radius: 11px;
  margin-bottom: 3px;
  background: var(--accent-soft);
  color: var(--accent);
}

.empty-records > strong {
  color: #484853;
  font-size: 15px;
  font-weight: 600;
}

.empty-records > span:not(.empty-record-icon) {
  color: #92929d;
  font-size: 14px;
}

.text-action {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  margin-top: 3px;
  background: transparent;
  color: var(--accent-deep);
  font-size: 14px;
  font-weight: 600;
}

.withdrawal-record {
  grid-template-columns: minmax(145px, 1.3fr) minmax(75px, 0.65fr) minmax(75px, 0.65fr) minmax(105px, 0.9fr) minmax(81px, 0.7fr) minmax(85px, 0.65fr);
  min-height: 58px;
  padding: 7px 17px;
  border-bottom: 1px solid #f1f1f4;
  color: #6f6f7b;
  font-size: 14px;
}

.withdrawal-record:last-child {
  border-bottom: 0;
}

.records-heading.withdrawal-record {
  min-height: 35px;
  color: #9999a4;
  font-size: 13px;
}

.records-heading.withdrawal-record > :nth-child(2),
.records-heading.withdrawal-record > :nth-child(3),
.records-heading.withdrawal-record > :nth-child(4),
.records-heading.withdrawal-record > :nth-child(6) {
  text-align: right;
}

.withdrawal-requested,
.withdrawal-approved,
.withdrawal-commission {
  color: #555560;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  text-align: right;
  white-space: nowrap;
}

.withdrawal-commission {
  color: #4e8b65;
}

.withdrawal-status {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: 5px;
  padding: 4px 7px;
  border-radius: 5px;
  font-size: 13px;
  font-weight: 500;
  text-transform: capitalize;
}

.withdrawal-status > span {
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.status-pending {
  background: #fff4e9;
  color: #ad7546;
}

.status-pending > span {
  background: #d99351;
}

.status-approved {
  background: #edf8f1;
  color: #4d9168;
}

.status-approved > span {
  background: #59b17b;
}

.status-rejected {
  background: #fff0ef;
  color: #b65f53;
}

.status-rejected > span {
  background: #ce7063;
}

.status-cancelled {
  background: #f2f2f5;
  color: #777783;
}

.status-cancelled > span {
  background: #9999a4;
}

.review-button {
  min-height: 27px;
  padding: 0 8px;
  border: 1px solid var(--accent-line);
  border-radius: 5px;
  background: #fbf8f1;
  color: var(--accent-deep);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
}

.review-button:hover {
  border-color: #cdbb9c;
  background: #f4eddf;
}

.withdrawal-action .reject-button {
  min-height: 27px;
  padding: 0 8px;
  font-size: 13px;
  white-space: nowrap;
}

.withdrawal-action {
  display: flex;
  min-width: 0;
  justify-content: flex-end;
}

.request-date {
  color: #9999a3;
  font-size: 13px;
  white-space: nowrap;
}

.panel-footer {
  display: flex;
  min-height: 38px;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 0 17px;
  border-top: 1px solid #f0f0f3;
  color: #9696a0;
  font-size: 13px;
}

.panel-footer strong {
  color: #676772;
  font-weight: 600;
}

.list-total-box {
  display: flex;
  min-height: 48px;
  align-items: center;
  justify-content: space-between;
  padding: 8px 17px;
  border-top: 1px solid #e8e2d8;
  background: #faf8f3;
  color: #797781;
  font-size: 13px;
  font-weight: 600;
}

.list-total-box strong {
  color: #55545c;
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  font-weight: 700;
}

.pagination-controls {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #676772;
  white-space: nowrap;
}

.pagination-button {
  display: grid;
  width: 23px;
  height: 23px;
  place-items: center;
  border: 1px solid #e8e8ee;
  border-radius: 5px;
  background: #fff;
  color: #676772;
  cursor: pointer;
}

.pagination-button:disabled {
  color: #c4c4cc;
  cursor: not-allowed;
}

.portal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 2px 0;
  color: #a0a0aa;
  font-size: 13px;
}

.portal-footer > span:last-child {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.footer-green-dot {
  width: 5px;
  height: 5px;
}

.error-banner {
  display: flex;
  min-height: 42px;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 11px;
  border: 1px solid #f1d8d4;
  border-radius: 7px;
  margin-bottom: 15px;
  background: #fff8f7;
  color: #ad493c;
  font-size: 15px;
}

.error-banner button {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  background: transparent;
  color: inherit;
}

.modal-backdrop {
  position: fixed;
  z-index: 5;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 18px;
  background: rgb(28 28 45 / 43%);
  backdrop-filter: blur(3px);
}

.portal-modal {
  width: min(560px, 100%);
  max-height: min(90vh, 800px);
  overflow-y: auto;
  border: 1px solid #e9e8ef;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 25px 75px rgb(25 24 45 / 23%);
  animation: modal-enter 160ms ease-out;
}

.save-result {
  display: grid;
  justify-items: center;
  gap: 12px;
  padding: 38px 26px 30px;
  text-align: center;
}

.save-result-icon {
  display: grid;
  width: 68px;
  height: 68px;
  place-items: center;
  border-radius: 50%;
}

.save-result.success .save-result-icon {
  background: #eaf6ed;
  color: #438d5e;
  animation: success-pop 520ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.save-result.failure .save-result-icon {
  background: #fff0ef;
  color: #b65f53;
  animation: failure-shake 480ms ease-out;
}

.save-result h2 {
  margin: 0;
  color: #30303b;
  font-family: 'Bodoni Moda', serif;
  font-size: 25px;
}

.save-result p {
  max-width: 410px;
  margin: 0;
  color: #777783;
  font-size: 14px;
  line-height: 1.55;
}

.save-result .form-actions {
  justify-content: center;
  width: 100%;
  padding-top: 8px;
}

.modal-top {
  position: relative;
  padding: 20px 22px 16px;
  border-bottom: 1px solid #f0f0f3;
}

.modal-symbol {
  display: grid;
  width: 35px;
  height: 35px;
  place-items: center;
  border-radius: 9px;
  margin-bottom: 12px;
  background: var(--accent-soft);
  color: var(--accent);
}

.modal-close {
  position: absolute;
  top: 15px;
  right: 15px;
  display: grid;
  width: 28px;
  height: 28px;
  padding: 0;
  place-items: center;
  border: 0;
  border-radius: 6px;
  appearance: none;
  background: transparent;
  color: #8b8b96;
}

.modal-close:hover {
  background: #f5f5f8;
  color: #4b4b57;
}

.modal-eyebrow {
  color: #94939e;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1px;
}

.modal-top h2 {
  margin: 5px 0 4px;
  color: #30303b;
  font-family: 'Bodoni Moda', serif;
  font-size: 23px;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.modal-top p {
  color: #858590;
  font-size: 14px;
  line-height: 1.5;
}

.modal-top p strong {
  color: #484853;
  font-weight: 600;
}

.portal-form {
  display: grid;
  gap: 13px;
  padding: 17px 22px 20px;
}

.form-field {
  display: grid;
  gap: 6px;
  color: #555560;
  font-size: 14px;
  font-weight: 600;
}

.form-field input,
.form-field select {
  width: 100%;
  height: 35px;
  padding: 0 10px;
  border: 1px solid #e6e6ec;
  border-radius: 6px;
  outline: 0;
  background: #fff;
  color: #454550;
  font-size: 15px;
  font-weight: 400;
}

.form-field select {
  appearance: auto;
  cursor: pointer;
}

.form-field input::placeholder {
  color: #aaaab3;
}

.form-field input:focus,
.form-field select:focus {
  border-color: #aaa6eb;
  box-shadow: 0 0 0 2px rgb(113 108 224 / 9%);
}

.optional-label {
  color: #a2a2ac;
  font-size: 13px;
  font-weight: 400;
}

.commission-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 9px 10px;
  border: 1px solid #e5efe7;
  border-radius: 6px;
  background: #f7fbf8;
  color: #718779;
  font-size: 14px;
  line-height: 1.5;
}

.commission-note svg {
  flex: 0 0 auto;
  color: #5f9c72;
}

.commission-preview {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 11px;
  border: 1px solid #e5efe7;
  border-radius: 6px;
  background: #f7fbf8;
  color: #6e8475;
  font-size: 14px;
}

.commission-preview strong {
  color: #44845c;
  font-size: 16px;
  font-variant-numeric: tabular-nums;
}

.form-error {
  padding: 8px 9px;
  border: 1px solid #f1d8d4;
  border-radius: 6px;
  background: #fff8f7;
  color: #ad493c;
  font-size: 14px;
  line-height: 1.45;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 3px;
}

.form-actions .primary-button {
  min-height: 34px;
}

.secondary-button,
.reject-button {
  display: inline-flex;
  min-height: 34px;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 12px;
  border: 1px solid #e5e5eb;
  border-radius: 6px;
  background: #fff;
  color: #6f6f7a;
  font-size: 14px;
  font-weight: 500;
}

.secondary-button:hover:not(:disabled) {
  background: #f8f8fa;
}

.reject-button {
  border-color: #f0d9d6;
  background: #fffafa;
  color: #b35b50;
}

.reject-button:hover:not(:disabled) {
  background: #fff1ef;
}

.review-actions {
  justify-content: space-between;
}

.review-actions .primary-button {
  margin-left: auto;
}

.button-spinner {
  width: 13px;
  height: 13px;
  border-color: rgb(255 255 255 / 45%);
  border-top-color: #fff;
}

.auth-screen {
  display: grid;
  min-height: 100vh;
  place-items: center;
  padding: 20px;
  background:
    radial-gradient(ellipse at 50% 0%, rgb(148 117 72 / 12%), transparent 45%),
    #f3f0e8;
}

.auth-card {
  width: min(420px, 100%);
  padding: 32px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
  box-shadow: 0 22px 60px rgb(56 45 29 / 10%);
  text-align: center;
}

.auth-illustration-wrap {
  display: flex;
  justify-content: center;
  margin-bottom: 15px;
}

.auth-illustration {
  width: 112px;
  height: 100px;
  object-fit: contain;
  filter: sepia(0.28) saturate(0.78);
}

.auth-eyebrow {
  color: var(--accent-deep);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.8px;
}

.auth-card h1 {
  margin: 8px 0 7px;
  color: #2f2c26;
  font-family: 'Playfair Display', serif;
  font-size: 29px;
  font-weight: 600;
  letter-spacing: -0.5px;
  line-height: 1.2;
}

.auth-subtitle {
  color: #777064;
  font-size: 15px;
  line-height: 1.6;
}

.auth-form {
  display: grid;
  gap: 14px;
  margin-top: 23px;
}

.auth-submit {
  width: 100%;
  min-height: 38px;
  margin-top: 3px;
}

.auth-footnote {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border: 1px solid #efd8d4;
  border-radius: 9px;
  margin-top: 19px;
  background: #fff6f4;
  color: #a34c46;
  font-size: 12px;
  line-height: 1.6;
  text-align: left;
}

.auth-footnote svg {
  flex: 0 0 auto;
  margin-top: 1px;
  color: #b54c43;
}

.auth-notice {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 9px;
  border: 1px solid var(--accent-line);
  border-radius: 7px;
  margin-top: 16px;
  background: #faf6ed;
  color: #766b5a;
  font-size: 14px;
  line-height: 1.55;
  text-align: left;
}

.auth-notice svg {
  flex: 0 0 auto;
  color: var(--accent);
}

.auth-notice code {
  color: var(--accent-deep);
  font-size: 13px;
}

.google-sign-in {
  display: flex;
  width: 100%;
  min-height: 48px;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 0 18px;
  border: 1px solid var(--accent-line);
  border-radius: 9px;
  margin-top: 23px;
  background: #fffdf9;
  color: #2f2c26;
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  font-weight: 600;
  transition: background 140ms ease, border-color 140ms ease, box-shadow 140ms ease, transform 140ms ease;
}

.google-sign-in:hover:not(:disabled) {
  transform: translateY(-1px);
  border-color: var(--accent);
  background: #f8f2e7;
  box-shadow: 0 8px 18px rgb(61 48 30 / 10%);
}

.google-sign-in:focus-visible {
  outline: 3px solid rgb(148 117 72 / 30%);
  outline-offset: 3px;
}

.google-sign-in:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.google-word {
  font-weight: 700;
}

.google-word span:nth-child(1),
.google-word span:nth-child(4) {
  color: #4285f4;
}

.google-word span:nth-child(2),
.google-word span:nth-child(6) {
  color: #ea4335;
}

.google-word span:nth-child(3) {
  color: #fbbc05;
}

.google-word span:nth-child(5) {
  color: #34a853;
}

.auth-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
  color: #a0a0aa;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
}

.auth-divider::before,
.auth-divider::after {
  height: 1px;
  flex: 1;
  background: var(--line);
  content: '';
}

.sign-in-error {
  margin-top: 16px;
}

.access-card {
  text-align: center;
}

.access-card > .brand-mark {
  margin-right: auto;
  margin-left: auto;
}

.access-card .signout-button {
  margin-top: 20px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes modal-enter {
  from {
    transform: translateY(7px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@media (max-width: 1100px) {
  .portal-sidebar {
    width: 210px;
  }

  .portal-main {
    margin-left: 210px;
  }

  .portal-content {
    padding-right: 26px;
    padding-left: 26px;
  }

  .portal-topbar {
    padding: 0 26px;
  }

  .records-heading.user-record,
  .user-record {
    grid-template-columns: minmax(0, 1.3fr) minmax(75px, 0.7fr) minmax(75px, 0.65fr) minmax(82px, 0.7fr) minmax(75px, 0.65fr) minmax(138px, 0.95fr);
  }

  .withdrawal-record {
    grid-template-columns: minmax(120px, 1.1fr) minmax(65px, 0.6fr) minmax(65px, 0.6fr) minmax(93px, 0.8fr) minmax(73px, 0.65fr) minmax(75px, 0.55fr);
    padding-right: 12px;
    padding-left: 12px;
  }
}

@media (max-width: 820px) {
  .portal-sidebar {
    width: 62px;
    align-items: center;
    padding: 19px 7px 12px;
  }

  .portal-brand {
    margin: 0 0 24px;
  }

  .portal-brand > span:last-child,
  .portal-workspace,
  .nav-caption,
  .sidebar-security {
    display: none;
  }

  .portal-nav {
    width: 100%;
    margin-top: 10px;
  }

  .portal-nav button {
    position: relative;
    width: 46px;
    min-height: 43px;
    justify-content: center;
    padding: 0;
    font-size: 0;
  }

  .nav-number {
    position: absolute;
    top: 4px;
    right: 4px;
    width: 7px;
    min-width: 7px;
    height: 7px;
    padding: 0;
    border: 1px solid #fff;
    border-radius: 50%;
    font-size: 0;
  }

  .portal-main {
    margin-left: 62px;
  }

  .withdrawal-record {
    grid-template-columns: minmax(125px, 1fr) 75px 75px 95px 78px 73px;
  }
}

@media (max-width: 650px) {
  .portal-sidebar {
    position: fixed;
    z-index: 4;
    inset: auto 0 0;
    width: 100%;
    height: 60px;
    flex-direction: row;
    justify-content: center;
    padding: 5px 12px;
    border-top: 1px solid #e9eaf0;
    border-right: 0;
    background: rgb(255 255 255 / 96%);
    box-shadow: 0 -4px 16px rgb(35 34 61 / 4%);
    backdrop-filter: blur(12px);
  }

  .portal-brand {
    display: none;
  }

  .portal-nav {
    display: flex;
    width: auto;
    justify-content: center;
    gap: 18px;
    margin: 0;
  }

  .portal-nav button {
    width: 108px;
    min-height: 44px;
    flex-direction: column;
    gap: 3px;
    border-radius: 8px;
    font-size: 13px;
  }

  .portal-nav button > svg {
    width: 17px;
    height: 17px;
  }

  .nav-number {
    top: 2px;
    right: 25px;
  }

  .portal-main {
    margin-left: 0;
    padding-bottom: 60px;
  }

  .portal-topbar {
    height: 53px;
    padding: 0 15px;
  }

  .topbar-user {
    gap: 8px;
  }

  .role-label {
    font-size: 12px;
  }

  .connection-indicator {
    font-size: 0;
  }

  .connection-indicator > span {
    width: 7px;
    height: 7px;
  }

  .user-mini-avatar {
    width: 26px;
    height: 26px;
  }

  .topbar-name {
    max-width: 86px;
    font-size: 14px;
  }

  .signout-icon {
    width: 25px;
    height: 25px;
  }

  .portal-content {
    padding: 25px 13px 18px;
  }

  .portal-heading {
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 16px;
  }

  .portal-heading h1 {
    font-size: 28px;
  }

  .portal-heading p {
    max-width: 225px;
    font-size: 14px;
    line-height: 1.5;
  }

  .portal-heading > .primary-button {
    min-height: 33px;
    padding: 0 9px;
    margin-top: 4px;
    font-size: 14px;
    white-space: nowrap;
  }

  .portal-heading > .user-create-button,
  .portal-heading > .withdrawal-create-button {
    width: 33px;
    padding: 0;
  }

  .panel-title-row {
    min-height: 64px;
    padding: 11px;
  }

  .panel-title-row p {
    max-width: 210px;
    font-size: 13px;
    line-height: 1.45;
  }

  .period-select {
    height: 27px;
    gap: 6px;
    padding: 0 8px;
  }

  .period-select > svg:first-child {
    width: 12px;
    height: 12px;
  }

  .period-select > svg:last-child {
    width: 12px;
    height: 12px;
  }

  .period-select select {
    min-width: 0;
    max-width: 69px;
    font-size: 13px;
  }

  .directory-toolbar {
    flex-wrap: wrap;
    gap: 8px;
    padding: 0 11px 9px;
  }

  .view-tabs {
    width: 100%;
    height: 36px;
    gap: 20px;
  }

  .withdrawal-status-toolbar .view-tabs {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    height: auto;
    gap: 4px;
  }

  .withdrawal-status-toolbar {
    padding: 8px 11px;
    margin-bottom: 6px;
  }

  .withdrawal-status-toolbar .view-tabs button {
    min-height: 33px;
    gap: 4px;
    padding: 0 3px;
    font-size: 12px;
  }

  .view-tabs button {
    font-size: 13px;
  }

  .directory-search {
    width: 100%;
    height: 29px;
  }

  .records-heading,
  .desktop-records {
    display: none;
  }

  .mobile-records {
    display: grid;
    gap: 8px;
    padding: 9px;
    background: #fafafd;
  }

  .mobile-records .loading-line {
    min-height: 115px;
  }

  .mobile-records .empty-records {
    min-height: 160px;
    border: 1px dashed #e5e5ed;
    border-radius: 8px;
    background: #fff;
  }

  .user-record.mobile-record {
    display: grid;
    min-height: auto;
    grid-template-columns: 1fr auto;
    gap: 9px;
    padding: 12px;
    border: 1px solid #ececf1;
    border-radius: 8px;
    background: #fff;
  }

  .user-record.mobile-record:hover {
    background: #fff;
  }

  .user-record.mobile-record .user-cell {
    grid-column: 1 / -1;
  }

  .user-record.mobile-record .user-contact,
  .user-record.mobile-record .user-joined,
  .user-record.mobile-record .user-commission,
  .user-record.mobile-record .user-pending-withdrawals {
    display: grid;
    gap: 4px;
    color: #5e5e69;
    font-size: 14px;
  }

  .user-record.mobile-record .mobile-label {
    display: block;
    color: #9999a4;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.6px;
  }

  .user-record.mobile-record .user-joined {
    justify-self: end;
    text-align: right;
  }

  .user-record.mobile-record .user-commission {
    text-align: left;
  }

  .user-record.mobile-record .user-pending-withdrawals {
    text-align: right;
  }

  .user-record.mobile-record .user-pending-withdrawals .mobile-label {
    text-align: right;
  }

  .user-record.mobile-record .user-actions {
    grid-column: 1 / -1;
    justify-content: flex-start;
    padding-top: 7px;
    border-top: 1px solid #f0f0f3;
  }

  .user-record.mobile-record .user-actions button.request-action {
    min-height: 29px;
    margin-left: auto;
  }

  .withdrawal-record.mobile-record {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 12px;
    padding: 12px;
    border: 1px solid #ececf1;
    border-radius: 8px;
    background: #fff;
  }

  .mobile-records .withdrawal-user-group {
    display: grid;
    gap: 8px;
    overflow: visible;
    border: 0;
    background: transparent;
  }

  .mobile-records .withdrawal-user-heading {
    padding: 0 2px 2px;
    border: 0;
    background: transparent;
  }

  .withdrawal-record.mobile-record .request-date {
    grid-column: 1;
    display: grid;
    gap: 4px;
  }

  .withdrawal-record.mobile-record .withdrawal-status {
    grid-column: 2;
    grid-row: 1;
    justify-self: end;
  }

  .withdrawal-record.mobile-record .withdrawal-requested,
  .withdrawal-record.mobile-record .withdrawal-approved,
  .withdrawal-record.mobile-record .withdrawal-commission {
    display: grid;
    gap: 4px;
    font-size: 15px;
    text-align: left;
  }

  .withdrawal-record.mobile-record .mobile-label {
    display: block;
    color: #9999a4;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.45px;
  }

  .withdrawal-record.mobile-record .withdrawal-action {
    display: flex;
    grid-column: 1 / -1;
    justify-content: flex-end;
    padding-top: 7px;
    border-top: 1px solid #f0f0f3;
  }

  .withdrawal-record.mobile-record .review-button {
    min-height: 30px;
    padding: 0 11px;
    font-size: 14px;
  }

  .panel-footer {
    min-height: 36px;
    padding: 0 11px;
    font-size: 12px;
  }

  .portal-footer {
    padding-top: 13px;
    font-size: 12px;
  }

  .modal-backdrop {
    align-items: end;
    padding: 0;
  }

  .portal-modal {
    width: 100%;
    max-height: 92dvh;
    overflow-y: auto;
    border-radius: 14px 14px 0 0;
    padding-bottom: max(12px, env(safe-area-inset-bottom));
    animation: modal-enter-mobile 180ms ease-out;
  }

  .modal-top {
    padding: 18px 18px 14px;
  }

  .portal-form {
    padding: 15px 18px 17px;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes modal-enter {
  from {
    transform: translateY(7px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes modal-enter-mobile {
  from {
    transform: translateY(25px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes success-pop {
  0% {
    transform: scale(0.7);
    opacity: 0;
  }

  70% {
    transform: scale(1.08);
  }

  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes failure-shake {
  0%,
  100% {
    transform: translateX(0);
  }

  25%,
  75% {
    transform: translateX(-4px);
  }

  50% {
    transform: translateX(4px);
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
`
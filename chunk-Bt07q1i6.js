import{$ as Ye,$t as P8,At as Gn,Dt as Fe,En as Yu,F as Fd,Fn as _m,Ft as Hs,G as Ot$1,H as Ke,Ht as Lb,J as Re,L as Gc,Lt as If,M as $e,Mn as _$1,Nn as _a,Nt as He,On as ZI,Ot as Gb,P as Dt,Pn as _e,Pt as Ho,Q as Wi,Qn as i8,Rn as c_,Tn as Ye$1,Tr as zs,Vn as ce,Wt as Lt$1,Y as Vo,Yn as g,Z as We,Zt as Ow,ar as m,br as xm,cr as ou,dr as q$1,dt as tu,er as j,fn as Uu,fr as qb,gr as ti,hr as te,ir as jt$1,jn as Ze,kt as Gm,mr as rr,nt as au,on as S,q as Pn,rt as be,tr as j8,tt as _g,ut as ro,vr as wf,vt as At,wt as Em,xn as Xv,xr as z,xt as Cm,yn as Wu,z as Hi,zt as Kv}from"./main-55H4WEMQ.js";var s=`https://jsonplaceholder.typicode.com`;var It=class e{http=g(ti);list(n){let t=[`_limit=${n.limit}`,`_sort=${n.sort}`,`_order=${n.order}`];return n.page>0&&t.push(`_page=${n.page}`),n.query&&t.push(`title_like=${n.query}`),this.http.get(`${s}/posts?${t.join(`&`)}`,{observe:`response`}).pipe(z(i=>({totalCount:Number(i.headers.get(`x-total-count`))||0,items:i.body||[]})))}detail(n){return this.http.get(`${s}/posts/${n}`)}delete(n){return this.http.delete(`${s}/posts/${n}`)}patch(n,t){return this.http.patch(`${s}/posts/${n}`,t)}create(n){return this.http.post(`${s}/posts`,n)}detailExpanded(n){return this.http.get(`${s}/posts/${n}?_expand=user`)}user(n){return this.http.get(`${s}/users/${n}`)}static ɵfac=function(t){return new(t||e)};static ɵprov=S({token:e,factory:e.ɵfac,providedIn:`root`})};var I=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration;bindings};var q=`mdc-dialog--open`;var kt=`mdc-dialog--opening`;var Ot=`mdc-dialog--closing`;var Ut=150;var Ht=75;var qt=(()=>{class e extends tu{_animationStateChanged=new He;_animationsEnabled=!Ot$1();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?Et(this._config.enterAnimationDuration)??Ut:0;_exitAnimationDuration=this._animationsEnabled?Et(this._config.exitAnimationDuration)??Ht:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:`opening`,totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(Mt,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(kt,q)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(q),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){this._animationStateChanged.emit({state:`closing`,totalTime:this._exitAnimationDuration}),this._hostElement.classList.remove(q),this._animationsEnabled?(this._hostElement.style.setProperty(Mt,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Ot)),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)):Promise.resolve().then(()=>this._finishDialogClose())}_updateActionSectionCount(t){this._actionSectionCount+=t,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:`closed`,totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(kt,Ot)}_waitForAnimationToComplete(t,i){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(i,t)}_requestAnimationFrame(t){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(t):t()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(t){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:`opened`,totalTime:t})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(t){let i=super.attachComponentPortal(t);return i.location.nativeElement.classList.add(`mat-mdc-dialog-component-host`),i}static ɵfac=(()=>{let t;return function(a){return(t||(t=ou(e)))(a||e)}})();static ɵcmp=(function(){function t(i,a){}return At({type:e,selectors:[[`mat-dialog-container`]],hostAttrs:[`tabindex`,`-1`,1,`mat-mdc-dialog-container`,`mdc-dialog`],hostVars:10,hostBindings:function(a,r){a&2&&(Wu(`id`,r._config.id),Ho(`aria-modal`,r._config.ariaModal)(`role`,r._config.role)(`aria-labelledby`,r._config.ariaLabel?null:r._ariaLabelledByQueue[0])(`aria-label`,r._config.ariaLabel)(`aria-describedby`,r._config.ariaDescribedBy||null),Gn(`_mat-animation-noopable`,!r._animationsEnabled)(`mat-mdc-dialog-container-with-actions`,r._actionSectionCount>0))},features:[Em],decls:3,vars:0,consts:[[1,`mat-mdc-dialog-inner-container`,`mdc-dialog__container`],[1,`mat-mdc-dialog-surface`,`mdc-dialog__surface`],[`cdkPortalOutlet`,``]],template:function(a,r){a&1&&(Hs(0,`div`,0)(1,`div`,1),Cm(2,t,0,0,`ng-template`,2),Uu()())},dependencies:[$e],styles:[`.mat-mdc-dialog-container {
  width: 100%;
  height: 100%;
  display: block;
  box-sizing: border-box;
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  outline: 0;
}

.cdk-overlay-pane.mat-mdc-dialog-panel {
  max-width: var(--%NS%mat-dialog-container-max-width, 560px);
  min-width: var(--%NS%mat-dialog-container-min-width, 280px);
}
@media (max-width: 599px) {
  .cdk-overlay-pane.mat-mdc-dialog-panel {
    max-width: var(--%NS%mat-dialog-container-small-max-width, calc(100vw - 32px));
  }
}

.mat-mdc-dialog-inner-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
  height: 100%;
  opacity: 0;
  transition: opacity linear var(--%NS%mat-dialog-transition-duration, 0ms);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
}
.mdc-dialog--closing .mat-mdc-dialog-inner-container {
  transition: opacity 75ms linear;
  transform: none;
}
.mdc-dialog--open .mat-mdc-dialog-inner-container {
  opacity: 1;
}
._mat-animation-noopable .mat-mdc-dialog-inner-container {
  transition: none;
}

.mat-mdc-dialog-surface {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: relative;
  overflow-y: auto;
  outline: 0;
  transform: scale(0.8);
  transition: transform var(--%NS%mat-dialog-transition-duration, 0ms) cubic-bezier(0, 0, 0.2, 1);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  box-shadow: var(--%NS%mat-dialog-container-elevation-shadow, none);
  border-radius: var(--%NS%mat-dialog-container-shape, var(--%NS%mat-sys-corner-extra-large, 4px));
  background-color: var(--%NS%mat-dialog-container-color, var(--%NS%mat-sys-surface, white));
}
[dir=rtl] .mat-mdc-dialog-surface {
  text-align: right;
}
.mdc-dialog--open .mat-mdc-dialog-surface, .mdc-dialog--closing .mat-mdc-dialog-surface {
  transform: none;
}
._mat-animation-noopable .mat-mdc-dialog-surface {
  transition: none;
}
.mat-mdc-dialog-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 2px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}

.mat-mdc-dialog-title {
  display: block;
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  margin: 0 0 1px;
  padding: var(--%NS%mat-dialog-headline-padding, 6px 24px 13px);
}
.mat-mdc-dialog-title::before {
  display: inline-block;
  width: 0;
  height: 40px;
  content: "";
  vertical-align: 0;
}
[dir=rtl] .mat-mdc-dialog-title {
  text-align: right;
}
.mat-mdc-dialog-container .mat-mdc-dialog-title {
  color: var(--%NS%mat-dialog-subhead-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-dialog-subhead-font, var(--%NS%mat-sys-headline-small-font, inherit));
  line-height: var(--%NS%mat-dialog-subhead-line-height, var(--%NS%mat-sys-headline-small-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-subhead-size, var(--%NS%mat-sys-headline-small-size, 1rem));
  font-weight: var(--%NS%mat-dialog-subhead-weight, var(--%NS%mat-sys-headline-small-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-subhead-tracking, var(--%NS%mat-sys-headline-small-tracking, 0.03125em));
}

.mat-mdc-dialog-content {
  display: block;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  max-height: 65vh;
}
.mat-mdc-dialog-content > :first-child {
  margin-top: 0;
}
.mat-mdc-dialog-content > :last-child {
  margin-bottom: 0;
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  color: var(--%NS%mat-dialog-supporting-text-color, var(--%NS%mat-sys-on-surface-variant, rgba(0, 0, 0, 0.6)));
  font-family: var(--%NS%mat-dialog-supporting-text-font, var(--%NS%mat-sys-body-medium-font, inherit));
  line-height: var(--%NS%mat-dialog-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 1rem));
  font-weight: var(--%NS%mat-dialog-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking, 0.03125em));
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-content-padding, 20px 24px);
}
.mat-mdc-dialog-container-with-actions .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-with-actions-content-padding, 20px 24px 0);
}
.mat-mdc-dialog-container .mat-mdc-dialog-title + .mat-mdc-dialog-content {
  padding-top: 0;
}

.mat-mdc-dialog-actions {
  display: flex;
  position: relative;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  margin: 0;
  border-top: 1px solid transparent;
  padding: var(--%NS%mat-dialog-actions-padding, 16px 24px);
  justify-content: var(--%NS%mat-dialog-actions-alignment, flex-end);
}
@media (forced-colors: active) {
  .mat-mdc-dialog-actions {
    border-top-color: CanvasText;
  }
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-start, .mat-mdc-dialog-actions[align=start] {
  justify-content: start;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-center, .mat-mdc-dialog-actions[align=center] {
  justify-content: center;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-end, .mat-mdc-dialog-actions[align=end] {
  justify-content: flex-end;
}
.mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
.mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
[dir=rtl] .mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}

.mat-mdc-dialog-component-host {
  display: contents;
}
`],encapsulation:2,changeDetection:1})})()}return e})();var Mt=`--mat-dialog-transition-duration`;function Et(e){return e==null?null:typeof e==`number`?e:e.endsWith(`ms`)?ro(e.substring(0,e.length-2)):e.endsWith(`s`)?ro(e.substring(0,e.length-1))*1e3:e===`0`?0:null}var T=(function(e){return e[e.OPEN=0]=`OPEN`,e[e.CLOSING=1]=`CLOSING`,e[e.CLOSED=2]=`CLOSED`,e})(T||{});var p=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new rr(1);_beforeClosed=new rr(1);_result;_closeFallbackTimeout;_state=T.OPEN;_closeInteractionType;constructor(n,t,i){this._ref=n,this._config=t,this._containerInstance=i,this.disableClose=t.disableClose,this.id=n.id,n.addPanelClass(`mat-mdc-dialog-panel`),i._animationStateChanged.pipe(Lt$1(a=>a.state===`opened`),jt$1(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),i._animationStateChanged.pipe(Lt$1(a=>a.state===`closed`),jt$1(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),n.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),Xv(this.backdropClick(),this.keydownEvents().pipe(Lt$1(a=>a.keyCode===27&&!this.disableClose&&!Re(a)))).subscribe(a=>{this.disableClose||(a.preventDefault(),Nt(this,a.type===`keydown`?`keyboard`:`mouse`))})}close(n){let t=this._config.closePredicate;t&&!t(n,this._config,this.componentInstance)||(this._result=n,this._containerInstance._animationStateChanged.pipe(Lt$1(i=>i.state===`closing`),jt$1(1)).subscribe(i=>{this._beforeClosed.next(n),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),i.totalTime+100)}),this._state=T.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(n){let t=this._ref.config.positionStrategy;return n&&(n.left||n.right)?n.left?t.left(n.left):t.right(n.right):t.centerHorizontally(),n&&(n.top||n.bottom)?n.top?t.top(n.top):t.bottom(n.bottom):t.centerVertically(),this._ref.updatePosition(),this}updateSize(n=``,t=``){return this._ref.updateSize(n,t),this}addPanelClass(n){return this._ref.addPanelClass(n),this}removePanelClass(n){return this._ref.removePanelClass(n),this}getState(){return this._state}_finishDialogClose(){this._state=T.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function Nt(e,n,t){return e._closeInteractionType=n,e.close(t)}var W=new m(`MatMdcDialogData`);var Wt=new m(`mat-mdc-dialog-default-options`);var Kt=new m(`mat-mdc-dialog-scroll-strategy`,{providedIn:`root`,factory:()=>{let e=g(q$1);return()=>Hi(e)}});var _=(()=>{class e{_defaultOptions=g(Wt,{optional:!0});_scrollStrategy=g(Kt);_parentDialog=g(e,{optional:!0,skipSelf:!0});_idGenerator=g(Dt);_injector=g(q$1);_dialog=g(au);_animationsDisabled=Ot$1();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new te;_afterOpenedAtThisLevel=new te;dialogConfigClass=I;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let t=this._parentDialog;return t?t._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=Kv(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(wf(void 0)));constructor(){this._dialogRefConstructor=p,this._dialogContainerType=qt,this._dialogDataToken=W}open(t,i){let a;i=_$1(_$1({},this._defaultOptions||new I),i),i.id=i.id||this._idGenerator.getId(`mat-mdc-dialog-`),i.scrollStrategy=i.scrollStrategy||this._scrollStrategy();let r=this._dialog.open(t,j(_$1({},i),{positionStrategy:Ye(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||i.enterAnimationDuration?.toLocaleString()===`0`||i.exitAnimationDuration?.toString()===`0`,container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:i},{provide:Ke,useValue:i}]},templateContext:()=>({dialogRef:a}),providers:(h,$t,K)=>(a=new this._dialogRefConstructor(h,i,K),a.updatePosition(i?.position),[{provide:this._dialogContainerType,useValue:K},{provide:this._dialogDataToken,useValue:$t.data},{provide:this._dialogRefConstructor,useValue:a},{provide:Pn,useValue:null}])}));return a.componentRef=r.componentRef,a.componentInstance=r.componentInstance,this.openDialogs.push(a),this.afterOpened.next(a),a.afterClosed().subscribe(()=>{let h=this.openDialogs.indexOf(a);h>-1&&(this.openDialogs.splice(h,1),this.openDialogs.length||this._getAfterAllClosed().next())}),a}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(t){return this.openDialogs.find(i=>i.id===t)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(t){let i=t.length;for(;i--;)t[i].close()}static ɵfac=function(i){return new(i||e)};static ɵprov=ce({token:e,factory:e.ɵfac})}return e})();var Pt=(()=>{class e{dialogRef=g(p,{optional:!0});_elementRef=g(Ye$1);_dialog=g(_);ariaLabel;type=`button`;dialogResult;_matDialogClose;ngOnInit(){this.dialogRef||(this.dialogRef=Bt(this._elementRef,this._dialog.openDialogs))}ngOnChanges(t){let i=t._matDialogClose;i&&(this.dialogResult=i.currentValue)}_onButtonClick(t){this._elementRef.nativeElement.getAttribute(`aria-disabled`)!==`true`&&Nt(this.dialogRef,t.screenX===0&&t.screenY===0?`keyboard`:`mouse`,this.dialogResult)}static ɵfac=function(i){return new(i||e)};static ɵdir=Ze({type:e,selectors:[[``,`mat-dialog-close`,``],[``,`matDialogClose`,``]],hostVars:2,hostBindings:function(i,a){i&1&&xm(`click`,function(h){return a._onButtonClick(h)}),i&2&&Ho(`aria-label`,a.ariaLabel||null)(`type`,a.type)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],type:`type`,dialogResult:[0,`mat-dialog-close`,`dialogResult`],_matDialogClose:[0,`matDialogClose`,`_matDialogClose`]},exportAs:[`matDialogClose`],features:[zs]})}return e})();var Lt=(()=>{class e{_dialogRef=g(p,{optional:!0});_elementRef=g(Ye$1);_dialog=g(_);ngOnInit(){this._dialogRef||(this._dialogRef=Bt(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd()})}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove()})}static ɵfac=function(i){return new(i||e)};static ɵdir=Ze({type:e})}return e})();var Rt=(()=>{class e extends Lt{id=g(Dt).getId(`mat-mdc-dialog-title-`);_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id)}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id)}static ɵfac=(()=>{let t;return function(a){return(t||(t=ou(e)))(a||e)}})();static ɵdir=Ze({type:e,selectors:[[``,`mat-dialog-title`,``],[``,`matDialogTitle`,``]],hostAttrs:[1,`mat-mdc-dialog-title`,`mdc-dialog__title`],hostVars:1,hostBindings:function(i,a){i&2&&Wu(`id`,a.id)},inputs:{id:`id`},exportAs:[`matDialogTitle`],features:[Em]})}return e})();var Ft=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵdir=Ze({type:e,selectors:[[``,`mat-dialog-content`,``],[`mat-dialog-content`],[``,`matDialogContent`,``]],hostAttrs:[1,`mat-mdc-dialog-content`,`mdc-dialog__content`],features:[Ow([Fd])]})}return e})();var jt=(()=>{class e extends Lt{align;_onAdd(){this._dialogRef._containerInstance?._updateActionSectionCount?.(1)}_onRemove(){this._dialogRef._containerInstance?._updateActionSectionCount?.(-1)}static ɵfac=(()=>{let t;return function(a){return(t||(t=ou(e)))(a||e)}})();static ɵdir=Ze({type:e,selectors:[[``,`mat-dialog-actions`,``],[`mat-dialog-actions`],[``,`matDialogActions`,``]],hostAttrs:[1,`mat-mdc-dialog-actions`,`mdc-dialog__actions`],hostVars:6,hostBindings:function(i,a){i&2&&Gn(`mat-mdc-dialog-actions-align-start`,a.align===`start`)(`mat-mdc-dialog-actions-align-center`,a.align===`center`)(`mat-mdc-dialog-actions-align-end`,a.align===`end`)},inputs:{align:`align`},features:[Em]})}return e})();function Bt(e,n){let t=e.nativeElement.parentElement;for(;t&&!t.classList.contains(`mat-mdc-dialog-container`);)t=t.parentElement;return t?n.find(i=>i.id===t.id):null}var zt=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=Fe({type:e});static ɵinj=_e({providers:[_],imports:[_g,Wi,We,_a]})}return e})();var k=class e{data=g(W);dialogRef=g(p);static ɵfac=function(t){return new(t||e)};static ɵcmp=At({type:e,selectors:[[`app-confirm-dialog`]],decls:15,vars:10,consts:[[`mat-dialog-title`,``],[`mat-dialog-content`,``],[`mat-dialog-actions`,``,`align`,`center`],[`mat-button`,``,3,`mat-dialog-close`],[`mat-button`,``,`cdkFocusInitial`,``,3,`mat-dialog-close`]],template:function(t,i){t&1&&(Hs(0,`h1`,0),Lb(1),Uu(),Hs(2,`div`,1),Lb(3),Uu(),Hs(4,`div`,2)(5,`button`,3)(6,`mat-icon`),Lb(7,`clear`),Uu(),Lb(8),Gb(9,`transloco`),Uu(),Hs(10,`button`,4)(11,`mat-icon`),Lb(12,`check`),Uu(),Lb(13),Gb(14,`transloco`),Uu()()),t&2&&(ZI(),Gm(i.data.title),ZI(2),Gm(i.data.content),ZI(2),_m(`mat-dialog-close`,!1),ZI(3),Yu(` `,qb(9,6,`uni.no`),` `),ZI(2),_m(`mat-dialog-close`,!0),ZI(3),Yu(` `,qb(14,8,`uni.yes`),` `))},dependencies:[Gc,Vo,zt,Pt,Rt,jt,Ft,j8,P8,i8],encapsulation:2})};var O=class e{dialog=g(_);open(n,t){return this.dialog.open(k,{width:`sm`,data:{title:n,content:t}}).afterClosed()}static ɵfac=function(t){return new(t||e)};static ɵprov=S({token:e,factory:e.ɵfac,providedIn:`root`})};var Qt={DELETE:be(`custom-confirm-dialog.delete-post.title`),UNSAVED_WORK:be(`custom-confirm-dialog.unsaved-work.title`),DEFAULT:be(`custom-confirm-dialog.default.title`)};var Xt={DELETE:be(`custom-confirm-dialog.delete-post.content`),UNSAVED_WORK:be(`custom-confirm-dialog.unsaved-work.content`),DEFAULT:be(`custom-confirm-dialog.default.content`)};var Vt=class e{confirm=g(O);transloco=g(c_);open(n){let t=Qt[n],i=Xt[n];return this.confirm.open(this.transloco.translate(t),this.transloco.translate(i)).pipe(If(),z(a=>!!a))}static ɵfac=function(t){return new(t||e)};static ɵprov=S({token:e,factory:e.ɵfac,providedIn:`root`})};export{Vt as n,s as r,It as t};
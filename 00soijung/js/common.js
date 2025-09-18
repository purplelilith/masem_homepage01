
function alertLayer(msg, title, callback) {
	let targetBody = $('body');
	if($('#layout_header').length == 0) {
		targetBody = $(parent.document.body);
	}

	const rndStr = generateRandomString(10);

	let html = `
    <div class="msg_layer" id="alert_layer_${rndStr}">
        <div class="modal_wrap">
            <div class="scroll_box">
                <div class="modal_cont">
                    <div class="cont">
                        <p class="alertMessage_${rndStr}"></p>
                        <div class="btn_wrap">
                            <button class="btm_btn small" id="alertBtn_${rndStr}">확인</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;

	targetBody.append(html);

	const modal = targetBody.find('#alert_layer_'+rndStr);
	const modalMessage = targetBody.find('.alertMessage_'+rndStr);

	// 모달에 제목과 메시지 설정
	//$(modalTitle).text(title);
	modalMessage.html(msg);

	const alertBtn = targetBody.find('#alertBtn_'+rndStr);
	modal.addClass('open');

	// 포커스 제거
	document.activeElement.blur();

	alertBtn.on('click', function() {
		targetBody.find('#alert_layer_'+rndStr).remove();
		if (callback) callback();
	});

	// 엔터 및 스페이스 키 이벤트 처리
	$(document).on('keydown.alertLayer', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			const topModal = $('.msg_layer').last();
			if (topModal.length) {
				topModal.find('.btm_btn').click();
			}
		}
	});

	// alertLayer가 닫힐 때 이벤트 핸들러 제거
	alertBtn.on('click', function() {
		$(document).off('keydown.alertLayer');
	});
}



function confirmLayer( message, title, yesCallback, noCallback) {
	let targetBody = $('body');
	if($('#layout_header').length == 0) {
		targetBody = $(parent.document.body);
	}

	const rndStr = generateRandomString(10);

	let html = `
    <div class="msg_layer" id="confirm_layer_${rndStr}">
        <div class="modal_wrap">
            <div class="scroll_box">
                <div class="modal_cont">
                    <div class="cont">
                        <p class="confirmMessage_${rndStr}"></p>
                        <div class="btn_wrap">
                            <button class="btm_btn small" id="confirmBtn_${rndStr}">확인</button>
                            <button class="btm_btn small wh" id="cancelBtn_${rndStr}" >취소</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;

	targetBody.append(html);

	// 모달 요소 가져오기
	const modal = targetBody.find('#confirm_layer_'+rndStr);
	const modalTitle = targetBody.find('.confirmTitle_'+rndStr);
	const modalMessage = targetBody.find('.confirmMessage_'+rndStr);
	const confirmBtn = targetBody.find('#confirmBtn_'+rndStr);
	const cancelBtn = targetBody.find('#cancelBtn_'+rndStr);

	if(title == '') {
		targetBody.find('#confirm_layer_'+rndStr+' .tit_wrap').hide();
	} else {
		targetBody.find('#confirm_layer'+rndStr+' .tit_wrap').show();
	}
	// 모달에 제목과 메시지 설정
	modalTitle.text(title);
	modalMessage.html(message);

	// 모달 보이기
	targetBody.find('#confirm_layer_'+rndStr).addClass('open');

	// 포커스 제거
	document.activeElement.blur();


	// 확인 버튼 클릭 시 콜백 함수 호출 및 모달 닫기
	confirmBtn.on('click', function() {
		targetBody.find('#confirm_layer_' + rndStr).remove();
		if (yesCallback) yesCallback();
		$(document).off('keydown.confirmLayer');
	});

	// 취소 버튼 클릭 시 콜백 함수 호출 및 모달 닫기
	cancelBtn.on('click', function() {
		targetBody.find('#confirm_layer_' + rndStr).remove();
		if (noCallback) noCallback();
		$(document).off('keydown.confirmLayer');
	});


	// 엔터 및 스페이스 키 이벤트 처리
	$(document).on('keydown.confirmLayer', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			const topModal = $('.msg_layer').last();
			if (topModal.length) {
				topModal.find('#confirmBtn_' + rndStr).click();
			}
		}
	});
	/*
        // 닫기 버튼 클릭 시 모달 닫기
        closeBtn.on('click', function() {
            targetBody.find('#confirm_layer_' + rndStr).remove();
            if (noCallback) noCallback();
        });
    */
	// 모달 외부를 클릭하면 모달 닫기
	$(window).on('click', function(event) {
		if (event.target == modal[0]) {
			targetBody.find('#confirm_layer_' + rndStr).remove();
			if (noCallback) noCallback();
		}
	});
}


function setDateYnChange(){
	if($('#setDateYn').is(':checked') == false){
		$('.setDate').attr('disabled', true);
	}else{
		$('.setDate').attr('disabled', false);
	}
}


//공통값
var loadingYn = 'Y';
var subMenuViewYn = 'N';

//* LNB Navigation */
function activeLNB(id, cnt, n) {
	for(num=1; num<=parseInt(cnt); num++) {
		$("#Um"+num).removeClass("current"); 
		$("#Lm"+num).css("visibility", "hidden"); 
		$("#Lm"+num).css("display", "none"); 
	}
	$("#Um"+n).addClass("current"); 
	$("#"+id).css("visibility", "visible"); //해당 ID만 보임
	$("#"+id).css("display", "block"); //해당 ID만 보임
}

function onblueLNB(id) {
	$("#"+id).css("visibility", "hidden");
	$("#"+id).css("display", "none");
}   
/*기본형 스타일 끝*/


/*헤더 DropDown style*/


//* LNB Navigation */
function activeLNB1(id, cnt, n) {
	$("#Um"+n).addClass("current"); 
 
	for(num=1; num<=parseInt(cnt); num++) {
		if (subMenuViewYn=='N') {
			$("#Lm1"+num).show().animate({height:'200px'},300); 
		}
	}
	if (subMenuViewYn=='N') {
		$('#subMenuBg').slideDown(300);
		$('#lnb1').height('240');
		$('#subMenuBgBottom').css('display','block');
		$('.dimmed').show();
	}
	subMenuViewYn='Y';
	$('#showYn').text(subMenuViewYn);

}

function onblueLNB1(cnt, n) {
	$("#Um"+n).addClass("current"); 
	for(num=1; num<=parseInt(cnt); num++) {
		if (subMenuViewYn=='Y') {
			$("#Lm1"+num).animate({height:'0px'},100); 
		}
	}
	if (subMenuViewYn=='Y') {
		$('#subMenuBg').slideUp(100);
		$('#lnb1').animate({height:'71px'},100);
		$('#subMenuBgBottom').css('display','none');
		$('.dimmed').hide();
	}
	subMenuViewYn='N';
	$('#showYn').text(subMenuViewYn);

}  
/*퓨처헤더 style 끝*/

function activeLNBM(id, cnt) {
	for(num=1; num<=parseInt(cnt); num++) {
		$("#Lm"+num).css("visibility", "visible"); 
	}
}
function activeLNBM1(id, cnt) {
	for(num=1; num<=parseInt(cnt); num++) {
		$("#Lm1"+num).css("visibility", "visible"); 
	}
}

$(document).ready(function () {
//	new WOW().init();
})


/* image rollover */
$(document).ready(function() {
   $("img.rollover").mouseover(function() {
	 $(this).attr("src", $(this).attr("src").replace("_off","_on")); 
   });
   $("img.rollover").mouseout(function() {
	 $(this).attr("src", $(this).attr("src").replace("_on", "_off"));
   }); 
});

//처리후 마무리하는 script
/*
0:결과 기호 OK / 그외
1:결과메세지
2:link주소
3:함수명
*/
function scriptEnd(v) {
	var vSplit = v.split('||');
	var vLen = vSplit.length;
	if (vSplit[0]=='OK') {
		if (vSplit[1]!='') {
			alertLayer(vSplit[1]);
		}
		if (vSplit[2]!='') {
			linkScript(vSplit[2]);
		}
		if (vLen>3) {
			for (ii=3;ii<vLen;ii++) {
				scriptExec(vSplit[ii]);
			}
		}
	} else {
		alertLayer(v);
	}
}
function scriptExec(fnExe) {
	alertLayer(fnExe);
	fnExe;
}
function linkScript(v) {
	location.href=v;
}

function getCookie(strName) {
	var strArg = new String(strName + "=");	
	var nArgLen, nCookieLen, nEnd;
	var i = 0, j;	
	nArgLen    = strArg.length;
	nCookieLen = document.cookie.length;	
	if(nCookieLen > 0) {	
		while(i < nCookieLen) {		
			j = i + nArgLen;			
			if(document.cookie.substring(i, j) == strArg) {			
				nEnd = document.cookie.indexOf (";", j);				
				if(nEnd == -1) nEnd = document.cookie.length;				
				return unescape(document.cookie.substring(j, nEnd));			 
			}			
			i = document.cookie.indexOf(" ", i) + 1;
			if (i == 0) break;
		}
	}	
	return("");
}

function setCookie( name, value, expiredays ) {
	var todayDate = new Date();
	todayDate.setDate( todayDate.getDate() + expiredays );
	document.cookie = name + "=" + escape( value ) + "; path=/; expires=" + todayDate.toGMTString() + ";"
}

function deleteCookie(cookieName){
    var expireDate = new Date();
    expireDate.setDate(expireDate.getDate() - 1);
    document.cookie = cookieName + "= " + "; expires=" + expireDate.toGMTString();
}

function setStorage(name, value, expiredays = 7) {
	// 쿠키 저장
	const date = new Date();
	date.setDate(date.getDate() + expiredays);
	document.cookie = `${name}=${encodeURIComponent(value)}; path=/; expires=${date.toUTCString()};`;

	// localStorage 저장
	localStorage.setItem(name, value);
}

function getStorage(name) {
	// 쿠키에서 먼저 찾기
	const cookies = document.cookie.split(';');
	for (let i = 0; i < cookies.length; i++) {
		let [key, val] = cookies[i].trim().split('=');
		if (key === name) return decodeURIComponent(val);
	}

	// 없으면 localStorage에서 찾기
	const localVal = localStorage.getItem(name);
	return localVal !== null ? localVal : '';
}

function deleteStorage(name) {
	// 쿠키 삭제
	document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;`;

	// localStorage 삭제
	localStorage.removeItem(name);
}


function closeWinPop(getID, dd){ 
	if ($('#popWin'+getID).is(':checked') == true) {
		setCookie('WP'+getID, "done" ,dd );
	}
	window.close();
}
function closeLayerPop(getID, dd){ 
	if ($('#popLayer'+getID).is(':checked') == true) {
		setCookie('LP'+getID, "done" ,dd );
	}
	$("#layer_popup"+getID).hide();
	$(".popupBg").hide();
	$('body').css('overflow-y', 'auto');
}


//레이어 팝업 열기
function openLayer(IdName, tpos, lpos){
	$('#bgClose').css('height', $(document).height()+'px');
	$('#bgClose').css('display', 'block');

	var pop = document.getElementById(IdName);
	var scrollPos = ($(document).scrollTop());
	pop.style.display = "block";
	if (tpos=='') {
		var iHeight = ($(window).height() - $('#'+IdName).outerHeight())/2;
		pop.style.top = (iHeight+scrollPos) + "px";
	} else {
		pop.style.top = tpos + "px";
	}
	if (lpos=='') {
		var iWidth = ($(window).width() - $('#'+IdName).outerWidth())/2;
		pop.style.left = iWidth + "px";
	} else {
		pop.style.left = lpos + "px";
	}
}

//레이어 팝업 닫기
function closeLayer(IdName){
	var pop = document.getElementById(IdName);
	pop.style.display = "none";
	$('#bgClose').css('display', 'none');
}

function layerPopViewEnd(v) {
	openLayer('popView','','');
}

//레이어 중앙정렬
function centerLayer(divid) {
	var pop = document.getElementById(divid);
	var scrollPos = ($(document).scrollTop());

	var iHeight = ($(window).height() - $('#'+divid).outerHeight())/2;
	var iWidth = ($(window).width() - $('#'+divid).outerWidth())/2;
	pop.style.top = (iHeight+scrollPos) + "px";
	pop.style.left = iWidth + "px";
}

//체크박스 공통함수
function checkToggle(chkid, chknm) {
	if ($('#'+chkid).is(':checked')==true) {
		$('input:checkbox[id^='+chknm+']').prop('checked',true);
	} else {
		$('input:checkbox[id^='+chknm+']').prop('checked',false);
	}

}

//ajax 처리 
function ajaxProc(divid, frmnm, urlLink, pa, returnData) {
	if (frmnm!='') {
		if (pa!='') {
			pa = $('#'+frmnm).serialize() + '&'+ pa;
		} else {
			pa = $('#'+frmnm).serialize();
		}
	}
	if (loadingYn=='Y') {
		$('#loading').show();
	}
	$.ajax({
		url : urlLink
		,type : 'POST'
		,dataType : 'html'
		,contentType :"application/x-www-form-urlencoded;charset=UTF-8"
		,data : pa
		,beforeSend: function() {
		}
		,success : function(data) {
			$('#loading').hide();
			if (divid!='') {
				$('#'+divid).html(data);
			}
			if (returnData != '') {
				returnData(data);
			}
		}
		,error : function(xhr, ajaxOptions, thrownError) {
			$('#loading').hide();
			alertLayer(xhr.status + " : " + thrownError);
		}

	});
}

//ajax 처리 
function ajaxJsonProc(divid, frmnm, urlLink, pa, returnData, method) {
	if (frmnm!='') {
		if (pa!='') {
			pa = $('#'+frmnm).serialize() + '&'+ pa;
		} else {
			pa = $('#'+frmnm).serialize();
		}
	}
	if (loadingYn=='Y') {
		$('#loading').show();
	}

	if (method == undefined || method != 'GET') {
		method = 'POST';
	}
	$.ajax({
		url : urlLink
		,type : method
		,dataType : 'json'
		,contentType :"application/x-www-form-urlencoded;charset=UTF-8"
		,data : pa
		,beforeSend: function() {
		}
		,success : function(data) {
			$('#loading').hide();
			if (divid!='') {
				$('#'+divid).html(data);
			}
			if (returnData != '') {
				returnData(data);
			}
		}
		,error : function(xhr, ajaxOptions, thrownError) {
			$('#loading').hide();
			alertLayer(xhr.status + " : " + thrownError);
		}

	});
}


//ajax 이미지 form 업로드 처리 
function ajaxMultiProc(divid, returnData) {
	if (loadingYn=='Y') {
		$('#loading').show();
	}
	$('#'+divid).ajaxSubmit({
		type:"POST",
		dataType:"html",
		contentType :"application/x-www-form-urlencoded;charset=UTF-8",
		beforeSend: function() {
		},
		uploadProgress: function(event, position, total, percentComplete) {
		},
		success: function( data ){
			$('#loading').hide();
			returnData(data);
		},
		error: function (xhr, ajaxOptions, thrownError) {
			$('#loading').hide();
			alertLayer(xhr.status + " : " + thrownError);
		}
	});
}


/*sns 연동 관련*/
function pstTwitter(msg,url) {
	var href = "http://twitter.com/share?text=" + encodeURIComponent(msg) + "&url=" + encodeURIComponent(url);
	var a = window.open(href, 'twitter', 'width=466, height=356');
	if ( a ) {
		a.focus();
	}
}
function pstMe2Day(msg,url,tag) {
	var href = "http://me2day.net/posts/new?new_post[body]=" + encodeURIComponent(msg) + " " + encodeURIComponent(url) + "&new_post[tags]=" + encodeURIComponent(tag);
	var a = window.open(href, 'me2Day', 'width=466, height=356');
	if ( a ) {
		a.focus();
	}
}

//페이스북은 og 태그를 변경해야 함
function pstFaceBook(msg,url, tag, img) {
	//var href = "http://www.facebook.com/sharer.php?u=" + encodeURIComponent(url) + "&t=" + encodeURIComponent(msg) +"&i="+ encodeURIComponent(tag);
	var href="";
	href = "http://www.facebook.com/sharer/sharer.php?u="+ encodeURIComponent(url);
     //          +"&p[images][0]="+ encodeURIComponent(img) 
     //          +"&p[title]="+ encodeURIComponent(msg) 
     //          +"&p[summary]="+encodeURIComponent(tag);
    //href = href.split("#").join("%23");
    
	//href = encodeURI(href);
//	alertLayer(href);
//return;
	var a = window.open(href, 'facebook', 'width=466, height=356');
	if ( a ) {
		a.focus();
	}
}

function pstYozmDaum(link,prefix,parameter) {
	var href = "http://yozm.daum.net/api/popup/prePost?link=" + encodeURIComponent(link) + "&prefix=" + encodeURIComponent(prefix);
	var a = window.open(href, 'yozm', 'width=466, height=356');
	if ( a ) {
		a.focus();
	}
}

function pstTwitterMobile(msg,url) {
	var href = "http://twitter.com/intent/tweet?p__g=i__n&text=" + encodeURIComponent(msg) + " " + encodeURIComponent(url);
	var a = window.open(href, 'twitter', 'width=466, height=356');
	if ( a ) {
		a.focus();
	}
}
function pstFaceBookMobile(msg,url, tag, img) {
	//var href = "http://www.facebook.com/sharer.php?u=" + encodeURIComponent(url) + "&t=" + encodeURIComponent(msg) +"&i="+ encodeURIComponent(tag);
	var href="";
	href = "http://m.facebook.com/sharer.php?p__g=i__n&s=100&u="+ encodeURIComponent(url);
    //href = href.split("#").join("%23");

	//href = encodeURI(href);
	//alertLayer(href);

	var a = window.open(href, 'facebook', 'width=466, height=356');
	if ( a ) {
		a.focus();
	}
}

function pstNaverBlog(msg,url, tag, img) {
	var href="";
	href = "http://blog.naver.com/ScrapForm.nhn?blogId=naver&source_type=3&title="+msg+"&source_url="+encodeURIComponent(url);
	var a = window.open(href, 'facebook', 'width=466, height=356');
	if ( a ) {
		a.focus();
	}
}


function shareNaverBlog(url, title) {
	var encodeUrl = encodeURI(encodeURIComponent(url));
	var encodeTitle = encodeURIComponent( title );

	//console.log(decodeURIComponent(decodeURI(encodeUrl)));


	//var link = format( 'https://share.naver.com/web/shareView.nhn?url={0}&title={1}', encodeUrl, encodeTitle );
	var shareURL = "https://share.naver.com/web/shareView?url=" + encodeUrl + "&title=" + encodeTitle;
	window.open( shareURL, 'share', 'width=500, height=500' ); 
}


function snsCon(g, msg, url, tag, img) {
	if (g=="tw") {
		pstTwitter(msg,url);
	} else if (g=="fb") {
		pstFaceBook(msg,url, tag, img);
	} else if (g=="mt") {
		pstMe2Day(msg,url,tag);
	} else if (g=="yz") {
		pstYozmDaum(url,msg, '')
	} else if (g=="nb") {
//		pstNaverBlog(msg,url, '')
		//pstNaverBlog(msg,url, '')
		msg = document.title;
		shareNaverBlog(url,msg);
	} else if (g == "ka") {
		kakaoTalkShare(msg, tag, img, url);
	}
}

function snsConMobile(g, msg, url, tag, img) {
	if (g=="tw") {
		pstTwitterMobile(msg,url);
	} else if (g=="fb") {
		pstFaceBookMobile(msg,url, tag, img);
	}
}

//kakao init 을 실행한후 실행해야함
function kakaoTalkShare(tit, desc, img, linkUrl) {
	Kakao.Link.sendDefault({
		objectType: 'feed',
		content: {
		  title: tit,
		  description: desc,
		  imageUrl: img,
		  link: {
			mobileWebUrl: linkUrl,
			webUrl: linkUrl
		  }
		},
		buttons: [
		  {
			title: '웹으로 보기',
			link: {
			  mobileWebUrl: linkUrl,
			  webUrl: linkUrl
			}
		  },
		  /*
		  {
			title: '앱으로 보기',
			link: {
			  mobileWebUrl: linkUrl,
			  webUrl: linkUrl
			}
		  }
		  */
		]
	});
	/*
	Kakao.Link.sendTalkLink({
		label: tit,
		image: {
			src : img,
			width : '300',
			height : '200'
		}
	});
	*/
}

/** ------------------------------------------------------------------------------------------------
fnOnlyNumber() - 숫자만입력을받는다 
사용예)
onkeydown="return onlyNumber(event);" onkeyup="removeChar(event);" style="ime-mode:disabled;"
 ------------------------------------------------------------------------------------------------**/
function onlyNumber(event){
	event = event || window.event;
	var keyID = (event.which) ? event.which : event.keyCode;
	if ( (keyID >= 48 && keyID <= 57) || (keyID >= 96 && keyID <= 105) || keyID == 8 || keyID == 46 || keyID == 37 || keyID == 39 || keyID == 190 || keyID == 110 || keyID == 109 || keyID == 45 || keyID == 189 ) 
		return;
	else
		return false;
}
function removeChar(event) {
	event = event || window.event;
	var keyID = (event.which) ? event.which : event.keyCode;
	if ( keyID == 8 || keyID == 46 || keyID == 37 || keyID == 39 ) 
		return;
	else
		event.target.value = event.target.value.replace(/[^-\.\,0-9]/g, "");
}

function numberViewKorean(viewId, num, unit) {	
	var hanA = new Array("","일","이","삼","사","오","육","칠","팔","구","십"); 
	var danA = new Array("","십","백","천","","십","백","천","","십","백","천","","십","백","천"); 
	var result = ""; 
	num = num.replace(/,/g,'');
	for(i=0; i<num.length; i++) {	
		str = ""; 
		han = hanA[num.charAt(num.length-(i+1))]; 
		if(han != "") str += han+danA[i]; 
		if(i == 4) str += "만"; 
		if(i == 8) str += "억"; 
		if(i == 12) str += "조"; 
		result = str + result; 
	} 
	if (num != 0) {
		result = result + " "+ unit; 
	}
	//return result ; 
	$('#'+viewId).text(result);
}

function regChk(f, ty){
	var msg='';
	if (ty=='kor') {
		regexp = /^[\ㄱ-ㅎ ㅏ-ㅣ 가-힣\s]+$/;
		msg = '한글만';
	} else if (ty=='num') {
		regexp = /^[0-9]+$/;
		msg = '숫자만';
	} else if (ty=='eng') {
		regexp = /^[a-zA-Z\s]+$/;
		msg = '영문만';
	} else if (ty=='numeng') {
		regexp = /^[a-zA-Z0-9]+$/;
		msg = '숫자와 영문만';
	} else if (ty=='koreng') {
		regexp = /^[가-힣a-zA-Z]+$/;
		msg = '한글과 영문만';
	}
	v = $('#'+f).val();
	if( !regexp.test(v) ) {
		if (event.keyCode==8 || event.keyCode==9 || event.keyCode==37 || event.keyCode==39 || event.keyCode==46 ) {
		} else {
			alertLayer(msg+"입력하세요");
			$('#'+f).val('');
		}
	}
	/*
	if((event.keyCode < 12592) || (event.keyCode > 12687)){
		alertLayer("한글만 입력이 가능합니다.");
		//f = '';
		event.returnValue = false
	}
	*/
}

function fnCheckPassword(upw) {
	regexp = /^[a-zA-Z0-9]{6,20}$/;
    if(!regexp.test(upw)) { 
        alertLayer('비밀번호는 숫자와 영문자 조합으로 6~12자리를 사용해야 합니다.');
        return;
    }
  
    var chk_num = $('#'+upw).val().search(/[0-9]/g); 
    var chk_eng = $('#'+upw).val().search(/[a-z]/ig); 
    if(chk_num < 0 || chk_eng < 0) { 
        alertLayer('비밀번호는 숫자와 영문자를 혼용하여야 합니다.');
		$('#'+upw).val('');
		$('#'+upw).focus();
        return;
    }
    if(/(\w)\1\1\1/.test($('#'+upw).val())) {
        alertLayer('비밀번호에 같은 문자를 4번 이상 사용하실 수 없습니다.');
		$('#'+upw).val('');
		$('#'+upw).focus();
        return;
    }
    return;
} 

//다음 주소검색
// f1:zonecode, f2: addr1, f3:addr2 f4:addrOld
function daumZipSearch(f1, f2, f3, f4) {
	new daum.Postcode({
		oncomplete: function(data) {
			if (f1!='') {
				document.getElementById(f1).value = data.zonecode;
			}
			/*
			//전체 주소에서 연결 번지 및 ()로 묶여 있는 부가정보를 제거하고자 할 경우,
			//아래와 같은 정규식을 사용해도 된다. 정규식은 개발자의 목적에 맞게 수정해서 사용 가능하다.
			var addr = data.address.replace(/(\s|^)\(.+\)$|\S+~\S+/g, '');
			document.getElementById(f3).value = addr;
			*/

			if (f2!='') {
				var addr = data.roadAddress.replace(/(\s|^)\(.+\)$|\S+~\S+/g, '');
				document.getElementById(f2).value = addr;
			}

			if (f4!='') {
				var addr = data.jibunAddress.replace(/(\s|^)\(.+\)$|\S+~\S+/g, '');
				document.getElementById(f4).value = addr;
			}
			
			if (f3!='') {
				document.getElementById(f3).focus();
			}
		}
	}).open();
}

//날짜 기간설정 (1주일/한달/3개월)
//v : 구분(w, m, 3m)
function setDate(sdate, edate, v) {
	var eD = $('#'+edate).val();
	var today;
	var year;
	var month;
	var day;

	if (eD=='') {
		today = new Date();
		year = today.getFullYear();
		month = today.getMonth()+1;
		day = today.getDate();
	} else {
		var eDSplit = eD.split('-');
		year = eDSplit[0];
		month = parseInt(eDSplit[1]);
		day = parseInt(eDSplit[2]);
	}
	if (month<10) {
		month = '0'+month;
	}
	if (day<10) {
		day = '0'+day;
	}

	var curD = year+'-'+month+'-'+day;

	$('#'+edate).val(curD);

	var resultDate;
	if (v=='w') {
		resultDate = new Date(year, month-1, day-7);
	} else if (v=='m') {
		resultDate = new Date(year, month-2, day);
	} else if (v=='3m') {
		resultDate = new Date(year, month-4, day);
	}

	year = resultDate.getFullYear();
	month = resultDate.getMonth()+1;
	day = resultDate.getDate();

	if (month<10) {
		month = '0'+month;
	}
	if (day<10) {
		day = '0'+day;
	}
	var resD = year+'-'+month+'-'+day;
	$('#'+sdate).val(resD);
}

//숫자콤마
function comma(str) {
	var parts=str.toString().split(".");

    str = String(parts[0]);
	str = String(str).replace(/,/gi,'');
	str = str.replace(/(\d)(?=(?:\d{3})+(?!\d))/g, '$1,');
	if (parts.length==2) {
		str = str +'.'+ parts[1];
	}
    return str;
    //return str.replace(/(\d)(?=(?:\d{3})+(?!\d))/g, '$1,');
}

//콤마풀기
function uncomma(str) {
    str = String(str);
    return str.replace(/[^\d]+/g, '');
}

//글자수 제한 체크 
function len_chk(txtid, len, lenchk) {  
	var txtLength = $('#'+txtid).val().length; 

	if(txtLength > len){  
		alertLayer("글자수는 "+len+"자로 제한됩니다.!");
		$('#'+txtid).val($('#'+txtid).val().substring(0,len));  
		$('#'+txtid).focus();  
	} 
	if (lenchk!='') {
		$('#'+lenchk).text(txtLength+'/'+len+' bytes');
	}
} 

function regChk2(f, ty){
	var msg='';
	if (ty=='kor') {
		regexp = /^[\ㄱ-ㅎ ㅏ-ㅣ 가-힣\s]+$/;
		msg = '한글만';
	} else if (ty=='num') {
		regexp = /^[0-9]+$/;
		msg = '숫자만';
	} else if (ty=='eng') {
		regexp = /^[a-zA-Z\s]+$/;
		msg = '영문만';
	} else if (ty=='numeng') {
		regexp = /^[a-zA-Z0-9]+$/;
		msg = '숫자와 영문만';
	} else if (ty=='koreng') {
		regexp = /^[가-힣a-zA-Z]+$/;
		msg = '한글과 영문만';
	}
	v = $('#'+f).val();

	if( !regexp.test(v) ) {
		alertLayer(msg+"입력하세요");
		$('#'+f).val('');
		return false;
	}
	return;

}

function regChk(f, ty){
	var msg='';
	if (ty=='kor') {
		regexp = /^[\ㄱ-ㅎ ㅏ-ㅣ 가-힣\s]+$/;
		msg = '한글만';
	} else if (ty=='num') {
		regexp = /^[0-9]+$/;
		msg = '숫자만';
	} else if (ty=='eng') {
		regexp = /^[a-zA-Z\s]+$/;
		msg = '영문만';
	} else if (ty=='numeng') {
		regexp = /^[a-zA-Z0-9]+$/;
		msg = '숫자와 영문만';
	} else if (ty=='koreng') {
		regexp = /^[가-힣a-zA-Z]+$/;
		msg = '한글과 영문만';
	}
	v = $('#'+f).val();
	//alertLayer(event.keyCode);
	if( !regexp.test(v) ) {
		if (event.keyCode==8 || event.keyCode==13 || event.keyCode==9 || event.keyCode==37 || event.keyCode==39 || event.keyCode==46 || event.keyCode==93 || event.keyCode==229 || event.keyCode==116 ) {
			event.returnValue = false;
		} else {
			alertLayer(msg+"입력하세요");
			$('#'+f).val('');
			event.returnValue = false;
			return false;
		}
	}
	event.returnValue = false;
	/*
	if((event.keyCode < 12592) || (event.keyCode > 12687)){
		alertLayer("한글만 입력이 가능합니다.");
		//f = '';
		event.returnValue = false
	}
	*/
}

//사용자 출력 함수
function printUser(divid) {

	$("#"+divid).print({
		addGlobalStyles : '/inc/css/CMS.css',
		stylesheet : '/inc/css/CMS.css',
		rejectWindow : true,
		noPrintSelector : ".no-print",
		iframe : true,
		append : null,
		prepend : null
	});
}

//관리자 출력 함수
function printMng(divid) {

	$("#"+divid).print({
		addGlobalStyles : '<?=AdminPath?>/inc/css/sub.css',
		stylesheet : '<?=AdminPath?>/inc/css/board.css',
		rejectWindow : true,
		noPrintSelector : ".no-print",
		iframe : true,
		append : null,
		prepend : null
	});
}

//이미지 확장자 체크
function fnImgExtCheck(id){
	var strFile = $("#"+id).val();
	var ext = strFile.split('.').pop().toLowerCase();
	if($.inArray(ext, ['gif','jpg','jpeg','png']) == -1) {
		return false;
	} else{
		return true;
	}
}


//브라우저 체크
function getVersionIE () { 
	var word; 
	var version = "N/A"; 

	var agent = navigator.userAgent.toLowerCase(); 
	var name = navigator.appName; 

	// IE old version ( IE 10 or Lower ) 
	if ( name == "Microsoft Internet Explorer" ) word = "msie "; 

	else { 
		// IE 11 
		if ( agent.search("trident") > -1 ) word = "trident/.*rv:"; 

		// IE 12  ( Microsoft Edge ) 
		else if ( agent.search("edge/") > -1 ) word = "edge/"; 
	} 

	var reg = new RegExp( word + "([0-9]{1,})(\\.{0,}[0-9]{0,1})" ); 

	if (  reg.exec( agent ) != null  ) version = RegExp.$1 + RegExp.$2; 
	return version; 
} 

function cclView() {
	var cI='';
	var cT='';
	
	var v1,v2;
	v1 = $(':radio[name=ccl1]:checked').val();
	v2 = $(':radio[name=ccl2]:checked').val();

	if (v1=='Y') {
		if (v2=='Y') {
			cI='https://i.creativecommons.org/l/by/4.0/88x31.png';
			cT='이 저작물은 크리에이티브 커먼즈 저작자표시 4.0 국제 라이선스에 따라 이용할 수 있습니다.';
		} else if (v2=='N') {
			cI='https://i.creativecommons.org/l/by-nd/4.0/88x31.png';
			cT='이 저작물은 크리에이티브 커먼즈 저작자표시-변경금지 4.0 국제 라이선스에 따라 이용할 수 있습니다.';
		} else {
			cI='https://i.creativecommons.org/l/by-sa/4.0/88x31.png';
			cT='이 저작물은 크리에이티브 커먼즈 저작자표시-동일조건변경허락 4.0 국제 라이선스에 따라 이용할 수 있습니다.';
		}
	} else {
		if (v2=='Y') {
			cI='https://i.creativecommons.org/l/by-nc/4.0/88x31.png';
			cT='이 저작물은 크리에이티브 커먼즈 저작자표시-비영리 4.0 국제 라이선스에 따라 이용할 수 있습니다.';
		} else if (v2=='N') {
			cI='https://i.creativecommons.org/l/by-nc-nd/4.0/88x31.png';
			cT='이 저작물은 크리에이티브 커먼즈 저작자표시-비영리-변경금지 4.0 국제 라이선스에 따라 이용할 수 있습니다.';
		} else {
			cI='https://i.creativecommons.org/l/by-nc-sa/4.0/88x31.png';
			cT='이 저작물은 크리에이티브 커먼즈 저작자표시-비영리-동일조건변경허락 4.0 국제 라이선스에 따라 이용할 수 있습니다.';
		}
	}
	$('#cclImg').attr('src',cI);
	$('#cclText').text(cT);
}

//숫자체크
function numberChk(key) {
	var str =  ($('#'+key).val()).replace(/\./g, '');

	for(i=0; i<str.length; i++) {
		temp = str.charAt(i);
		if((temp >= "0" && temp <= "9") ){
			return true;
		}else{
			//$(this).showMessage(key, command, value);
			return false;
		}
	}
}

//소셜 로그인
/*
트위터 : https://apps.twitter.com
페이스북: https://developers.facebook.com/apps
네이버: https://nid.naver.com/oauth2.0/authorize
카카오톡 : https://dev.kakao.com/
다음: http://developers.daum.net/ 
구글 : https://code.google.com/apis/console
*/
function snsLogin(g, id, backUrl, st) { 
    if(g =="naver") { 
        var win = window.open("https://nid.naver.com/oauth2.0/authorize?client_id="+id+"&response_type=code&redirect_uri="+backUrl+"&state="+st, "네이버 아이디로 로그인","width=320, height=480, toolbar=no, location=no");  
		/*
        var timer = setInterval(function() {    
            if(win.closed) {   
                window.location.reload(); 
            }   
        }, 500);  
		*/
    } else if(g =="twitter") { 
		alertLayer('준비중입니다.');
		return;
        var win = window.open("<?=G5_PLUGIN_URL?>/social_login/tw/login.php", "twLogin","width=720, height=580, toolbar=no, location=no,resizable=yes");  
    } else if(g =="facebook") { 
        var win = window.open("https://www.facebook.com/dialog/oauth?client_id="+id+"&redirect_uri="+backUrl+"&scope=public_profile,email&granted_scopes=public_profile,email", "fbLogin","width=620, height=500, toolbar=no, location=no,resizable=yes");  
    } else if(g =="daum") { 
		alertLayer('준비중입니다.');
		return;
	    var win = window.open("<?=DAUM_OAUTH_URL?>authorize?client_id=<?=DAUM_CONSUMER_KEY?>&response_type=code&redirect_uri=<?=DAUM_CALLBACK_URL?>&state=<?=$dastate?>", "다음 아이디로 로그인","width=520, height=700, toolbar=no, location=no");  
    } else if(g =="kakao") { 
		alertLayer('준비중입니다.');
		return;
        var win = window.open("<?=KAKAO_OAUTH_URL?>authorize?client_id=<?=KA_CONSUMER_KEY?>&response_type=code&redirect_uri=<?=KA_OAUTH_CALLBACK?>&state=<?=$kastate?>", "kakaologin","width=320, height=480, toolbar=no, location=no");  
    } else if(g =="google") { 
		alertLayer('준비중입니다.');
		return;
        var win = window.open("<?=G5_PLUGIN_URL?>/social_login/gg/login.php", "ggLogin","width=720, height=580, toolbar=no, location=no,resizable=yes");  
    } 
} 

//날짜 두개 비교
function compareDate(v, sd, ed) {
	if ($('#'+sd).val()!='' && $('#'+ed).val()!='') {
		if (v=='s') {
			if ($('#'+sd).val() > $('#'+ed).val()) {
				alertLayer('시작일은 종료일보다 크면 안됩니다.');
				$('#'+sd).val('');
			}
		} else {
			if ($('#'+sd).val() > $('#'+ed).val()) {
				alertLayer('종료일은 시작일보다 작으면 안됩니다.');
				$('#'+ed).val('');
			}
		}
	}
}

function fileCheck(file, msize) {
	// 사이즈체크
	var fileSize = 0;
	var maxSize = 1024 * msize;
	// 브라우저 확인
	var browser=navigator.appName;

	// 익스플로러일 경우
	if (browser=="Microsoft Internet Explorer"){
		var oas = new ActiveXObject("Scripting.FileSystemObject");
		fileSize = oas.getFile(file.value).size;
	} else {	// 익스플로러가 아닐경우
		fileSize = file.files[0].size;
	}


	//alertLayer("파일사이즈 : "+ fileSize +", 최대파일사이즈 : "+maxSize);

	if(fileSize > maxSize) {
		alertLayer("첨부파일 사이즈는 "+ msize +"KB 이내로 등록 가능합니다.    ");
		return false;
	} else {
		return true;
	}


}

//이미지 미리보기
$(function() {
	$("#imgInp").on('change', function(){
		readURL(this);
	});
});

function readURL(input) {
	if (input.files && input.files[0]) {
	var reader = new FileReader();

	reader.onload = function (e) {
			$('#blah').attr('src', e.target.result);
		}

	  reader.readAsDataURL(input.files[0]);
	}
}

function filePreView(fileId, previewId) {
	var fileName = $('#'+fileId).val();
	if (fileName=='') {
		alertLayer('파일을 업로드 하세요');
		$('#'+fileId).focus();
		return;
	}

	var ext = fileName.split('.').pop().toLowerCase();
	var fileType = '';
	switch(ext) {
		case 'mp4' : 
		case 'webm' : 
			fileType = 'video';
			break;
		default :
			fileType = 'img';

	}
	

	var upload = document.getElementById(fileId);

	if (typeof window.FileReader === 'undefined') {
		alertLayer('파일을 부를수 없습니다.');
		return;
	} 
	 
	var file = upload.files[0],
		 reader = new FileReader();

	reader.onload = function (event) {
		if (fileType == 'img') {
			console.log(event);
			var img = new Image();
			img.src = event.target.result;

			$('#'+fileId+'VideoPreView').css('height','0px');			

			$('#'+fileId+'PreView').attr('src', img.src);
		} else if (fileType == 'video') {
			src = event.target.result;
			
//			$('#'+previewId).attr('src', src);
			$('#'+fileId+'VideoPreView').css('height','auto');
			$('#'+fileId+'VideoPreView').attr('src',src);
			/*
			$('#'+fileId+'VideoPreView').find('source').attr('src',src);
			$('#'+fileId+'VideoPreView').find('source').attr('type','video/'+ext);
			*/

		}
	};

	reader.readAsDataURL(file);
}

//이미지 미리보기
function imgPreView(fileId, previewId) {
	if ($('#'+fileId).val()=='') {
		alertLayer('파일을 업로드 하세요');
		$('#'+fileId).focus();
		return;
	}

	var upload = document.getElementById(fileId);
	//var upload = document.getElementsById(fileId)[0];
	//alertLayer(upload.value);

	if (typeof window.FileReader === 'undefined') {
		alertLayer('이미지를 부를수 없습니다.');
		return;
	} 
	 
	var file = upload.files[0],
		 reader = new FileReader();

	reader.onload = function (event) {
		console.log(event);
		var img = new Image();
		img.src = event.target.result;

		// note: no onload required since we've got the dataurl...I think! :)
		//if (img.width > 560) { // holder width
		//  img.width = 560;
		//}

		//alertLayer(img);
		$('#'+previewId).attr('src', img.src);
	};

	reader.readAsDataURL(file);

}

// 사업자번호 체크
function checkBizID(bizID) {

	// bizID는 숫자만 10자리로 해서 문자열로 넘긴다.
	var checkID = new Array(1, 3, 7, 1, 3, 7, 1, 3, 5, 1);
	var tmpBizID, i, chkSum=0, c2, remander;
	bizID = bizID.replace(/-/gi,'');

	for (i=0; i<=7; i++) {
		chkSum += checkID[i] * bizID.charAt(i);
	}

	c2 = "0" + (checkID[8] * bizID.charAt(8));
	c2 = c2.substring(c2.length - 2, c2.length);
	chkSum += Math.floor(c2.charAt(0)) + Math.floor(c2.charAt(1));
	remander = (10 - (chkSum % 10)) % 10 ;


	if (Math.floor(bizID.charAt(9)) == remander) {
		return true; // OK!
	} 

	return false;

}

//넘버카운트
function numberCounter(target_frame, target_number) {
	this.count = 0; this.diff = 0;
	this.target_count = parseInt(target_number);
	this.target_frame = document.getElementById(target_frame);
	this.timer = null;
	this.counter();
};

numberCounter.prototype.counter = function() {
	var self = this;
	this.diff = this.target_count - this.count;

	if(this.diff > 0) {
		self.count += Math.ceil(this.diff / 5);
	}

	this.target_frame.innerHTML = this.count.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

	if(this.count < this.target_count) {
		this.timer = setTimeout(function() { self.counter(); }, 20);
	} else {
		clearTimeout(this.timer);
	}
};

function viewNum(divid, number) {
	new numberCounter(divid, number);
}

//주소보기
function viewZip(val1, val2, gb, id) {
	ajaxProc(id,'','/_Prog/common/zipcodeOptionView.php','gubun='+gb+'&val1='+val1+'&val2='+val2,'');
}

//아이디 중복체크 공통 (중복값 체크여부 변수는 dblChkVal 로 해야 함
function useridDblChk(uid) {
	if ($('#'+uid).val()=='') {
		alertLayer('중복체크할 아이디를 적으세요');
		$('#'+uid).focus();
		return;
	}
	ajaxProc('','','/_Prog/member/useridDblChk.php','userid='+$('#'+uid).val(), useridDblChkEnd);
}
function useridAdmDblChk(uid) {
	if ($('#'+uid).val()=='') {
		alertLayer('중복체크할 아이디를 적으세요');
		$('#'+uid).focus();
		return;
	}
	ajaxProc('','','/_Prog/member/useridAdmDblChk.php','userid='+$('#'+uid).val(), useridDblChkEnd);
}
function useridDblChkEnd(v) {
	var vSplit = v.split('||');
	$('#dblChkVal').val(vSplit[0]);
	alertLayer(vSplit[1]);
}

//파일삭제 공통
function delFile(idx) {
	if(confirm("삭제하시겠습니까?")){
		ajaxProc('', '', '/_Prog/common/fileDelete.php', 'idx='+idx, delFileEnd);
	} else {
		return;
	}
}
//동영상삭제 공통
function delMovie(v) {
	if (confirm('동영상정보를 삭제하시겠습니까?')) {
		ajaxProc('', '', '/_Prog/common/movieDelete.php', 'idx='+v, delMovieEnd);
	}
}

//클릭한 곳에 띄우기
function layerPosition(g, div) {
	var ly;
	if (g=='id') {
		ly = $('#'+div);
	} else {
		ly = $('.'+div);
	}
	var popH = ly.offset().top;
    ly.css("top", popH-100+'px');
   // return ly;
}

//해당 아이디 및 class로 아이디로 위치 이동
//hei 는 해당 높이만큼 강제 이동
function scrollMove(div, hei){
	var offset = $(div).offset();
	var top = 0;
	if (hei!='') {
		top = offset.top + parseInt(hei);
	} else {
		top = offset.top;
	}
	$('html, body').animate({scrollTop : top}, 400);
}

function copyToClipboard(val){
	/*
	var t = document.createElement("textarea");
	document.body.appendChild(t);
	t.value = val;
	t.select();
	document.execCommand('copy');
	document.body.removeChild(t);
	alertLayer('클립보드에 복사되었습니다');
	*/
	window.navigator.clipboard.writeText(val).then(() => {
		//alert('클립보드에 복사되었습니다.');
	  // 복사가 완료되면 이 부분이 호출된다.
		alertLayer('클립보드에 복사되었습니다');
	});
}



//복사기능
//<input id="clipboardtarget" type="text" value="" style="position:absolute;top:-9999em;"/> 를 공통부분에 추가한다.
function clipboardProc(v, tit) {
	$('#clipboardtarget').val(v);
	//input박스 value를 선택 
	$('#clipboardtarget').select(); 
	// Use try & catch for unsupported browser 
	try { // The important part (copy selected text) 
		var successful = document.execCommand('copy'); 
		alertLayer(tit);
		// if(successful) answer.innerHTML = 'Copied!'; 
		// else answer.innerHTML = 'Unable to copy!'; 
	} catch (err) { 
		alertLayer('이 브라우저는 지원하지 않습니다.') ;
	}

}

//게시글 신고
function bbsPoliceProc(g, bbsConfIdx, bbsIdx, commIdx) {
	if (confirm('해당글을 신고하시겠습니까?')) {
		ajaxProc('','','/_Ext/bbs/bbsPoliceProc.php','gubun='+g+'&bbsConfIdx='+bbsConfIdx+'&bbsIdx='+bbsIdx+'&commIdx='+commIdx,bbsPoliceProcEnd);
	}
}
function bbsPoliceProcEnd(v) {
	var vSplit = v.split('||');
	if (vSplit[0]=='OK') {
		alertLayer('신고가 등록되었습니다.\n관리자 확인후 처리하겠습니다.');
	} else {
		alertLayer(v);
	}
}

//추천 / 비추천
function likeYnProc(g, yn, idx) {
	var msg;
	if (yn=='Y') {
		msg = '추천';
	} else {
		msg = '비추천';
	}
	if (confirm('해당 글을 '+msg+' 하시겠습니가?')) {
		ajaxProc('','','/_Ext/bbs/likeYnProc.php','gubun='+g+'&yn='+yn+'&idx='+idx,likeYnProcEnd);
	}
}

function likeYnProcEnd(v) {
	var vSplit = v.split('||');
	if (vSplit[0]=='OK') {
		alertLayer(vSplit[1]+' 되었습니다.');
	} else {
		alertLayer(v);
	}
}

//시작페이지 설정
function setStartPage(t, url) {
	if (confirm('시작페이지로 설정하시겠습니까?')) {

		if (document.all && window.external){
			t.style.behavior='url(#default#homepage)';
			t.setHomePage(url);
		} else {
			alertLayer('해당 브라우저는 지원이 되지 않습니다.');
		}
	}
}

//time을 시간으로 표시
function msgTime() {	// 1초씩 카운트
	h = Math.floor(SetTime / 3600);	// 남은 시간 계산
	m = Math.floor((SetTime / 3600) % 60);	// 남은 시간 계산
	s = SetTime % 60;	// 남은 시간 계산
	var msg = fillZero(h,2) +":"+ fillZero(m,2) + ":" + fillZero(s,2);
	//document.all.ViewTimer.innerHTML = msg;		// div 영역에 보여줌 
	$('#leftHourView').text(msg);
	SetTime--;					// 1초씩 감소
	if (SetTime < 0) {			// 시간이 종료 되었으면..
		clearInterval(tid);		// 타이머 해제
		//alertLayer("종료");
	}

}

//즐겨찾기
function bookmark(url, title) {
	var agent = navigator.userAgent.toLowerCase();
	if (window.sidebar) { // Mozilla Firefox Bookmark
		window.sidebar.addPanel(location.href,document.title,"");
	} else if (window.external) { // IE Favorite
		if (agent.indexOf("chrome") != -1) {
			alertLayer('Ctrl(Cmd)+D키를 누르시면 즐겨찾기에 추가하실 수 있습니다.');
		} else {
			window.external.AddFavorite(location.href,document.title); 
		}
	} else if (window.opera && window.print) { // Opera Hotlist
		this.title=document.title;
	} else {
		alertLayer('Ctrl(Cmd)+D키를 누르시면 즐겨찾기에 추가하실 수 있습니다.');
	}

}

//자리수채우기
//n 숫자, width : 자리수
function fillZero(n, width) {
	n = n + '';
	return n.length >= width ? n : new Array(width - n.length + 1).join('0') + n;
}

//날짜더하고 빼기
//dateAddDel('2017-09-25', -7, 'd'); 
 //dateAddDel('2017-09-25', -1, 'm'); 
 //dateAddDel('2017-09-25', -1, 'y');
function dateAddDel(sDate, nNum, type) {
    var yy = parseInt(sDate.substr(0, 4), 10);
    var mm = parseInt(sDate.substr(5, 2), 10);
    var dd = parseInt(sDate.substr(8), 10);
	nNum = parseInt(nNum);

    
    if (type == "d") {
        d = new Date(yy, mm - 1, dd + nNum);
    }
    else if (type == "m") {
        d = new Date(yy, mm - 1, dd + (nNum * 31));
    }
    else if (type == "y") {
        d = new Date(yy + nNum, mm - 1, dd);
    }
 
    yy = d.getFullYear();
    mm = d.getMonth() + 1; mm = (mm < 10) ? '0' + mm : mm;
    dd = d.getDate(); dd = (dd < 10) ? '0' + dd : dd;
 
    return '' + yy + '-' +  mm  + '-' + dd;
}

function alertJs(msg, f, callFun, funData) {
	var param='';
	if (f!='') {
		alertBoxFocus(msg, f)
	} else {
		alertBox(msg, callFun, funData);
	}
}

function goUrl(v) {
	location.href=v.url;
}

//alert창 기능 모음
function alertBox(txt, callbackMethod, jsonData){
    modal({
        type: 'alert',
        title: '알림',
        text: txt,
        callback: function(result){
            if(callbackMethod){
                callbackMethod(jsonData);
            }
        }
    });
}
 
function alertBoxFocus(txt, obj){
    modal({
        type: 'alert',
        title: '알림',
        text: txt,
        callback: function(result){
            $('#'+obj).focus();
			$(window).scrollTop($('#'+obj).offset().top - 250);
        }
    });
}
 
    
function confirmBox(txt, callbackMethod, jsonData){
    modal({
        type: 'confirm',
        title: '알림',
        text: txt,
        callback: function(result) {
            if(result){
                callbackMethod(jsonData);
            }
        }
    });
}
 
function promptBox(txt, callbackMethod, jsonData){
    modal({
        type: 'prompt',
        title: 'Prompt',
        text: txt,
        callback: function(result) {
            if(result){
                callbackMethod(jsonData);
            }
        }
    });
}
 
function successBox(txt){
    modal({
        type: 'success',
        title: 'Success',
        text: txt
    });
}
 
function warningBox(txt){
    modal({
        type: 'warning',
        title: 'Warning',
        text: txt,
        center: false
    });
}
 
function infoBox(txt){
    modal({
        type: 'info',
        title: 'Info',
        text: txt,
        autoclose: true
    });
}
 
function errorBox(txt){
    modal({
        type: 'error',
        title: 'Error',
        text: txt
    });
}
 
function invertedBox(txt){
    modal({
        type: 'inverted',
        title: 'Inverted',
        text: txt
    });
}
 
function primaryBox(txt){
    modal({
        type: 'primary',
        title: 'Primary',
        text: txt
    });
}

function CustomSelectBox(selector){
	this.$selectBox = null,
		this.$select = null,
		this.$list = null,
		this.$listLi = null;
	CustomSelectBox.prototype.init = function(selector){
		this.$selectBox = $(selector);
		this.$select = this.$selectBox.find('.box .select');
		this.$list = this.$selectBox.find('.box .list');
		this.$listLi = this.$list.children('li');
	}
	CustomSelectBox.prototype.initEvent = function(e){
		var that = this;
		this.$select.on('click', function(e){
			that.listOn();
		});
		this.$listLi.on('click', function(e){
			that.listSelect($(this));
		});
		$(document).on('click', function(e){
			that.listOff($(e.target));
		});
	}
	CustomSelectBox.prototype.listOn = function(){
		this.$selectBox.toggleClass('on');
		if(this.$selectBox.hasClass('on')){
			this.$list.css('display', 'block');
		}else{
			this.$list.css('display', 'none');
		};
	}
	CustomSelectBox.prototype.listSelect = function($target){
		$target.addClass('selected').siblings('li').removeClass('selected');
		this.$selectBox.removeClass('on');
		this.$select.text($target.text());
		this.$list.css('display', 'none');
	}
	CustomSelectBox.prototype.listOff = function($target){
		if(!$target.is(this.$select) && this.$selectBox.hasClass('on')){
			this.$selectBox.removeClass('on');
			this.$list.css('display', 'none');
		};
	}
	this.init(selector);
	this.initEvent();
}


// 이메일 형식에 클래스 추가해서 정규식으로 포맷처리
$(document).on("keyup", ".emailFormat", function() {
	if (!(event.keyCode >=37 && event.keyCode<=40)) {
		var inputVal=$(this).val();
		$(this).val(inputVal.replace(/[^a-z0-9@_.-]/gi,''));
	}
	//$(this).val( $(this).val().replace(/(\d{4})(\d{2})(\d{2})/g, '$1-$2-$3') );
});

function CheckEmail(str) {
	var reg_email = /^([0-9a-zA-Z_\.-]+)@([0-9a-zA-Z_-]+)(\.[0-9a-zA-Z_-]+){1,2}$/;
	if(!reg_email.test(str)){
		return false;
	} else {
		return true;
	}
}


$(document).on('click','#subscriberFrmBtn',function(){
	const email = $('#subscriberFrm input[name=email]').val();
	if(email == '') {
		alertLayer('이메일을 입력해주세요.');
		if(!isMobileDevice()) {
			$('#subscriberFrm input[name=email]').focus();
		}

	} else {
		if(!CheckEmail(email)) {
			alertLayer('이메일을 형식을 확인해주세요.');
			if(!isMobileDevice()){
			$('#subscriberFrm input[name=email]').focus();
			}
		} else {
			ajaxJsonProc('','subscriberFrm','/_Prog/subscriber/subscriberProc.php','',function(res){
				if(res.msg != undefined && res.msg != '') {
					alertLayer(res.msg);
				}
				if(res.success) {
					$('#subscriberFrm input[name=email]').val('');
					$('input[name="csrf_token"]').val(res.new_csrf_token);
				}
			});
		}
	}
});

// 랜덤 문자열 생성 함수
function generateRandomString(length) {
	var result = '';
	var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
	var charactersLength = characters.length;

	for (var i = 0; i < length; i++) {
		result += characters.charAt(Math.floor(Math.random() * charactersLength));
	}

	return result;
}

function alertLayer(msg, title, callback) {
	let targetBody = $('body');
	if($('#layout_header').length == 0) {
		targetBody = $(parent.document.body);
	}

	const rndStr = generateRandomString(10);

	let html = `
    <div class="msg_layer" id="alert_layer_${rndStr}">
        <div class="modal_wrap">
            <div class="scroll_box">
                <div class="modal_cont">
                    <div class="cont">
                        <p class="alertMessage_${rndStr}"></p>
                        <div class="btn_wrap">
                            <button class="btm_btn small" id="alertBtn_${rndStr}">OK</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;

	targetBody.append(html);

	const modal = targetBody.find('#alert_layer_'+rndStr);
	const modalMessage = targetBody.find('.alertMessage_'+rndStr);

	// 모달에 제목과 메시지 설정
	//$(modalTitle).text(title);
	modalMessage.html(msg);

	const alertBtn = targetBody.find('#alertBtn_'+rndStr);
	modal.addClass('open');

	// 포커스 제거
	document.activeElement.blur();

	alertBtn.on('click', function() {
		targetBody.find('#alert_layer_'+rndStr).remove();
		if (callback) callback();
	});

	// 엔터 및 스페이스 키 이벤트 처리
	$(document).on('keydown.alertLayer', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			const topModal = $('.msg_layer').last();
			if (topModal.length) {
				topModal.find('.btm_btn').click();
			}
		}
	});

	// alertLayer가 닫힐 때 이벤트 핸들러 제거
	alertBtn.on('click', function() {
		$(document).off('keydown.alertLayer');
	});
}

function confirmLayer( message, title, yesCallback, noCallback) {
	let targetBody = $('body');
	if($('#layout_header').length == 0) {
		targetBody = $(parent.document.body);
	}

	const rndStr = generateRandomString(10);

	let html = `
    <div class="msg_layer" id="confirm_layer_${rndStr}">
        <div class="modal_wrap">
            <div class="scroll_box">
                <div class="modal_cont">
                    <div class="cont">
                        <p class="confirmMessage_${rndStr}"></p>
                        <div class="btn_wrap">
                            <button class="btm_btn small" id="confirmBtn_${rndStr}">OK</button>
                            <button class="btm_btn small wh" id="cancelBtn_${rndStr}" >Cancel</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;

	targetBody.append(html);

	// 모달 요소 가져오기
	const modal = targetBody.find('#confirm_layer_'+rndStr);
	const modalTitle = targetBody.find('.confirmTitle_'+rndStr);
	const modalMessage = targetBody.find('.confirmMessage_'+rndStr);
	const confirmBtn = targetBody.find('#confirmBtn_'+rndStr);
	const cancelBtn = targetBody.find('#cancelBtn_'+rndStr);

	if(title == '') {
		targetBody.find('#confirm_layer_'+rndStr+' .tit_wrap').hide();
	} else {
		targetBody.find('#confirm_layer'+rndStr+' .tit_wrap').show();
	}
	// 모달에 제목과 메시지 설정
	modalTitle.text(title);
	modalMessage.html(message);

	// 모달 보이기
	targetBody.find('#confirm_layer_'+rndStr).addClass('open');

	// 포커스 제거
	document.activeElement.blur();


	// 확인 버튼 클릭 시 콜백 함수 호출 및 모달 닫기
	confirmBtn.on('click', function() {
		targetBody.find('#confirm_layer_' + rndStr).remove();
		if (yesCallback) yesCallback();
		$(document).off('keydown.confirmLayer');
	});

	// 취소 버튼 클릭 시 콜백 함수 호출 및 모달 닫기
	cancelBtn.on('click', function() {
		targetBody.find('#confirm_layer_' + rndStr).remove();
		if (noCallback) noCallback();
		$(document).off('keydown.confirmLayer');
	});


	// 엔터 및 스페이스 키 이벤트 처리
	$(document).on('keydown.confirmLayer', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			const topModal = $('.msg_layer').last();
			if (topModal.length) {
				topModal.find('#confirmBtn_' + rndStr).click();
			}
		}
	});
	/*
	 // 닫기 버튼 클릭 시 모달 닫기
	 closeBtn.on('click', function() {
	 targetBody.find('#confirm_layer_' + rndStr).remove();
	 if (noCallback) noCallback();
	 });
	 */
	// 모달 외부를 클릭하면 모달 닫기
	$(window).on('click', function(event) {
		if (event.target == modal[0]) {
			targetBody.find('#confirm_layer_' + rndStr).remove();
			if (noCallback) noCallback();
		}
	});
}


// 레이어 닫기
function closeMsgLayer() {
	$('.msg_layer').removeClass('open');
}

function isMobileDevice() {
	return /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth <= 768;
}

function openModal(modalName, frm, param){
	let pa = ''
	if(param != undefined && param != null && param != '') pa += param;
	if(frm == undefined || frm == null) {
		frm = '';
	};
	ajaxProc('modalView', frm, '/_Prog/common/modal/'+modalName+'.php', pa, openModalEnd);
}

function openModalEnd(v){
	if (window.innerWidth > 1240) {
	}
	$(".open_modal").scrollTop(0);
	$('select').niceSelect();
	$('.open_modal').addClass('open');
	$("html").addClass("scroll_none");
}

function closeModal(){
	$(".open_modal").removeClass("open");
	$('html').removeClass('scroll_none');
	if (window.innerWidth > 1240 && typeof lenis !== 'undefined') {
	}
}


function handleKeyDown(event) {
	if (event.key === 'Enter') {
		event.preventDefault();
		const value = $('#tag').val().trim();
		if (value !== '') {
			let tagArr = [];

			value.split(',').forEach(tag => {
				let rdStr = Math.random().toString(36).substr(2, 10);
				if(tagArr.indexOf(tag) == -1) {
					$('#hashtagContainer').append('<span id="' + rdStr + '" style="margin-right:10px;">#' + tag + '<a href="javascript:delTag(\'' + rdStr + '\', \''+value+'\');"><i class="fa-regular fa-xmark"></i></a><input type="hidden" id="tag_' + rdStr + '" name="tagList[]" value="' + tag + '"></span>');
					$('#tag').val(''); // 입력 창 초기화
					tagArr.push(tag);
				}
			});
		}
	}
}


function addTagElement(tag, rdStr) {
	return `
        <span id="${rdStr}" style="padding-right:10px;"># ${tag}<a href="javascript:delTag('${rdStr}', '${tag}');"><i class="fa-regular fa-xmark"></i></a>
            <input type="hidden" id="tag_${rdStr}" name="tagList[]" value="${tag}"><span></span>
        </span>`;
}

function handleKeyDown2(event) {
	if (event.key === 'Enter') {
		event.preventDefault();

		const input = $('#meta_keywords');
		let rawValue = input.val().trim();

		// 쉼표로 분리하고 공백 제거
		let tagList = rawValue.split(',').map(t => t.trim()).filter(Boolean);

		// 중복 제거
		let uniqueTags = [...new Set(tagList)];

		// 다시 #meta_keywords value 업데이트 (중간에 중복 있었을 경우)
		input.val(uniqueTags.join(', ') + (uniqueTags.length > 0 ? ', ' : ''));

		// #hashtagContainer 초기화
		$('#hashtagContainer').empty();

		// 태그 다시 그리기
		uniqueTags.forEach(tag => {
			let rdStr = Math.random().toString(36).substr(2, 10);
			$('#hashtagContainer').append(addTagElement(tag, rdStr));
		});
	}
}

function delTag2(id, tag) {

	$(`#${id}`).remove();

	// #meta_keywords에서 해당 태그 제거
	let input = $('#meta_keywords');
	let tags = input.val().split(',').map(t => t.trim()).filter(Boolean);
	tags = tags.filter(t => t !== tag);
	input.val(tags.join(', ') + (tags.length > 0 ? ', ' : ''));

	// 다시 hashtagContainer 업데이트
	handleKeyDown2({ key: 'Enter', preventDefault: () => {} });
}

function handleInput(input) {
	const value = input.value.replace(/[^\wㄱ-ㅎㅏ-ㅣ가-힣,\s]/g, ''); // 특수문자 제거, 공백 허용

	input.value = value.replace(',,',','); // 수정된 값을 input 창에 할당
}


function delTag(rdStr){
	$('#'+rdStr).remove();
}


function copyTag(){
	const tagInputs = document.querySelectorAll('#hashtagContainer input[name="tagList[]"]');

	// 2. 각각의 value 값 가져오기
	const tagValues = Array.from(tagInputs).map(input => input.value.trim());

	// 3. 중복 제거 (선택사항)
	const uniqueTags = [...new Set(tagValues)];

	copyToClipboard(uniqueTags.join(', '));
}

function modifyTag(){
	$('#tag').hide();
	$('#modTagBtn').hide();
	$('#tagWrap').show();

	// 1. tagList[] input들을 모두 가져오기
	const tagInputs = document.querySelectorAll('#hashtagContainer input[name="tagList[]"]');

	// 2. 각각의 value 값 가져오기
	const tagValues = Array.from(tagInputs).map(input => input.value.trim());

	// 3. 중복 제거 (선택사항)
	const uniqueTags = [...new Set(tagValues)];

	// 4. ', '로 join해서 input에 설정
	document.getElementById('meta_keywords').value = uniqueTags.join(', ');
}


function modifyTagCancel(){
	$('#tag').show();
	$('#tagWrap').hide();
	$('#modTagBtn').show();
}

function modifyTagConfirm() {
	const input = document.getElementById('meta_keywords');
	const rawValue = input.value.trim();

	// 쉼표 기준으로 분리, 공백 제거, 빈 값 제거
	const tagList = rawValue.split(',').map(t => t.trim()).filter(Boolean);

	// 중복 제거
	const uniqueTags = [...new Set(tagList)];

	// 기존 태그 삭제
	const container = document.getElementById('hashtagContainer');
	container.innerHTML = '';

	// 새로운 태그 생성 및 추가
	uniqueTags.forEach(tag => {
		const id = Math.random().toString(36).substr(2, 10);

		const tagHtml = `
                <span id="${id}" style="padding-right:10px;">#${tag}<a href="javascript:delTag('${id}', '${tag}');"><i class="fa-regular fa-xmark" aria-hidden="true"></i></a>
                    <input type="hidden" id="tag_${id}" name="tagList[]" value="${tag}">
                </span>
            `;

		container.insertAdjacentHTML('beforeend', tagHtml);
	});

	// 완료 후 수정영역 숨기기
	document.getElementById('tagWrap').style.display = 'none';
	$('#tag').show();
	$('#modTagBtn').show();
}

/*function delTag2(rdStr, tag){
	// 태그(span) 요소 제거
	$('#' + rdStr).remove();

	// 현재 input에 들어 있는 값 가져오기
	const input = $('#meta_keywords');
	let keywordStr = input.val();

	// 쉼표로 나눠 배열로 만든 후
	let keywords = keywordStr.split(',').map(item => item.trim());

	// 제거할 태그와 일치하지 않는 항목만 남김
	let updatedKeywords = keywords.filter(item => item !== tag.trim());

	// 다시 쉼표로 이어서 input에 넣기
	input.val(updatedKeywords.join(', '));
}*/

function generateMetaData(gubun) {
	let title = '';
	let content = '';
	if(gubun == 'portfolio'){
		title = document.getElementById('title').value.trim();
		$("textarea[name^='subText_'], textarea[name^='h3SubText_']").each(function () {
			content += ' '+$(this).val();
		});
		content += ' '+$('textarea[name="seo_description"]').val();
		if(content == ''){
			alert('생성할 메타데이터의 최소한의 내용을 입력해주세요.');
			$('textarea[name="seo_description"]').focus();
			return false;
		}
	}else if(gubun == 'news'){
		title = document.getElementById('subject').value.trim();
		// content = ckEditors['w_contents'].getData();
		html = CKEDITOR.instances.w_contents.getData();	//ckeditor
		$("#w_contents").val(html);

		content = $("#w_contents").val();
	}else if(gubun == 'post'){
		title = document.getElementById('title').value.trim();
		content = $('#contentArea').html();
	}

	if (!title || !content.trim()) {
		alert('타이틀과 내용을 입력하세요.');
		return;
	}

	const data = {
		gubun: gubun,
		title: title,
		content: content
	};

	$('#checkMetadata').html('<p class="text-center"><i class="fas fa-spinner fa-spin"></i> 메타데이터를 생성 중입니다...</p>');

	$.ajax({
		url: '/_Ext/ai/func_ai/content_metadata.php', // AI 메타데이터 생성 처리 URL
		method: 'POST',
		data: data,
		dataType: 'json',
		success: function(response) {
			if (response.status === 'success') {
				// document.getElementById('meta_title').value = response.content.title;
				document.getElementById('meta_description').value = response.content.description;
				if(gubun != 'post'){
					document.getElementById('meta_keywords').value = response.content.keywords;
					modifyTagConfirm();
				}
				if(gubun == 'portfolio'){
					document.getElementById('contentTitle').value = response.content.contentTitle;
					modifyTagConfirm();
				}
				txt = '시간:'+ response.elapsedTime
					+ ' prompt:' + response.promptTokenCount
					+ ' response:' + response.candidatesTokenCount
					+ ' totalToken:' + response.totalTokenCount
				;
				$('#checkMetadata').html('<p class="text-success">'+txt+'</p>');
			} else {
				$('#checkMetadata').html('<p class="text-danger">메타데이터 생성 중 오류가 발생했습니다: ' + response.message + '</p>');
			}

            /*var e = $.Event('keyup');
            e.key = 'Enter';      // 필요시 키 값을 지정
            e.keyCode = 13;       // 예: Enter 키 코드
            $('#meta_keywords').trigger(e);*/


		},
		error: function(xhr, status, error) {
			$('#checkMetadata').html('<p class="text-danger">서버 요청 중 오류가 발생했습니다.</p>');
			console.error('Error:', error);
		}
	});
}
/*
주소창 바꾸는 스크립트
//현재 주소를 가져온다.
var renewURL = location.href;
//현재 주소 중 page 부분이 있다면 날려버린다.
renewURL = renewURL.replace(/\&page=([0-9]+)/ig,'');
 
//새로 부여될 페이지 번호를 할당한다.
// page는 ajax에서 넘기는 page 번호를 변수로 할당해주거나 할당된 변수로 변경
renewURL += '&page='+page;
 
//페이지 갱신 실행!
history.pushState(null, null, url);
*/

/*
<script>
   alertBox("안녕", goNaver);
 
   function goNaver(){
      location.href = "http://www.naver.com";
   }
<script>
<script>
   alertBox("안녕", goNaver, {url:"http://www.naver.com"});
 
   function goNaver(urlData){
      location.href = urlData.url;
   }
<script>
//alert창 기능 모음 끝

/*
//아이디 저장 기능을 수행할때 login page에

	$(document).ready(function(){
		// 저장된 쿠키값을 가져와서 ID 칸에 넣어준다. 없으면 공백으로 들어감.
		var userInputId = getCookie("userInputId");
		$("input[name='userid']").val(userInputId); 
		 
		if($("input[name='userid']").val() != ""){ // 그 전에 ID를 저장해서 처음 페이지 로딩 시, 입력 칸에 저장된 ID가 표시된 상태라면,
			$("#idSaveCheck").attr("checked", true); // ID 저장하기를 체크 상태로 두기.
		}
		 
		$("#idSaveCheck").change(function(){ // 체크박스에 변화가 있다면,
			if($("#idSaveCheck").is(":checked")){ // ID 저장하기 체크했을 때,
				var userInputId = $("input[name='userid']").val();
				setCookie("userInputId", userInputId, 7); // 7일 동안 쿠키 보관
			}else{ // ID 저장하기 체크 해제 시,
				deleteCookie("userInputId");
			}
		});
		 
		// ID 저장하기를 체크한 상태에서 ID를 입력하는 경우, 이럴 때도 쿠키 저장.
		$("input[name='userid']").keyup(function(){ // ID 입력 칸에 ID를 입력할 때,
			if($("#idSaveCheck").is(":checked")){ // ID 저장하기를 체크한 상태라면,
				var userInputId = $("input[name='userid']").val();
				setCookie("userInputId", userInputId, 7); // 7일 동안 쿠키 보관
			}
		});
	});

*/

$(document).on("keyup", ".phoneNumberFormat", function() {
	$(this).attr('maxlength', 13);
	$(this).val( $(this).val().replace(/[^0-9]/g, "").replace(/(^02|^0505|^1[0-9]{3}|^0[0-9]{2})([0-9]+)?([0-9]{4})$/,"$1-$2-$3").replace("--", "-") );
});

console.log(`%c            _  _                        
  ___  ___ (_)(_) ___  ___  _ __   __ _ 
 / __|/ _ \\| || |/ _ \\/ _ \\| '_ \\ / _\` |
 \\__ \\ (_) | || |  __/ (_) | | | | (_| |
 |___/\\___/|_|/ |\\___|\\___/|_| |_|\\__, |
            |__/                  |___/ 
`, `color:#e3b09b`);
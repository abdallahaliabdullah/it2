  // تحميل الخدمات من ملف JSON
  $(function(){
    $.getJSON('services.json',function(data){
      let grid = $('#servicesGrid');
      $.each(data,function(_,srv){
        grid.append(`
          <div class="col-md-4">
            <div class="service-card">
              <i class="${srv.icon} fa-2x mb-3 text-primary"></i>
              <h5>${srv.title}</h5>
              <p>${srv.desc}</p>
              <button class="btn btn-primary mt-2" onclick="showService('${srv.title}')">تفاصيل</button>
            </div>
          </div>`);
      });
    });
  });

  function showService(title){
    $.getJSON('services.json',function(data){
      let item = data.find(s=>s.title===title);
      $('#serviceTitle').text(item.title);
      $('#serviceDetails').html('<ul>'+item.points.map(p=>`<li>${p}</li>`).join('')+'</ul><p>السعر: '+item.price+'</p>');
      new bootstrap.Modal('#serviceModal').show();
    });
  }

  function showNote(msg){
    $('#noteText').text(msg);
    $('#notification').fadeIn();
    setTimeout(()=>$('#notification').fadeOut(),3000);
  }
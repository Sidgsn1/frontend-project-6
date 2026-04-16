const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});
gsap.from(".nlink",{
    y:10,
    duration:1,
    ease:Power2,
    opacity:0,
    stagger:.2
})
Shery.textAnimate("#headings h1", {
    //Parameters are optional.
    style: 2,
    y: 10,
    delay: 0.1,
    duration: 2,
    ease: "cubic-bezier(0.23, 1, 0.320, 1)",
    multiplier: 0.1,
  });
gsap.from(".anim2",{
    y:50,
    stagger:.3,
    opacity:0,
    ease:Expo,
    duration:.5
})
Shery.imageEffect("#imagentext img",{
    style:3,
    config:{"uFrequencyX":{"value":12.21,"range":[0,100]},"uFrequencyY":{"value":4.58,"range":[0,100]},
    "uFrequencyZ":{"value":44.27,"range":[0,100]}
    ,"geoVertex":{"range":[1,64],"value":17.83}
    ,"zindex":{"value":-9996999,"range":[-9999999,9999999]}
    ,"aspect":{"value":0.7500109366742611}
    ,"ignoreShapeAspect":{"value":true},"shapePosition":{"value":{"x":0,"y":0}}
    ,"shapeScale":{"value":{"x":0.5,"y":0.5}},"shapeEdgeSoftness":{"value":0,"range":[0,0.5]}
    ,"shapeRadius":{"value":0,"range":[0,2]},"currentScroll":{"value":0}
    ,"scrollLerp":{"value":0.07},"gooey":{"value":false},"infiniteGooey":{"value":false}
    ,"growSize":{"value":4,"range":[1,15]},"durationOut":{"value":1,"range":[0.1,5]}
    ,"durationIn":{"value":1.5,"range":[0.1,5]},"displaceAmount":{"value":0.5}
    ,"masker":{"value":true},"maskVal":{"value":1.34,"range":[1,5]},"scrollType":{"value":0}
    ,"noEffectGooey":{"value":true},"onMouse":{"value":1},"noise_speed":{"value":0.2,"range":[0,10]}
    ,"metaball":{"value":0.2,"range":[0,2]},"discard_threshold":{"value":0.5,"range":[0,1]}
    ,"antialias_threshold":{"value":0.002,"range":[0,0.1]},"noise_height":{"value":0.5,"range":[0,2]}
    ,"noise_scale":{"value":10,"range":[0,100]}}
})
Shery.imageEffect(".imgeff img",{
    style:5,
    config:{"a":{"value":1.83,"range":[0,30]},"b":{"value":-0.69,"range":[-1,1]},
    "zindex":{"value":-9996999,"range":[-9999999,9999999]},"aspect":{"value":0.7332898881717568}
    ,"ignoreShapeAspect":{"value":true},"shapePosition":{"value":{"x":0,"y":0}},"shapeScale":{"value":{"x":0.5,"y":0.5}},"shapeEdgeSoftness":{"value":0,"range":[0,0.5]},"shapeRadius":{"value":0,"range":[0,2]},"currentScroll":{"value":0},"scrollLerp":{"value":0.07},"gooey":{"value":false},"infiniteGooey":{"value":false},"growSize":{"value":4,"range":[1,15]},"durationOut":{"value":1,"range":[0.1,5]},"durationIn":{"value":1.5,"range":[0.1,5]},"displaceAmount":{"value":0.5},"masker":{"value":true},"maskVal":{"value":1.4,"range":[1,5]},"scrollType":{"value":0},"geoVertex":{"range":[1,64],"value":1},"noEffectGooey":{"value":true},"onMouse":{"value":1},"noise_speed":{"value":0.2,"range":[0,10]},"metaball":{"value":0.2,"range":[0,2]},"discard_threshold":{"value":0.5,"range":[0,1]},"antialias_threshold":{"value":0.002,"range":[0,0.1]},"noise_height":{"value":0.5,"range":[0,2]},"noise_scale":{"value":10,"range":[0,100]}}
})
gsap.from("#imagentext img",{
    y:"70",
    opacity:0,
    duration:2,
    ease:Expo
})
Shery.imageEffect("#bimg",{
    style:5,
    gooey:true,
    config:{"a":{"value":0.46,"range":[0,30]},"b":{"value":-0.95,"range":[-1,1]},"zindex":{"value":-9996999,"range":[-9999999,9999999]},"aspect":{"value":2.0008021781239744},"ignoreShapeAspect":{"value":true},"shapePosition":{"value":{"x":0,"y":0}},"shapeScale":{"value":{"x":0.5,"y":0.5}},"shapeEdgeSoftness":{"value":0,"range":[0,0.5]},"shapeRadius":{"value":0,"range":[0,2]},"currentScroll":{"value":0},"scrollLerp":{"value":0.07},"gooey":{"value":true},"infiniteGooey":{"value":true},"growSize":{"value":4,"range":[1,15]},"durationOut":{"value":1,"range":[0.1,5]},"durationIn":{"value":1.5,"range":[0.1,5]},"displaceAmount":{"value":0.5},"masker":{"value":true},"maskVal":{"value":1.06,"range":[1,5]},"scrollType":{"value":0},"geoVertex":{"range":[1,64],"value":1},"noEffectGooey":{"value":true},"onMouse":{"value":1},"noise_speed":{"value":0.2,"range":[0,10]},"metaball":{"value":0.2,"range":[0,2],"_gsap":{"id":33}},"discard_threshold":{"value":0.5,"range":[0,1]},"antialias_threshold":{"value":0,"range":[0,0.1]},"noise_height":{"value":0.46,"range":[0,2]},"noise_scale":{"value":9.92,"range":[0,100]}}
})
document.querySelector("#ftext button")
    .addEventListener("mouseover",function(){
        gsap.to("#future video",{
            opacity:1,
            duration:1,
            ease:Power4
        })
    })
document.querySelector("#ftext button")
    .addEventListener("mouseleave",function(){
        gsap.to("#future video",{
            opacity:0,
            duration:1,
            ease:Power4
        })
    })
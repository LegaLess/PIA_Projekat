import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

abstract class Shape {

  constructor(protected x: number, protected y: number) { }

  abstract draw(context: CanvasRenderingContext2D): void

  abstract changePosCenter(x: number, y: number): void

  changePos(x: number, y: number){
    this.x = x
    this.y = y
  }

}

class Circle extends Shape {

  constructor(x: number, y: number, private r: number, private color: string) {
    super(x, y)
  }

  override draw(context: CanvasRenderingContext2D){
    context.beginPath()

    context.fillStyle = this.color
    context.arc(this.x, this.y, this.r, 0, 2 * Math.PI)
    context.fill()

    context.closePath()
  }

  override changePosCenter(x: number, y: number): void {
    this.x = x
    this.y = y
  }

}

class Rectangle extends Shape {

  constructor(x: number, y: number, private w: number, private h: number, private color: string){
    super(x, y)
  }

  override draw(context: CanvasRenderingContext2D){
    context.beginPath()

    context.fillStyle = this.color
    context.rect(this.x, this.y, this.w, this.h)
    context.fill()

    context.closePath()
  }

  override changePosCenter(x: number, y: number): void {
    this.x = x - Math.floor(this.w / 2)
    this.y = y - Math.floor(this.h / 2)
  }

}

@Component({
  selector: 'app-canvas',
  templateUrl: './canvas.component.html',
  styleUrls: ['./canvas.component.css']
})
export class CanvasComponent implements AfterViewInit {

  @ViewChild('canvas', { static: false }) canvasReference!: ElementRef;

  canvasElem!: HTMLCanvasElement
  canvasContext!: CanvasRenderingContext2D
  selectedShape: Shape | null = null


  ngAfterViewInit(){
    this.canvasConfig()
  }

  canvasConfig(){
    this.canvasElem = this.canvasReference.nativeElement
    this.canvasElem.style.background = "#fff"
    let context = this.canvasElem.getContext('2d')
    if(context) this.canvasContext = context

    this.canvasElem.addEventListener('click', (event: any) => {
      const window = this.canvasElem.getBoundingClientRect()
      let x = Math.floor(event.clientX - window.left)
      let y = Math.floor(event.clientY - window.top)
      
      if(this.selectedShape && context) {
        this.selectedShape.changePosCenter(x, y)
        this.selectedShape.draw(context)
      }
      
    })

  }

  selectShape(shape: string){
    switch(shape){
      case "table":
        this.selectedShape = new Circle(0, 0, 15, "sienna")
        break
      case "pool":
        this.selectedShape = new Rectangle(0, 0, 500, 150, "blue")
        break
        case "chair":
        this.selectedShape = new Rectangle(0, 0, 40, 60, "grey")
        break
      case "green":
        this.selectedShape = new Rectangle(0, 0, 40, 40, "green")
        break
    }
  }

  clear(){
    this.canvasContext.clearRect(0, 0, this.canvasElem.width, this.canvasElem.height);
  }

}

import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

abstract class Shape {

  type: string = ""

  constructor(protected x: number, protected y: number) { }

  abstract draw(context: CanvasRenderingContext2D): void

  abstract changePosCenter(x: number, y: number): void

  changePos(x: number, y: number){
    this.x = x
    this.y = y
  }

  setType(type: string){
    this.type = type
  }

  getType(){
    return this.type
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
  lookJSON: File | null = null
  look: any[] = []
  garden: Shape[] = []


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
        this.garden.push(JSON.parse(JSON.stringify(this.selectedShape))) // Deep clone
        this.selectedShape.draw(context)
        localStorage.setItem("garden", JSON.stringify(this.garden))
      }
      
    })

  }

  selectShape(shape: string){
    switch(shape){
      case "table":
        this.selectedShape = new Circle(0, 0, 15, "sienna")
        this.selectedShape.setType("table")
        break
      case "pool":
        this.selectedShape = new Rectangle(0, 0, 500, 150, "blue")
        this.selectedShape.setType("pool")
        break
      case "chair":
      this.selectedShape = new Rectangle(0, 0, 40, 60, "grey")
      this.selectedShape.setType("chair")
      break
      case "green":
        this.selectedShape = new Rectangle(0, 0, 40, 40, "green")
        this.selectedShape.setType("green")
        break
      case "fountain":
        this.selectedShape = new Circle(0, 0, 45, "cyan")
        this.selectedShape.setType("fountain")
        break
    }
  }

  clear(){
    this.canvasContext.clearRect(0, 0, this.canvasElem.width, this.canvasElem.height);
    this.garden = []
  }

  fileSelected(event: any){
    if (event.target.files && event.target.files.length > 0) {
      this.lookJSON = event.target.files[0];

      const fileReader = new FileReader();

      fileReader.onload = (loaded: any) => {
        let text = loaded.target.result
        this.look =  JSON.parse(text)
        console.log(this.look);
        
      }

      if(this.lookJSON) fileReader.readAsText(this.lookJSON, "UTF-8")

    }
  }

  open(){
    this.clear()
    let new_shape: Shape | null = null

    this.look.forEach(shape => {
      switch(shape.type){
        case "green":
          new_shape = new Rectangle(shape.x, shape.y, 40, 40, "green")
          new_shape.setType("green")
          new_shape.draw(this.canvasContext)
          this.garden.push(new_shape)
          break
        case "pool":
          new_shape = new Rectangle(shape.x, shape.y, 500, 150, "blue")
          new_shape.setType("pool")
          new_shape.draw(this.canvasContext)
          this.garden.push(new_shape)
          break
        case "table":
          new_shape = new Circle(shape.x, shape.y, 15, "sienna")
          new_shape.setType("table")
          new_shape.draw(this.canvasContext)
          this.garden.push(new_shape)
          break
        case "chair":
          new_shape = new Rectangle(shape.x, shape.y, 40, 60, "grey")
          new_shape.setType("chair")
          new_shape.draw(this.canvasContext)
          this.garden.push(new_shape)
          break
        case "fountain":
          new_shape = new Circle(shape.x, shape.y, 45,  "cyan")
          new_shape.setType("fountain")
          new_shape.draw(this.canvasContext)
          this.garden.push(new_shape)
          break
      }
    })

    localStorage.setItem("garden", JSON.stringify(this.garden))

  }

}

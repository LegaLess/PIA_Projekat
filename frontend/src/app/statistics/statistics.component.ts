import { Component } from '@angular/core';
import { ChartConfiguration, ChartType } from 'chart.js';
import { Firm } from '../models/firm';
import { FirmService } from '../services/firm.service';
import { User } from '../models/user';
import { Job } from '../models/job';
import { JobPrivateService } from '../services/job-private.service';
import { JobRestaurantService } from '../services/job-restaurant.service';

interface StringToNumber{
  [key: string]: number   // This is used to create a dictionary type to store index values for each employee
}

@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.css']
})
export class StatisticsComponent {


  my_firm: Firm = new Firm()
  logged: User = new User()
  employed: string[] = []
  employee_ind: StringToNumber = {}
  jobs_per_employee: number[] = []
  my_jobs_per_month: number[] = []
  firm_jobs_per_day: number[] = []
  jobs: Job[] = []
  start: Date = new Date()

  constructor(private firmS: FirmService, private jobPS: JobPrivateService, private jobRS: JobRestaurantService) { }

  // PIE CHART
  pie_chart_options: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Number of accepted jobs for each employee",
        font: {
          size: 16
        }
      },
      legend: {
        position: 'top',
      }
    }
  };

  
  pie_chart_labels: string[] = [];
  
  pie_chart_data: ChartConfiguration['data'] = {
    labels: this.pie_chart_labels,
    datasets: [
      {
        data: [],
        backgroundColor: [],
      }
    ]
  };
  
  pie_chart_type: ChartType = 'pie';
  

  // BAR CHART

  bar_chart_options: ChartConfiguration['options'] = {
    responsive: true,
    scales: {
      x: {
        title: {
          display: true,
          text: "Months"
        }
      },
      y: {
        title: {
          display: true,
          text: "Jobs per month"
        },
        min: 0
      }
    },
    plugins: {
      title: {
        display: true,
        text: "My jobs per month",
        font: {
          size: 16
        }
      },
      legend: {
        display: false,
      }
    }
  };

  bar_chart_data: ChartConfiguration['data'] = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], // X-axis labels
    datasets: [
      {
        label: 'Jobs per month',  
        data: [],  
        backgroundColor: 'rgba(255, 206, 86, 1)'
      }
    ]
  }

  bar_chart_type: ChartType = 'bar'


  // HISTOGRAM

  histogram_chart_options: ChartConfiguration['options'] = {
    responsive: true,
    scales: {
      x: {
        title: {
          display: true,
          text: "Days in a week"
        }
      },
      y: {
        title: {
          display: true,
          text: "Jobs per day"
        },
        min: 0,
      }
    },
    plugins: {
      title: {
        display: true,
        text: "Jobs per day in the last 24 months",
        font: {
          size: 16
        }
      },
      legend: {
        display: false,
      }
    }
  };

  histogram_chart_data: ChartConfiguration['data'] = {
    labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], // X-axis labels
    datasets: [
      {
        label: 'Jobs per month',  
        data: [],  
        backgroundColor: 'rgba(255, 99, 132, 1)'
      }
    ]
  }

  histogram_chart_type: ChartType = 'bar'

  ngOnInit(){
    this.employed = []
    this.jobs = []
    this.jobs_per_employee = []
    this.my_jobs_per_month = []
    this.firm_jobs_per_day = []

    let x = localStorage.getItem("logged")
    if(x) this.logged = JSON.parse(x)

    for (let i = 0; i < 12; i++) {
      this.my_jobs_per_month.push(0)    
    }

    for (let i = 0; i < 7; i++) {
      this.firm_jobs_per_day.push(0)    
    }

    this.start.setFullYear(this.start.getFullYear() - 2, this.start.getMonth(), this.start.getDate())

    this.firmS.getAllSearch('', '').subscribe(data => {
      data.forEach(firm => {
        if(firm.employed.includes(this.logged.username)){
          this.my_firm = firm
          for (let i = 0; i < this.my_firm.employed.length; i++) {
            this.jobs_per_employee.push(0)
            this.employee_ind[this.my_firm.employed[i]] = i
          }
        }
      })

      this.jobPS.getAll().subscribe(jobs_p => {
        jobs_p.forEach(job => {
          if(this.my_firm.name == job.firm){
            this.jobs.push(job)
          }
        })

        this.jobRS.getAll().subscribe(jobs_r => {
          jobs_r.forEach(job => {
            if(this.my_firm.name == job.firm){
              this.jobs.push(job)
            }
          })

          this.jobs.forEach(job => {
            
            let job_date = new Date(job.schedule_date)

            this.jobs_per_employee[this.employee_ind[job.accepted_by]] += 1

            if(this.start < job_date){
              console.log(job_date.getDay());
              
              this.firm_jobs_per_day[job_date.getDay()] += 1
            }

            if(job.accepted_by == this.logged.username){
              let month = parseInt(job.schedule_date.slice(5, 7))
              this.my_jobs_per_month[month - 1] += 1
            }
          })
          
          this.employed = this.my_firm.employed

          // PIE CHART
    
          this.pie_chart_labels = this.employed
          this.pie_chart_data.labels = this.pie_chart_labels
          this.pie_chart_data.datasets[0].backgroundColor = this.generateRandomColors()
          this.pie_chart_data.datasets[0].data = this.jobs_per_employee
    
          this.pie_chart_data = {...this.pie_chart_data} // This line makes a shallow copy of a complex object in order to trigger a re-render since we change 
          // pie chart data, ... is a spread syntax and it is used to copy all fields of object behind it and puts them in the new object

          // BAR CHART
          this.bar_chart_data.datasets[0].data = this.my_jobs_per_month
          this.bar_chart_data = {...this.bar_chart_data}
          
          this.histogram_chart_data.datasets[0].data = this.firm_jobs_per_day
          this.histogram_chart_data = {...this.histogram_chart_data}
        })
      })



    })
  }

  generateRandomColors(){
    let colors: string[] = []

    this.my_firm.employed.forEach(emp => {
      colors.push('#' + Math.floor(Math.random() * 16777215).toString(16))
    })
    
    return colors
  }

} 
